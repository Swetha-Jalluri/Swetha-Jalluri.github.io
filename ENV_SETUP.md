# Environment Variable Setup Guide

## For Windows (PowerShell)

Since you're on Windows PowerShell, you need to create the `.env` file manually.

### Option 1: Create file manually (Recommended)

1. In your project root directory (`C:\Users\jallu\Swetha_Portfolio`), create a new file named `.env`
2. Open it in a text editor
3. Add the following content:

```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

4. Replace `your_actual_api_key_here` with your actual Gemini API key from: https://makersuite.google.com/app/apikey
5. Save the file

### Option 2: Using PowerShell command

Run this command in PowerShell (replace with your actual API key):

```powershell
Set-Content -Path .env -Value "VITE_GEMINI_API_KEY=your_actual_api_key_here"
```

### Option 3: Using Command Prompt

```cmd
echo VITE_GEMINI_API_KEY=your_actual_api_key_here > .env
```

## Verify the file was created

Check that `.env` exists in your project root:
```powershell
Get-Content .env
```

You should see:
```
VITE_GEMINI_API_KEY=your_actual_api_key_here
```

## Important Notes

- The `.env` file should be in the root directory (same level as `package.json`)
- Never commit `.env` to git (it's already in `.gitignore`)
- Restart your dev server after creating/updating `.env`
- The API key should not have quotes around it

## Getting Your Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key
5. Paste it in your `.env` file

## Testing

After setting up, run:
```bash
npm run dev
```

The chatbot should work once you have a valid API key!

