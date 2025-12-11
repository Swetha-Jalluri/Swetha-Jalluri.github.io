# Image Loading Troubleshooting

## Quick Fixes

### 1. Hard Refresh Browser
- **Windows/Linux:** `Ctrl + Shift + R` or `Ctrl + F5`
- **Mac:** `Cmd + Shift + R`

### 2. Clear Browser Cache
- Open Developer Tools (F12)
- Right-click the refresh button
- Select "Empty Cache and Hard Reload"

### 3. Check Image Path Directly
Try accessing the image directly in your browser:
```
http://localhost:3000/images/profile.jpg
```

If this works, the image is fine and it's a caching issue.

### 4. Restart Dev Server
1. Stop the server: Press `Ctrl + C` in terminal
2. Start again: `npm run dev`
3. Hard refresh browser

### 5. Check Browser Console
1. Press `F12` to open Developer Tools
2. Go to Console tab
3. Look for errors like:
   - `404 Not Found` - Image path is wrong
   - `Failed to load resource` - Image doesn't exist
   - `CORS error` - Unlikely in development

### 6. Verify File Location
Make sure your file structure is:
```
public/
  images/
    profile.jpg  ← Should be here
  resume.pdf
```

### 7. Check File Extension
- File should be named exactly: `profile.jpg`
- Not `profile.jpg.jpg` or `profile.JPG` (case-sensitive on some systems)

### 8. Image Format Issues
- Make sure the image is a valid JPG/JPEG file
- Try opening it in an image viewer to verify it's not corrupted

## Common Issues

### Issue: Image shows broken icon
**Solution:** File path is wrong or file doesn't exist

### Issue: Image doesn't load but no error
**Solution:** Browser cache - do hard refresh

### Issue: 404 error in console
**Solution:** Check file name and location match exactly

### Issue: Image loads in browser but not on page
**Solution:** Check React component image src path matches

## Still Not Working?

1. Check terminal for any errors
2. Verify the image file size isn't too large (> 5MB might cause issues)
3. Try converting the image to a different format (PNG)
4. Check if other images (like favicon) load correctly

