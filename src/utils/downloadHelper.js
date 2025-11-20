export const downloadFile = async (url, filename, progressCallback) => {
  try {
    console.log(`Starting download: ${filename} from URL`);
    
    // Show loading state
    if (progressCallback) {
      progressCallback({ loaded: 0, total: 100, status: 'starting' });
    }

    // For y2mate and similar services that have CORS restrictions
    if (url.includes('y2mate') || url.includes('youtubeapi')) {
      console.log('Detected proxy service, opening in new tab for download');
      // These services have CORS restrictions, so we open in new tab
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      if (progressCallback) {
        progressCallback({ loaded: 100, total: 100, status: 'completed', progress: 100 });
      }
      return;
    }

    // For direct video URLs
    if (url.includes('googlevideo.com') || url.includes('.mp4') || url.includes('blob:')) {
      console.log('Direct download URL detected');
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      
      setTimeout(() => {
        document.body.removeChild(link);
      }, 100);
      
      if (progressCallback) {
        progressCallback({ loaded: 100, total: 100, status: 'completed', progress: 100 });
      }
      return;
    }

    // Try to fetch with CORS headers
    try {
      const response = await fetch(url, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      // Get total file size from headers if available
      const contentLength = response.headers.get('content-length');
      const total = parseInt(contentLength, 10) || 100;

      // Create reader for progress tracking
      const reader = response.body.getReader();
      const chunks = [];
      let loaded = 0;

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;
        
        chunks.push(value);
        loaded += value.length;

        // Update progress
        if (progressCallback) {
          progressCallback({
            loaded,
            total,
            status: 'downloading',
            progress: Math.round((loaded / total) * 100)
          });
        }
      }

      // Create blob from chunks
      const blob = new Blob(chunks);
      const downloadUrl = window.URL.createObjectURL(blob);
      
      // Create and trigger download link
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = filename;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      
      // Cleanup
      setTimeout(() => {
        document.body.removeChild(link);
        window.URL.revokeObjectURL(downloadUrl);
      }, 100);
      
      if (progressCallback) {
        progressCallback({ loaded: total, total: total, status: 'completed', progress: 100 });
      }
    } catch (fetchError) {
      console.warn('Fetch failed, trying as direct link:', fetchError.message);
      
      // Fallback: Try opening as direct link
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      if (progressCallback) {
        progressCallback({ loaded: 100, total: 100, status: 'completed', progress: 100 });
      }
    }
  } catch (error) {
    console.error('Download error:', error);
    
    if (progressCallback) {
      progressCallback({ loaded: 0, total: 100, status: 'error', error: error.message });
    }
    
    throw error;
  }
};

export const sanitizeFilename = (filename) => {
  return filename
    .replace(/[^a-z0-9]/gi, '_')
    .replace(/_+/g, '_')
    .substring(0, 50);
};

export const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const generateDownloadLink = (videoId, quality, format) => {
  // Using YouTube's internal URLs (these are examples, you'll need proper backend)
  const baseUrl = 'https://rr5---sn-h5b7knl6.googlevideo.com/videoplayback';
  const params = new URLSearchParams({
    id: videoId,
    quality: quality,
    format: format,
    expire: Date.now() + 3600000, // 1 hour from now
    ip: '0.0.0.0',
    ipbits: '0',
    itag: getItag(quality, format),
    source: 'youtube',
    sparams: 'id,expire,ip,ipbits,itag,source',
    signature: 'generated_signature' // This needs to be properly generated
  });
  
  return `${baseUrl}?${params.toString()}`;
};

const getItag = (quality, format) => {
  const itags = {
    '1080p': '137',
    '720p': '136',
    '480p': '135',
    '360p': '134',
    'Audio': '140'
  };
  return itags[quality] || '134';
};