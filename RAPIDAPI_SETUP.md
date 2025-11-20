# RapidAPI Key Setup Guide - Complete Steps

## Step 1: Create RapidAPI Account

### 1.1 Go to RapidAPI Website
- Open your browser and navigate to: **https://rapidapi.com**
- You'll see the RapidAPI homepage

### 1.2 Sign Up
**Option A - Sign up with Email:**
1. Click **"Sign Up"** button (top right corner)
2. Enter your email address
3. Create a strong password
4. Click **"Create Account"**
5. Verify your email (check your inbox for verification link)

**Option B - Sign up with Google:**
1. Click **"Sign Up"** button
2. Click **"Sign up with Google"**
3. Select your Google account
4. Grant permissions
5. Done!

**Option C - Sign up with GitHub:**
1. Click **"Sign Up"** button
2. Click **"Sign up with GitHub"**
3. Authorize the application
4. Done!

---

## Step 2: Find a YouTube Downloader API

### 2.1 Search for YouTube Downloader

1. **After logging in**, you'll see the RapidAPI dashboard
2. Click on the **"Explore"** or **"Search"** option
3. In the search box, type: **`youtube downloader`**
4. Press Enter

### 2.2 Browse Available APIs

You'll see several options. Here are the **recommended ones with free tiers:**

| API Name | Free Tier | Rate Limit | Notes |
|----------|-----------|-----------|-------|
| **YouTube Video Download Info** | ✅ Yes | 100 requests/day | Most reliable |
| **YouTube Download API** | ✅ Yes | 500 requests/month | Good alternative |
| **Video Converter & Downloader** | ✅ Yes | 100 requests/day | Feature-rich |

**Recommended:** Use **"YouTube Video Download Info"** API

---

## Step 3: Subscribe to an API

### 3.1 Select YouTube Video Download Info API

1. Search for **"YouTube Video Download Info"**
2. Click on the API from the results
3. You'll see the API details page

### 3.2 Choose Free Tier

1. Scroll down to find **"Pricing"** section
2. You'll see different plans:
   - ⭐ **FREE** - Start here!
   - BASIC - $9.99/month
   - PROFESSIONAL - $99/month
   - ENTERPRISE - Custom

3. Click the **"Subscribe"** button under the FREE plan
4. Confirm the subscription

---

## Step 4: Get Your API Key

### 4.1 Go to Your Dashboard

1. After subscribing, click your **profile icon** (top right)
2. Select **"My Subscriptions"** or **"Dashboard"**
3. You should see your newly subscribed API

### 4.2 Find Your API Key

1. Look for the subscribed API in the list
2. Click on it or find the **"API Key"** section
3. You'll see your credentials:
   - **X-RapidAPI-Key** - This is what you need! ✅
   - **X-RapidAPI-Host** - Also needed

### 4.3 Copy Your Key

Click the **copy icon** next to your API key to copy it to clipboard.

**Example:**
```
X-RapidAPI-Key: abc123xyz789def456ghi789jkl012mno345pqr
```

---

## Step 5: Add Key to Your Project

### 5.1 Create Environment File

1. Open your project folder in VS Code:
   ```
   c:\Users\Maxime\Desktop\perfect\youtube
   ```

2. Create a new file called `.env.local` in the root directory (same level as `package.json`)
   - Right-click in the Explorer panel
   - Select "New File"
   - Name it: `.env.local`

### 5.2 Add Your API Key

1. Open the `.env.local` file
2. Paste this content:

```
VITE_RAPIDAPI_KEY=your_api_key_here
VITE_RAPIDAPI_HOST=youtube-video-download-info.p.rapidapi.com
```

3. **Replace `your_api_key_here`** with your actual key from Step 4.3

**Example (do NOT use this key!):**
```
VITE_RAPIDAPI_KEY=abc123xyz789def456ghi789jkl012mno345pqr
VITE_RAPIDAPI_HOST=youtube-video-download-info.p.rapidapi.com
```

4. **Save the file** (Ctrl+S)

---

## Step 6: Test the Setup

### 6.1 Restart Development Server

1. Stop the current server (press `Ctrl+C` in terminal if running)
2. Run the dev server again:
   ```bash
   npm run dev
   ```

### 6.2 Test Download Function

1. Open the app in browser: `http://localhost:5173`
2. Paste a YouTube URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
3. Click **"Analyze"**
4. Select a quality (try 720p)
5. Click **"Download"**
6. ✅ File should download to your Downloads folder

### 6.3 Check Console for Logs

1. Press **F12** to open Developer Tools
2. Go to **Console** tab
3. Look for logs like:
   ```
   Starting download: video_title_720p.mp4
   ```

---

## Common Issues & Solutions

### ❌ Error: "API key not valid"

**Problem:** The key is incorrect or missing

**Solution:**
1. Double-check your `.env.local` file has the correct key
2. Verify there are no extra spaces
3. Restart the dev server (stop and `npm run dev`)
4. Check RapidAPI dashboard to confirm you have an active subscription

### ❌ Error: "Rate limit exceeded"

**Problem:** You've used all free requests for the day

**Solution:**
1. Wait for the next day (free tier resets daily)
2. Or upgrade to a paid plan on RapidAPI
3. Or use a self-hosted backend (advanced option)

### ❌ Video still not downloading

**Problem:** Even with key, download doesn't work

**Solution:**
1. Try a different YouTube URL
2. Try a different quality option
3. Check browser console for specific error (F12)
4. Some videos may have download restrictions

### ❌ `.env.local` file not being recognized

**Problem:** Changes to `.env.local` don't take effect

**Solution:**
1. Save the file (Ctrl+S)
2. **RESTART the dev server completely:**
   - Press Ctrl+C to stop
   - Run `npm run dev` again
3. The environment variables are only loaded on server start

---

## Step-by-Step Visual Summary

```
1. Go to https://rapidapi.com
   ↓
2. Sign Up (Email/Google/GitHub)
   ↓
3. Verify Email
   ↓
4. Click "Explore" and search "youtube downloader"
   ↓
5. Click "YouTube Video Download Info" API
   ↓
6. Click "Subscribe" on FREE plan
   ↓
7. Go to "My Subscriptions"
   ↓
8. Find and COPY your API Key
   ↓
9. Create .env.local file in project root
   ↓
10. Paste: VITE_RAPIDAPI_KEY=your_key
   ↓
11. Save and restart: npm run dev
   ↓
12. Test download in app
   ✅ DONE!
```

---

## Important Notes

⚠️ **DO NOT share your API key!**
- Don't commit `.env.local` to Git
- Don't paste it in public forums
- It's personal and can be abused

✅ **Free Tier Limits**
- Usually 100-500 requests per day
- Perfect for personal use
- Resets daily or monthly depending on API

✅ **To Regenerate Key**
If you think your key is compromised:
1. Go to RapidAPI dashboard
2. Find the API subscription
3. Look for "Regenerate Key" option
4. Update your `.env.local` with new key

---

## Verification Checklist

Before moving forward, confirm:

- [ ] RapidAPI account created and verified
- [ ] YouTube downloader API subscribed (FREE tier)
- [ ] API Key copied
- [ ] `.env.local` file created in project root
- [ ] `VITE_RAPIDAPI_KEY` added with correct value
- [ ] Dev server restarted after adding key
- [ ] Test download works in the app

---

## Need Extra Help?

### Check Your `.env.local` File

Run this in terminal to verify the file exists:
```powershell
Test-Path "c:\Users\Maxime\Desktop\perfect\youtube\.env.local"
```

Should return: `True`

### View File Contents

```powershell
Get-Content "c:\Users\Maxime\Desktop\perfect\youtube\.env.local"
```

Should show your API key

### Get RapidAPI Support

- Visit: https://rapidapi.com/support
- Check: https://rapidapi.com/docs
- Email: support@rapidapi.com

---

## Alternative: YouTube Download APIs Comparison

If YouTube Video Download Info doesn't work, try these alternatives:

### Option 1: RapidAPI - Video Converter & Downloader
- Link: https://rapidapi.com/Glority/api/video-converter-download
- Free tier: 100 requests/day
- Format: MP4, WebM, MP3

### Option 2: RapidAPI - YouTube Download
- Link: https://rapidapi.com/elsmoren40/api/youtube-download
- Free tier: 500 requests/month
- Format: MP4, WebM

### Option 3: YouTube API (Official - Advanced)
- Requires Google Cloud Project setup
- More complex but more reliable
- Better rate limits for serious projects

---

**You're all set! Your YouTube downloader should now work properly.** 🎉

If you run into any issues, check the console logs (F12) and share the error message for debugging!
