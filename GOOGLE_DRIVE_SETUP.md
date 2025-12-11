# How to Set Up Google Drive Resume Link

## Step 1: Upload Your Resume to Google Drive

1. Go to [Google Drive](https://drive.google.com)
2. Click "New" → "File upload"
3. Select your `Swetha_Jalluri_Resume.pdf` file
4. Wait for it to upload

## Step 2: Get Shareable Link

1. Right-click on the uploaded PDF file
2. Click "Share" or "Get link"
3. Make sure the link sharing is set to "Anyone with the link can view"
4. Copy the link

The link will look like:
```
https://drive.google.com/file/d/1ABC123xyz456DEF789ghi012jkl345mno/view?usp=sharing
```

## Step 3: Extract the File ID

From the link above, the File ID is the part between `/d/` and `/view`:
- File ID: `1ABC123xyz456DEF789ghi012jkl345mno`

## Step 4: Update the Code

Replace `YOUR_GOOGLE_DRIVE_FILE_ID` in these files with your actual File ID:

1. **src/components/Hero.jsx** (line ~114 and ~120)
2. **src/components/Contact.jsx** (line ~142 and ~147)

Replace:
```javascript
'https://drive.google.com/file/d/YOUR_GOOGLE_DRIVE_FILE_ID/view?usp=sharing'
```

With:
```javascript
'https://drive.google.com/file/d/YOUR_ACTUAL_FILE_ID/view?usp=sharing'
```

## Alternative: Direct Link Format

If you want to use the direct viewer format, you can also use:
```
https://drive.google.com/viewerng/viewer?embedded=true&url=https://drive.google.com/uc?export=download&id=YOUR_FILE_ID
```

But the simpler format above should work fine!

## Quick Example

If your Google Drive link is:
```
https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing
```

Then your File ID is: `1a2b3c4d5e6f7g8h9i0j`

Update the code to:
```javascript
'https://drive.google.com/file/d/1a2b3c4d5e6f7g8h9i0j/view?usp=sharing'
```

## After Updating

1. Save the files
2. The dev server will auto-reload
3. Test the resume button - it should now open in Google Drive viewer!

