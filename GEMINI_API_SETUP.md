# Google Gemini API - FREE Setup Guide

## ✅ Yes, Gemini API is FREE!

Google Gemini API offers a **generous free tier** with:
- **No credit card required**
- **60 requests per minute** (free tier)
- **1,500 requests per day** (free tier)
- Perfect for personal portfolios and small projects

## Quick Setup (5 minutes)

### Step 1: Get Your Free API Key

1. Visit: **https://makersuite.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy your API key (starts with `AIzaSy...`)

### Step 2: Create .env File

**On Windows PowerShell:**
```powershell
"VITE_GEMINI_API_KEY=your_actual_api_key_here" | Out-File -FilePath .env -Encoding utf8
```

**Or manually:**
1. Create a file named `.env` in your project root
2. Add this line (replace with your actual key):
   ```
   VITE_GEMINI_API_KEY=AIzaSyYourActualKeyHere
   ```

### Step 3: Restart Dev Server

1. Stop server: `Ctrl + C`
2. Start again: `npm run dev`
3. Chatbot should now work! 🎉

## Testing

1. Click the chat button (bottom right)
2. Ask: "Tell me about Lab Lens"
3. The AI should respond with project details!

## Pricing (After Free Tier)

If you exceed the free tier:
- **$0.00025 per 1K characters** (very cheap!)
- Most portfolios won't exceed free tier
- You'll get warnings before charges

## Troubleshooting

**Error: "API key not configured"**
- Make sure `.env` file exists
- Restart dev server after creating `.env`
- Check key doesn't have quotes or spaces

**Error: "Failed to get AI response"**
- Check internet connection
- Verify API key is correct
- Check browser console (F12) for details

## Security Note

- Never commit `.env` to Git (already in `.gitignore`)
- The API key is safe - it's only used client-side
- Free tier is perfect for portfolios!

