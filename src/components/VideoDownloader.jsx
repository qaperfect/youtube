import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import youtubeService from '../services/youtubeService';
import { downloadFile, sanitizeFilename } from '../utils/downloadHelper';

const { FiDownload, FiLink, FiLoader, FiCheck, FiAlertCircle, FiPlay } = FiIcons;

const VideoDownloader = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoInfo, setVideoInfo] = useState(null);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState({});

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    setLoading(true);
    setError('');
    setVideoInfo(null);

    try {
      const info = await youtubeService.getVideoInfo(url);
      if (info) {
        setVideoInfo(info);
      } else {
        setError('Could not fetch video information. Please check the URL and try again.');
      }
    } catch (err) {
      setError('Failed to analyze video. Please try again.');
      console.error('Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (format) => {
    setDownloading(prev => ({ ...prev, [format.quality]: true }));
    setError('');
    
    try {
      let downloadUrl = format.url;
      
      // If no direct URL, fetch from service
      if (!downloadUrl) {
        console.log(`Fetching download URL for ${format.quality}...`);
        downloadUrl = await youtubeService.downloadVideo(url, format.quality);
      }

      if (!downloadUrl) {
        throw new Error('Could not generate download URL');
      }

      // Check if it's instructions (no RapidAPI key)
      if (downloadUrl.startsWith('INSTRUCTIONS:')) {
        const parts = downloadUrl.split(':');
        const videoId = parts[1];
        const originalUrl = parts[2] ? decodeURIComponent(parts[2]) : url;
        
        setError(
          `To download videos, you need to set up a RapidAPI key. ` +
          `This ensures legal, copyright-respecting downloads. ` +
          `See the RAPIDAPI_SETUP.md guide for easy setup.`
        );
        
        console.log('No API key configured. User needs to set up RapidAPI.');
        return;
      }

      // Direct download URL
      const filename = `${sanitizeFilename(videoInfo.title)}_${format.quality}.${format.format.toLowerCase()}`;
      await downloadFile(downloadUrl, filename);
    } catch (err) {
      console.error('Download error:', err);
      setError(`Error: ${err.message}`);
    } finally {
      setDownloading(prev => ({ ...prev, [format.quality]: false }));
    }
  };

  const handlePlayVideo = () => {
    if (videoInfo && videoInfo.id) {
      window.open(`https://www.youtube.com/watch?v=${videoInfo.id}`, '_blank');
    }
  };

  return (
    <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
          <SafeIcon icon={FiDownload} className="text-blue-500" />
          <span>YouTube Video Downloader</span>
        </h2>
        <p className="text-gray-300">Paste a YouTube video URL below to download it in various qualities</p>
      </div>

      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <SafeIcon icon={FiLink} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError('');
                setVideoInfo(null);
              }}
              placeholder="https://www.youtube.com/watch?v=..."
              className="w-full pl-10 pr-4 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white placeholder-gray-400"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAnalyze}
            disabled={loading}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 rounded-xl font-medium transition-colors flex items-center space-x-2"
          >
            {loading ? <SafeIcon icon={FiLoader} className="animate-spin" /> : <SafeIcon icon={FiCheck} />}
            <span>{loading ? 'Analyzing...' : 'Analyze'}</span>
          </motion.button>
        </div>

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-2 text-blue-400 bg-blue-900/20 p-4 rounded-xl border border-blue-500/20"
          >
            <SafeIcon icon={FiAlertCircle} />
            <span>{error}</span>
          </motion.div>
        )}

        {videoInfo && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 rounded-xl p-6 border border-white/10"
          >
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3">
                <div className="relative group cursor-pointer" onClick={handlePlayVideo}>
                  <img
                    src={videoInfo.thumbnail}
                    alt="Video thumbnail"
                    className="w-full rounded-lg object-cover group-hover:opacity-90 transition-opacity"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="bg-blue-600 p-3 rounded-full">
                      <SafeIcon icon={FiPlay} className="text-white text-xl" />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-2/3">
                <h3 className="text-xl font-bold mb-2">{videoInfo.title}</h3>
                <div className="flex flex-wrap gap-4 mb-4 text-sm text-gray-300">
                  <span>Duration: {videoInfo.duration}</span>
                  <span>{videoInfo.views}</span>
                </div>
                
                <h4 className="font-semibold mb-3">Available Formats:</h4>
                <div className="space-y-2">
                  {videoInfo.formats.map((format, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <span className="font-medium">{format.quality}</span>
                        <span className="text-gray-400">{format.format}</span>
                        <span className="text-sm text-gray-500">{format.size}</span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDownload(format)}
                        disabled={downloading[format.quality]}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 rounded-lg text-sm font-medium transition-colors flex items-center space-x-2"
                      >
                        {downloading[format.quality] ? (
                          <SafeIcon icon={FiLoader} className="animate-spin text-sm" />
                        ) : (
                          <SafeIcon icon={FiDownload} className="text-sm" />
                        )}
                        <span>{downloading[format.quality] ? 'Downloading...' : 'Download'}</span>
                      </motion.button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default VideoDownloader;