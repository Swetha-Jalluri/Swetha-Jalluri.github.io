# Chatbot Setup Guide

## Why the Chatbot Isn't Working

The chatbot requires a Google Gemini API key to function. If you see an error message or the chatbot doesn't respond, it means the API key is not configured.

## Quick Setup

### Step 1: Get Your Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the API key (it will look like: `AIzaSy...`)

### Step 2: Create .env File

**On Windows PowerShell, run:**
```powershell
"VITE_GEMINI_API_KEY=your_actual_api_key_here" | Out-File -FilePath .env -Encoding utf8
```

**Or manually:**
1. Create a new file named `.env` in your project root (same folder as `package.json`)
2. Add this line (replace with your actual key):
   ```
   VITE_GEMINI_API_KEY=AIzaSyYourActualKeyHere
   ```

### Step 3: Restart Dev Server

1. Stop the server: Press `Ctrl + C` in terminal
2. Start again: `npm run dev`
3. The chatbot should now work!

## Testing

1. Click the chat icon (bottom right)
2. Type a question like "Tell me about Lab Lens"
3. The chatbot should respond with information about Swetha's projects

## Troubleshooting

### Error: "API key not configured"
- Make sure `.env` file exists in project root
- Make sure the key starts with `VITE_GEMINI_API_KEY=`
- Restart the dev server after creating/updating `.env`

### Error: "Failed to get AI response"
- Check your API key is valid
- Make sure you have internet connection
- Check browser console (F12) for detailed errors

### Chatbot Still Not Working?
- Verify `.env` file is in the correct location: `C:\Users\jallu\Swetha_Portfolio\.env`
- Check the file doesn't have extra spaces or quotes around the key
- Make sure you restarted the dev server after creating `.env`

## Note

The chatbot is optional - your portfolio works perfectly without it! If you don't want to set it up, users can still contact you via the contact form or email.

