# 🚀 GitHub Pages Deployment Guide

Simple step-by-step instructions to publish your portfolio at `jalluriswetha.github.io`

## Prerequisites

- GitHub account (free)
- Git installed on your computer
- Node.js and npm installed

## Step-by-Step Instructions

### Step 1: Install GitHub Pages Deployment Tool

Open your terminal in the project folder and run:

```bash
npm install --save-dev gh-pages
```

### Step 2: Create GitHub Repository

1. **Go to GitHub.com** and sign in
2. Click the **"+"** icon in the top right corner
3. Select **"New repository"**
4. **Repository name**: Type exactly: `jalluriswetha.github.io`
   - ⚠️ **Important**: Must match your GitHub username exactly!
5. **Description**: "My Portfolio Website" (optional)
6. **Visibility**: Select **Public** (required for free GitHub Pages)
7. **DO NOT** check any boxes (no README, .gitignore, or license)
8. Click **"Create repository"**

### Step 3: Initialize Git (if not already done)

In your project folder, open terminal and run:

```bash
git init
```

### Step 4: Add All Files to Git

```bash
git add .
```

### Step 5: Create First Commit

```bash
git commit -m "Initial commit: Portfolio website"
```

### Step 6: Connect to GitHub Repository

Replace `jalluriswetha` with your actual GitHub username if different:

```bash
git remote add origin https://github.com/jalluriswetha/jalluriswetha.github.io.git
```

### Step 7: Push Code to GitHub

```bash
git branch -M main
git push -u origin main
```

You may be asked to enter your GitHub username and password (or personal access token).

### Step 8: Deploy to GitHub Pages

```bash
npm run deploy
```

This command will:
- Build your website
- Deploy it to GitHub Pages
- Make it live at `https://jalluriswetha.github.io`

### Step 9: Enable GitHub Pages (if needed)

1. Go to your repository on GitHub: `https://github.com/jalluriswetha/jalluriswetha.github.io`
2. Click **Settings** (top menu)
3. Click **Pages** (left sidebar)
4. Under **Source**, select **"gh-pages"** branch
5. Click **Save**

### Step 10: Wait and Visit Your Site

- **Wait 1-2 minutes** for GitHub to process your site
- Visit: **https://jalluriswetha.github.io**
- Your portfolio is now live! 🎉

## 🔄 Updating Your Site

Whenever you make changes to your portfolio:

1. **Make your changes** in the code
2. **Test locally**: `npm run dev`
3. **Commit changes**:
   ```bash
   git add .
   git commit -m "Updated portfolio content"
   git push
   ```
4. **Deploy updates**:
   ```bash
   npm run deploy
   ```

Wait 1-2 minutes, then refresh your website to see the changes!

## ⚠️ Important Notes

- **Repository name must be**: `jalluriswetha.github.io` (exactly matching your GitHub username)
- **First deployment** may take 5-10 minutes
- **Future updates** take 1-2 minutes
- **Always run** `npm run deploy` after making changes to publish them

## 🐛 Troubleshooting

### "Repository not found" error?
- Check that the repository name matches your GitHub username exactly
- Make sure the repository exists on GitHub

### Site shows 404 error?
- Wait 5-10 minutes after first deployment
- Check GitHub Pages settings (Settings → Pages → Source should be "gh-pages")
- Make sure repository is Public

### Changes not showing?
- Clear browser cache (Ctrl+Shift+R or Cmd+Shift+R)
- Wait 1-2 minutes after running `npm run deploy`
- Check if deployment completed successfully

### Build errors?
- Run `npm install` to ensure all dependencies are installed
- Check that you're in the correct project folder

## ✅ Success Checklist

- [ ] Repository created on GitHub with name `jalluriswetha.github.io`
- [ ] Repository is Public
- [ ] Code pushed to GitHub
- [ ] `npm run deploy` completed successfully
- [ ] GitHub Pages enabled (Settings → Pages)
- [ ] Site accessible at `https://jalluriswetha.github.io`

## 📞 Need Help?

If you encounter any issues:
1. Check the error message in the terminal
2. Verify all steps were completed correctly
3. Check GitHub repository settings
4. Wait a few minutes and try again

---

**Your portfolio will be live at: https://jalluriswetha.github.io** 🎊

