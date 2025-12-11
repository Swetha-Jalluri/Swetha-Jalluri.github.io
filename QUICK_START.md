# ⚡ Quick Start Guide

## Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open browser**
   - Site will open at `http://localhost:3000`

## Deploy to GitHub Pages

1. **Install deployment tool**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Create GitHub repository**
   - Name: `jalluriswetha.github.io`
   - Make it Public

3. **Push code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/jalluriswetha/jalluriswetha.github.io.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Visit your site**
   - Go to: `https://jalluriswetha.github.io`
   - Wait 1-2 minutes if it's the first deployment

## Update Your Site

After making changes:

```bash
git add .
git commit -m "Your update message"
git push
npm run deploy
```

---

**For detailed instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)**
