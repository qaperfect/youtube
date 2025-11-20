import React, { useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import youtubeService from '../services/youtubeService';
import { downloadFile, sanitizeFilename } from '../utils/downloadHelper';

const { FiImage, FiLink, FiLoader, FiCheck, FiDownload, FiAlertCircle, FiExternalLink } = FiIcons;

const ThumbnailDownloader = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [thumbnails, setThumbnails] = useState(null);
  const [error, setError] = useState('');
  const [downloading, setDownloading] = useState({});

  const handleAnalyze = async () => {
    if (!url.trim()) {
      setError('Please enter a YouTube URL');
      return;
    }

    setLoading(true);
    setError('');
    setThumbnails(null);

    try {
      const info = await youtubeService.getThumbnailInfo(url);
      if (info) {
        setThumbnails(info);
      } else {
        setError('Could not fetch thumbnail information. Please check the URL and try again.');
      }
    } catch (err) {
      setError('Failed to fetch thumbnails. Please try again.');
      console.error('Thumbnail error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async (thumbnail) => {
    setDownloading(prev => ({ ...prev, [thumbnail.quality]: true }));
    
    try {
      const filename = `${thumbnails.videoId}_thumbnail_${thumbnail.quality.toLowerCase().replace(' ', '-')}.jpg`;
      await downloadFile(thumbnail.url, filename);
    } catch (err) {
      console.error('Download error:', err);
      setError(`Failed to download ${thumbnail.quality} thumbnail. Please try again.`);
    } finally {
      setDownloading(prev => ({ ...prev, [thumbnail.quality]: false }));
    }
  };

  const handlePreview = (thumbnail) => {
    window.open(thumbnail.url, '_blank');
  };

  return (
    <div className="bg-black/20 backdrop-blur-lg rounded-2xl p-8 border border-white/10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
          <SafeIcon icon={FiImage} className="text-blue-500" />
          <span>YouTube Thumbnail Downloader</span>
        </h2>
        <p className="text-gray-300">Extract and download YouTube video thumbnails in different resolutions</p>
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
                setThumbnails(null);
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
            <span>{loading ? 'Fetching...' : 'Get Thumbnails'}</span>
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

        {thumbnails && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/5 rounded-xl p-6 border border-white/10"
          >
            <h3 className="text-xl font-bold mb-6">{thumbnails.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {thumbnails.thumbnails.map((thumbnail, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-blue-500/30 transition-colors"
                >
                  <div className="aspect-video mb-4 rounded-lg overflow-hidden bg-gray-800 relative group">
                    <img
                      src={thumbnail.url}
                      alt={`${thumbnail.quality} thumbnail`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden w-full h-full items-center justify-center text-gray-400">
                      <SafeIcon icon={FiImage} className="text-2xl" />
                    </div>
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handlePreview(thumbnail)}
                        className="bg-black/50 p-2 rounded-lg hover:bg-black/70 transition-colors"
                      >
                        <SafeIcon icon={FiExternalLink} className="text-white text-sm" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold">{thumbnail.quality}</h4>
                      <p className="text-sm text-gray-400">{thumbnail.size}</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDownload(thumbnail)}
                      disabled={downloading[thumbnail.quality]}
                      className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2"
                    >
                      {downloading[thumbnail.quality] ? (
                        <SafeIcon icon={FiLoader} className="animate-spin text-sm" />
                      ) : (
                        <SafeIcon icon={FiDownload} className="text-sm" />
                      )}
                      <span>{downloading[thumbnail.quality] ? 'Downloading...' : 'Download'}</span>
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ThumbnailDownloader;