# 🔑 RapidAPI yt-api Setup Guide

## Why yt-api?

After illegal sites got shut down by IFPI, we now use **yt-api** - a legitimate, legal, professionally-maintained YouTube downloader.

**Best part?** It's free and works great!

---

## Complete Setup (5 Minutes)

### Step 1: Create RapidAPI Account

1. **Go to:** https://rapidapi.com
2. **Click "Sign Up"** (top right)

**Choose one:**
- 📧 Email signup
- 🔵 Sign in with Google
- 🐙 Sign in with GitHub

3. **Verify** your email/account

---

### Step 2: Subscribe to yt-api

1. **Click "Explore"** in RapidAPI
2. **Search:** `yt-api`
3. **Look for** "yt-api" by "ytjar"
4. **Click it**

You'll see the API page with a **"Subscribe"** button.

5. **Click "Subscribe"** (it's FREE!)
6. **Choose FREE plan** (default)
7. **Confirm subscription**

---

### Step 3: Get Your API Key

1. **Click your profile icon** (top right)
2. **Select "My Subscriptions"**
3. **Find "yt-api"** in the list
4. **Click on it**

You'll see:
- **X-RapidAPI-Key** ← Copy this!
- **X-RapidAPI-Host** ← Note this too

5. **Copy the key** (click the copy icon)

Example key (don't use this):
```
abc123xyz789def456ghi789jkl012mno345pqr
```

---

### Step 4: Add Key to Your Project

1. **Navigate to project folder:**
```
c:\Users\Maxime\Desktop\perfect\youtube
```

2. **Open in VS Code**

3. **Create new file:** `.env.local`
   - Right-click in file explorer
   - "New File"
   - Type: `.env.local`

4. **Add your key:**
```
VITE_RAPIDAPI_KEY=your_key_here
VITE_RAPIDAPI_HOST=yt-api.p.rapidapi.com
```

Replace `your_key_here` with your actual key!

Example:
```
VITE_RAPIDAPI_KEY=abc123xyz789def456ghi789jkl012mno345pqr
VITE_RAPIDAPI_HOST=yt-api.p.rapidapi.com
```

5. **Save file** (Ctrl+S)

---

### Step 5: Restart Dev Server

1. **Stop server** if running (Ctrl+C in terminal)
2. **Run:**
```bash
npm run dev
```

Wait for it to start...

---

### Step 6: Test It! ✅

1. **Open in browser:** http://localhost:5173
2. **Paste URL:**
```
https://www.youtube.com/watch?v=dQw4w9WgXcQ
```
3. **Click "Analyze"**
4. **Click "Download"** on any quality
5. **File downloads!** 🎉

---

## Success Checklist

- [ ] RapidAPI account created
- [ ] Email verified
- [ ] yt-api subscribed (FREE plan)
- [ ] API key copied
- [ ] `.env.local` created
- [ ] Key added to `.env.local`
- [ ] Dev server restarted
- [ ] Test download works

---

## Troubleshooting

### Problem: Download doesn't work

**Check:**
1. Is API key correct in `.env.local`?
2. Did you restart dev server after adding key?
3. Is RapidAPI subscription active?
4. Check browser console (F12) for errors

### Problem: "API key not valid"

**Solution:**
1. Double-check API key spelling
2. Make sure there are no extra spaces
3. Make sure host is correct: `yt-api.p.rapidapi.com`

### Problem: "Rate limit exceeded"

**Info:**
- Free tier: 500 requests/month
- That's ~16 per day
- Resets monthly
- Upgrade if you need more

### Problem: Still not working?

**Debug steps:**
1. **Check file location:**
   - Open terminal
   - Run: `Test-Path "c:\Users\Maxime\Desktop\perfect\youtube\.env.local"`
   - Should say: `True`

2. **Check file content:**
   - Run: `Get-Content "c:\Users\Maxime\Desktop\perfect\youtube\.env.local"`
   - Should show your key

3. **Check subscription:**
   - Visit: https://rapidapi.com/dashboard
   - Find "yt-api"
   - Should show "SUBSCRIBED"

4. **Check console logs:**
   - Press F12 in browser
   - Go to Console tab
   - Try downloading again
   - Look for error messages

---

## API Details

**API Name:** yt-api
**Provider:** ytjar on RapidAPI
**Free Quota:** 500 requests/month
**Features:**
- Video download
- Multiple qualities
- Audio extraction
- Format selection

**What's 500 requests?**
- ~16 downloads per day
- Perfect for personal use
- Resets each month

---

## Important Notes

⚠️ **Keep API Key Safe:**
- Don't commit `.env.local` to GitHub
- Don't share your key
- Don't paste it in public forums
- It's personal to your account

✅ **Legitimate Use:**
- Personal downloads: OK ✅
- Educational use: OK ✅
- Content creator downloads: OK ✅
- Copyright-respecting: OK ✅

❌ **Not Allowed:**
- Mass downloading for distribution
- Circumventing copyright protections
- Violating YouTube Terms of Service
- Commercial use without permission

---

## Next Steps

You're all set! Now you can:

1. ✅ Download YouTube videos legally
2. ✅ Support creators
3. ✅ Use a reliable, maintained service
4. ✅ Never worry about shutdowns

**Happy downloading!** 🚀

---

## Need More Help?

**Documentation:**
- RapidAPI Help: https://rapidapi.com/support
- yt-api Docs: https://rapidapi.com/ytjar/api/yt-api

**Quick Links:**
- RapidAPI Dashboard: https://rapidapi.com/dashboard
- Manage Subscriptions: https://rapidapi.com/subscriptions

**Still stuck?**
- Check all steps above
- Verify file paths
- Check browser console (F12)
- Share error messages for help

---

**You're all set! Your YouTube downloader now works legally and reliably!** ✅
