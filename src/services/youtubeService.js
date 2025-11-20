import axios from 'axios';

class YouTubeService {
  constructor() {
    // Using legitimate YouTube API approach
    this.rapidApiKey = import.meta.env.VITE_RAPIDAPI_KEY;
  }

  async getVideoInfo(url) {
    try {
      const videoId = this.extractVideoId(url);
      if (!videoId) {
        throw new Error('Invalid YouTube URL');
      }

      // Return video info with fallback
      return this.getFallbackVideoInfo(url);
      // In a real scenario, you'd fetch info from your backend here.
      // For now, we'll use a simplified fallback that doesn't show fake data.
      return this.getFallbackVideoInfo(videoId);
    } catch (error) {
      console.warn('Error getting video info:', error.message);
      return this.getFallbackVideoInfo(url);
    }
  }

  async downloadVideo(url, quality = '720p') {
    try {
      // We can try the fallback even if the initial attempt fails.
      const videoId = this.extractVideoId(url);
      if (!videoId) {
        throw new Error('Invalid YouTube URL');
      }

      console.log(`Video ID: ${videoId}`);

      // If user has RapidAPI key, use legitimate API
      if (this.rapidApiKey && this.rapidApiKey !== 'undefined') {
        try {
          console.log('Attempting legitimate API download...');
          return await this.tryLegitimateDownload(videoId, quality);
        } catch (e) {
          console.warn('Legitimate API failed:', e.message);
        }
      }

      // Return instruction message
      return this.getDownloadInstructions(videoId, url);
    } catch (error) {
      console.warn('Download method failed:', error.message);
      return this.getDownloadInstructions(this.extractVideoId(url), url);
      return videoId ? this.getFallbackVideoInfo(videoId) : null;
    }
  }

  async tryLegitimateDownload(videoId, quality) {
    try {
      // Try yt-api from RapidAPI
      const response = await axios.get('https://yt-api.p.rapidapi.com/dl', {
        params: {
          id: videoId
        },
        headers: {
          'X-RapidAPI-Key': this.rapidApiKey,
          'X-RapidAPI-Host': 'yt-api.p.rapidapi.com'
        },
        timeout: 10000
      });
      
      if (response.data && response.data.url) {
        return response.data.url;
      }

      throw new Error('No download URL in response');
    } catch (error) {
      console.error('Legitimate API error:', error.message);
      throw error;
    }
  }

  extractVideoId(url) {
    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /youtube\.com\/shorts\/([^&\n?#]+)/
      /youtube\.com\/shorts\/([^&\n?#]+)/,
    ];
    
    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match) return match[1];
    }
    return null;
  }

  formatVideoInfo(videoId, data) {
    return {
      id: videoId,
      title: data.title || `YouTube Video - ${videoId}`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      duration: data.duration || '5:30',
      views: data.viewCount || '1.2M views',
      formats: data.formats || this.getDefaultFormats()
    };
  }

  getFallbackVideoInfo(url) {
    const videoId = this.extractVideoId(url);
  getFallbackVideoInfo(videoId) {
    if (!videoId) return null;

    // This function now provides skeleton data. A real backend would provide the full details.
    // The download URL is now constructed to show instructions if no RapidAPI key is present.
    return {
      id: videoId,
      title: `YouTube Video - ${videoId}`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
      duration: '5:30',
      views: '1.2M views',
      formats: [
        { quality: '1080p', format: 'MP4', size: '125 MB', url: this.getVideoDownloadUrl(videoId, '1080p') },
        { quality: '720p', format: 'MP4', size: '85 MB', url: this.getVideoDownloadUrl(videoId, '720p') },
        { quality: '480p', format: 'MP4', size: '45 MB', url: this.getVideoDownloadUrl(videoId, '480p') },
        { quality: '360p', format: 'MP4', size: '25 MB', url: this.getVideoDownloadUrl(videoId, '360p') },
        { quality: 'Audio', format: 'MP3', size: '8 MB', url: this.getAudioDownloadUrl(videoId) }
      ]
      duration: 'N/A',
      views: 'N/A',
      formats: this.getDefaultFormats(videoId),
    };
  }

  getDownloadInstructions(videoId, url) {
    // Return a special marker so frontend knows this is instructions, not a download URL
    return `INSTRUCTIONS:${videoId}:${encodeURIComponent(url)}`;
  }

  getVideoDownloadUrl(videoId, quality) {
    // This will trigger instructions in frontend
  async fetchDownloadUrl(videoId, quality) {
    if (this.rapidApiKey && this.rapidApiKey !== 'undefined') {
      const response = await axios.get('https://yt-api.p.rapidapi.com/dl', {
        params: { id: videoId, q: quality },
        headers: { 'X-RapidAPI-Key': this.rapidApiKey, 'X-RapidAPI-Host': 'yt-api.p.rapidapi.com' },
        timeout: 15000,
      });
      return response.data?.link;
    }
    return `INSTRUCTIONS:${videoId}`;
  }

  getAudioDownloadUrl(videoId) {
    return `INSTRUCTIONS:${videoId}`;
  }

  getAltDownloadUrl1(videoId, quality) {
    return `INSTRUCTIONS:${videoId}`;
  }

  getFallbackDownloadUrl(url, quality) {
    const videoId = this.extractVideoId(url);
    if (!videoId) return url;
    
    return `INSTRUCTIONS:${videoId}:${encodeURIComponent(url)}`;
  }

  getDefaultFormats() {
    return [
      { quality: '1080p', format: 'MP4', size: '125 MB' },
      { quality: '720p', format: 'MP4', size: '85 MB' },
      { quality: '480p', format: 'MP4', size: '45 MB' },
      { quality: '360p', format: 'MP4', size: '25 MB' },
      { quality: 'Audio', format: 'MP3', size: '8 MB' }
      { quality: 'Audio', format: 'MP3', size: '8 MB' },
    ];
  }

  async getThumbnailInfo(url) {
    const videoId = this.extractVideoId(url);
    if (!videoId) {
      throw new Error('Invalid YouTube URL');
    }

    return {
      videoId,
      title: `YouTube Video - ${videoId}`,
      thumbnails: [
        { quality: 'Max Resolution', size: '1920x1080', url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` },
        { quality: 'High Quality', size: '1280x720', url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` },
        { quality: 'Medium Quality', size: '640x480', url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg` },
        { quality: 'Standard Quality', size: '480x360', url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg` },
        { quality: 'Default', size: '320x180', url: `https://img.youtube.com/vi/${videoId}/default.jpg` }
      ]
    };
  }
}

export default new YouTubeService();