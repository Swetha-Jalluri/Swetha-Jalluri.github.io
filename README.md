# Swetha Jalluri - Portfolio Website

A modern, responsive portfolio website showcasing Swetha Jalluri's work, experience, and skills as a Data Analytics Engineering graduate student specializing in AI/ML and MLOps.

## 🚀 Features

- **Modern Design**: Clean, professional design with dark theme
- **Responsive**: Fully responsive across mobile, tablet, and desktop
- **Smooth Animations**: Beautiful animations using Framer Motion
- **Fast Performance**: Optimized with Vite for lightning-fast loading
- **SEO Friendly**: Proper meta tags and semantic HTML

## 📁 Project Structure

```
Swetha_Portfolio/
├── public/                 # Static assets
│   ├── images/            # Images (profile, projects)
│   └── Swetha_Jalluri_Resume.pdf
├── src/
│   ├── components/        # React components
│   │   ├── About.jsx      # About section
│   │   ├── Contact.jsx    # Contact section
│   │   ├── Education.jsx  # Education section
│   │   ├── Experience.jsx # Work experience
│   │   ├── Footer.jsx     # Footer component
│   │   ├── Hero.jsx       # Hero/landing section
│   │   ├── Navbar.jsx     # Navigation bar
│   │   ├── Projects.jsx   # Projects showcase
│   │   └── Skills.jsx     # Skills section
│   ├── config/            # Configuration files
│   │   └── resume.js      # Resume URL configuration
│   ├── hooks/             # Custom React hooks
│   │   └── useTheme.js    # Theme management
│   ├── pages/             # Page components
│   │   └── HomePage.jsx   # Main homepage
│   ├── styles/            # Global styles
│   │   └── globals.css    # Global CSS and Tailwind
│   ├── utils/             # Utility functions
│   │   └── animations.js  # Animation variants
│   ├── App.jsx            # Main app component
│   └── main.jsx           # Entry point
├── index.html             # HTML template
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind CSS config
├── vite.config.js         # Vite build config
└── README.md              # This file
```

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Router** - Client-side routing

## 📦 Installation

1. **Clone the repository** (or download the project)
   ```bash
   git clone <your-repo-url>
   cd Swetha_Portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - The site will open at `http://localhost:3000`

## 🏗️ Build for Production

To create a production build:

```bash
npm run build
```

This creates a `dist` folder with optimized files ready for deployment.

## 📤 Deploy to GitHub Pages

Follow these simple steps to publish your portfolio at `jalluriswetha.github.io`:

### Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Repository name: **`jalluriswetha.github.io`** (must match your GitHub username exactly)
4. Description: "My Portfolio Website"
5. Make it **Public** (required for free GitHub Pages)
6. **DO NOT** initialize with README, .gitignore, or license
7. Click **"Create repository"**

### Step 2: Install GitHub Pages Plugin

Install the GitHub Pages deployment plugin:

```bash
npm install --save-dev gh-pages
```

### Step 3: Update package.json

Add these scripts to your `package.json`:

```json
"scripts": {
  "dev": "vite",
  "build": "vite build",
  "preview": "vite preview",
  "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
  "deploy": "npm run build && gh-pages -d dist"
}
```

### Step 4: Initialize Git (if not already done)

```bash
git init
```

### Step 5: Add All Files

```bash
git add .
```

### Step 6: Create First Commit

```bash
git commit -m "Initial commit: Portfolio website"
```

### Step 7: Connect to GitHub Repository

Replace `jalluriswetha` with your actual GitHub username:

```bash
git remote add origin https://github.com/jalluriswetha/jalluriswetha.github.io.git
```

### Step 8: Push to GitHub

```bash
git branch -M main
git push -u origin main
```

### Step 9: Deploy to GitHub Pages

```bash
npm run deploy
```

This will:
1. Build your site
2. Deploy it to the `gh-pages` branch
3. Make it live at `https://jalluriswetha.github.io`

### Step 10: Enable GitHub Pages (if needed)

1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Under **Source**, select **"gh-pages branch"**
4. Click **Save**

### Step 11: Wait and Visit

- Wait 1-2 minutes for GitHub to process
- Visit: `https://jalluriswetha.github.io`

## 🔄 Updating Your Site

Whenever you make changes:

1. **Make your changes** to the code
2. **Test locally**: `npm run dev`
3. **Commit changes**:
   ```bash
   git add .
   git commit -m "Description of changes"
   git push
   ```
4. **Deploy**:
   ```bash
   npm run deploy
   ```

## 📝 Important Notes

- **Repository name must be**: `jalluriswetha.github.io` (exactly matching your GitHub username)
- **The site will be live at**: `https://jalluriswetha.github.io`
- **First deployment** may take 5-10 minutes to go live
- **Future updates** take 1-2 minutes after running `npm run deploy`

## 🎨 Customization

### Update Personal Information

- **Profile Photo**: Replace `public/images/profile.jpg`
- **Resume**: Replace `public/Swetha_Jalluri_Resume.pdf`
- **Contact Info**: Edit `src/components/Contact.jsx` and `src/components/Hero.jsx`
- **About Section**: Edit `src/components/About.jsx`
- **Projects**: Edit `src/components/Projects.jsx`
- **Experience**: Edit `src/components/Experience.jsx`
- **Education**: Edit `src/components/Education.jsx`
- **Skills**: Edit `src/components/Skills.jsx`

### Change Colors

Edit `tailwind.config.js` to customize the color scheme.

## 🐛 Troubleshooting

### Site not loading?
- Check repository name matches your username exactly
- Wait 5-10 minutes after first deployment
- Check GitHub Pages settings (Settings → Pages)

### Build errors?
- Run `npm install` to ensure all dependencies are installed
- Check Node.js version (should be 16+)

### Changes not showing?
- Clear browser cache (Ctrl+Shift+R)
- Wait 1-2 minutes after deploying
- Check if `npm run deploy` completed successfully

## 📧 Contact

For questions or issues, please contact:
- Email: jalluri.s@northeastern.edu
- LinkedIn: [linkedin.com/in/swethajalluri](https://www.linkedin.com/in/swethajalluri)
- GitHub: [github.com/Swetha-Jalluri](https://github.com/Swetha-Jalluri)

## 📄 License

This project is private and personal portfolio.

---

**Built with ❤️ by Swetha Jalluri**
