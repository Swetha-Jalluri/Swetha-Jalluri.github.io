# Quick Fix: Google Drive Resume Link

## The Error You're Seeing

The error "Sorry, the file you have requested does not exist" means you need to replace the placeholder with your actual Google Drive file ID.

## Quick Steps to Fix

### Step 1: Upload Resume to Google Drive
1. Go to https://drive.google.com
2. Upload your `Swetha_Jalluri_Resume.pdf`

### Step 2: Get the Shareable Link
1. Right-click the uploaded file
2. Click "Share" or "Get link"
3. Set to "Anyone with the link can view"
4. Copy the link

### Step 3: Extract File ID
Your link will look like:
```
https://drive.google.com/file/d/1ABC123xyz456DEF789ghi012jkl345mno/view?usp=sharing
```

The File ID is the part between `/d/` and `/view`:
- **File ID:** `1ABC123xyz456DEF789ghi012jkl345mno`

### Step 4: Update Config File
Open `src/config/resume.js` and replace the placeholder:

**Change this:**
```javascript
export const RESUME_GOOGLE_DRIVE_ID = 'YOUR_GOOGLE_DRIVE_FILE_ID';
```

**To this (with your actual file ID):**
```javascript
export const RESUME_GOOGLE_DRIVE_ID = '1ABC123xyz456DEF789ghi012jkl345mno';
```

### Step 5: Save and Test
1. Save the file
2. The dev server will auto-reload
3. Click the resume button - it should now work!

## Alternative: Use Direct PDF Link

If you prefer to keep the PDF on your website instead of Google Drive, I can change it back to use the local file. Just let me know!

