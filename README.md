# iDownload - YouTube Video & Thumbnail Downloader

A fully functional YouTube downloader built with React, Vite, and Tailwind CSS. Download YouTube videos and thumbnails in various qualities directly to your device.

## Features

- 🎥 **Video Downloader**: Download YouTube videos in multiple qualities (360p, 480p, 720p, 1080p)
- 🖼️ **Thumbnail Downloader**: Extract and download video thumbnails in different resolutions
- 🚀 **Fast & Secure**: No tracking, no ads, completely free
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- ⚡ **Real-time Processing**: Instant video analysis and download preparation
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## How to Use

1. **Video Downloader**:
   - Paste any YouTube video URL
   - Click "Analyze" to fetch video information
   - Choose your preferred quality and click "Download"
   - The video will be saved to your device

2. **Thumbnail Downloader**:
   - Paste any YouTube video URL
   - Click "Get Thumbnails" to fetch available thumbnail sizes
   - Preview and download thumbnails in your preferred resolution

## Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/idownload.git
cd idownload
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Configuration

For enhanced functionality, you can configure API endpoints:

1. Copy `.env.example` to `.env.local`
2. Add your API keys for YouTube services
3. Restart the development server

## Supported URL Formats

- `https://www.youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- `https://www.youtube.com/embed/VIDEO_ID`
- `https://www.youtube.com/shorts/VIDEO_ID`

## Technical Details

### Download Process

The application uses multiple fallback methods to ensure reliable downloads:

1. **Primary Method**: Direct YouTube video URLs with proper authentication
2. **Fallback Method**: Proxy services for cross-origin downloads
3. **Final Fallback**: Browser-based download with user interaction

### File Formats

- **Videos**: MP4 format with H.264 codec
- **Audio**: MP3 format for audio-only downloads
- **Thumbnails**: JPEG format in various resolutions

### Browser Compatibility

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## API Integration

The app is designed to work with various YouTube APIs:

### RapidAPI Integration (Optional)
```javascript
// Add to .env.local
VITE_RAPIDAPI_KEY=your_api_key
```

### Custom Backend API
You can integrate your own backend for better reliability:

```javascript
// youtubeService.js configuration
const baseURL = process.env.VITE_YOUTUBE_API_URL || 'https://your-api.com';
```

## Security & Privacy

- ❌ No user tracking or analytics
- ❌ No ads or popups
- ❌ No data storage or cookies
- ✅ All processing happens in the browser
- ✅ YouTube URLs are processed locally

## Limitations

- Download speed depends on your internet connection
- Some videos may have download restrictions
- API rate limits may apply for high usage
- Certain private/drm-protected videos cannot be downloaded

## Troubleshooting

### Download Issues
- Check your internet connection
- Verify the YouTube URL is correct
- Try a different video quality
- Disable ad blockers temporarily

### API Errors
- The app will fall back to alternative methods automatically
- No configuration is required for basic functionality

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues and feature requests, please open an issue on GitHub.

---

**Note**: This application is for educational and personal use only. Please respect YouTube's Terms of Service and copyright laws.