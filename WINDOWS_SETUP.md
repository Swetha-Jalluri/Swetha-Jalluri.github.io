# Windows Setup Guide

## ✅ Security Vulnerabilities Fixed!

The security vulnerabilities have been resolved. Your project now shows **0 vulnerabilities**.

## 📝 Creating the .env File on Windows

Since you're on Windows PowerShell, here are the easiest ways to create the `.env` file:

### Method 1: Use the PowerShell Script (Easiest)

1. Run the provided script:
   ```powershell
   .\create-env.ps1
   ```

2. Enter your Gemini API key when prompted, or press Enter to use a placeholder

### Method 2: Manual Creation

1. **Using Notepad:**
   - Right-click in your project folder
   - Select "New" → "Text Document"
   - Name it `.env` (make sure to remove the `.txt` extension)
   - Open it and add:
     ```
     VITE_GEMINI_API_KEY=your_actual_api_key_here
     ```
   - Save the file

2. **Using PowerShell:**
   ```powershell
   "VITE_GEMINI_API_KEY=your_actual_api_key_here" | Out-File -FilePath .env -Encoding utf8
   ```

3. **Using Command Prompt:**
   ```cmd
   echo VITE_GEMINI_API_KEY=your_actual_api_key_here > .env
   ```

### Method 3: Using VS Code

1. Open VS Code in your project folder
2. Create a new file named `.env`
3. Add: `VITE_GEMINI_API_KEY=your_actual_api_key_here`
4. Save

## 🔑 Getting Your Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key
5. Paste it in your `.env` file (replace `your_actual_api_key_here`)

## ⚠️ About Deprecation Warnings

The deprecation warnings you see are **harmless** for now:
- They're in development dependencies only
- They don't affect your production build
- They're just notifications that some packages have newer versions
- Your app will work perfectly fine

These warnings appear because:
- ESLint 8 is deprecated (but still works)
- Some older dependencies use deprecated packages
- These are dev tools, not production code

You can safely ignore them for now, or we can update them later if needed.

## ✅ Verify Setup

After creating `.env`, verify it exists:
```powershell
Get-Content .env
```

You should see:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

## 🚀 Next Steps

1. ✅ Dependencies installed
2. ✅ Security vulnerabilities fixed
3. ⏳ Create `.env` file (use one of the methods above)
4. ⏳ Add your photo to `public/images/profile.jpg`
5. ⏳ Add your resume to `public/resume.pdf`
6. ⏳ Run `npm run dev` to start the development server

## 🎉 You're Almost Ready!

Once you've added your `.env` file, photo, and resume, you can start the development server:

```powershell
npm run dev
```

Your portfolio will be available at: http://localhost:3000

