# Portfolio Setup Guide

## 📸 Where to Place Your Assets

### 1. Professional Photo
**Location:** `public/images/profile.jpg`

**Instructions:**
- Place your professional photo file (`WhatsApp_Image_2025-12-11_at_9_48_09_AM.jpeg`) in the `public/images/` directory
- Rename it to `profile.jpg` (or update the image paths in `Hero.jsx` and `About.jsx` if you prefer to keep the original name)
- Recommended size: 800x800px or larger (square aspect ratio works best)
- Format: JPG or PNG

### 2. Resume PDF
**Location:** `public/resume.pdf`

**Instructions:**
- Place your resume PDF file in the `public/` directory
- Name it exactly `resume.pdf` (or update the link in `Hero.jsx` and `Contact.jsx`)
- Ensure the PDF is optimized and not too large (< 2MB recommended)

### 3. Project Images (Optional)
**Location:** `public/images/projects/`

**Project Images:**
- `lab-lens.png` - For Lab Lens project
- `black-swan.png` - For Black Swan project
- `elk-stack.png` - For ELK Stack project
- `financial-analyzer.png` - For Financial Analyzer project

**Instructions:**
- These are optional - if not provided, the project cards will show gradient backgrounds
- Recommended size: 1200x600px (2:1 aspect ratio)
- Format: PNG or JPG
- If you don't have project images, the cards will still work with gradient backgrounds

### 4. Favicon (Optional)
**Location:** `public/favicon.ico`

**Instructions:**
- Add a custom favicon if desired
- Default: Browser will use a generic icon

## 🔑 Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Get your Google Gemini API key:
   - Visit: https://makersuite.google.com/app/apikey
   - Create a new API key
   - Add it to `.env`:
     ```
     VITE_GEMINI_API_KEY=your_api_key_here
     ```

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your assets:**
   - Place `profile.jpg` in `public/images/`
   - Place `resume.pdf` in `public/`

3. **Set up environment variables:**
   - Copy `.env.example` to `.env`
   - Add your Gemini API key

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## 📝 Contact Information

The following contact information is already configured in the components:
- **Email:** jalluriswetha@gmail.com
- **Phone:** +1-351-244-5141
- **Location:** Boston, MA
- **LinkedIn:** https://www.linkedin.com/in/swethajalluri/
- **GitHub:** https://github.com/Swetha-Jalluri

If you need to update any of these, edit:
- `src/components/Hero.jsx` - Social links
- `src/components/Contact.jsx` - Contact information

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize color schemes.

### Content
- **About Section:** Edit `src/components/About.jsx`
- **Projects:** Edit `src/components/Projects.jsx`
- **Experience:** Edit `src/components/Experience.jsx`
- **Skills:** Edit `src/components/Skills.jsx`

## 🐛 Troubleshooting

### Image not showing?
- Check file path and name (case-sensitive)
- Ensure file is in `public/images/` directory
- Check browser console for errors

### Chatbot not working?
- Verify `VITE_GEMINI_API_KEY` is set in `.env`
- Check browser console for API errors
- Ensure API key has proper permissions

### Resume not downloading?
- Verify `resume.pdf` exists in `public/` directory
- Check file name matches exactly (case-sensitive)
- Ensure file is not corrupted

## 📦 Deployment

### Vercel
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variable: `VITE_GEMINI_API_KEY`
4. Deploy

### Netlify
1. Push code to GitHub
2. Import project in Netlify
3. Add environment variable: `VITE_GEMINI_API_KEY`
4. Deploy

## ✅ Checklist

Before deploying:
- [ ] Profile photo added (`public/images/profile.jpg`)
- [ ] Resume PDF added (`public/resume.pdf`)
- [ ] Environment variables configured (`.env`)
- [ ] All links tested and working
- [ ] Contact information verified
- [ ] Project GitHub links updated
- [ ] Mobile responsiveness tested
- [ ] Dark/Light mode toggle working
- [ ] Chatbot responding correctly

