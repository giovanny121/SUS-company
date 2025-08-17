# Step Up Skills Website - Hosting Guide

## 🚀 Easy Hosting Options

Your professional bilingual website is ready for deployment! Here are the easiest hosting options:

### Option 1: Netlify (Recommended - FREE)
1. **Build the project:**
   ```bash
   cd /app/frontend
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `/app/frontend/build` folder
   - Your site will be live instantly with a custom URL
   - Free SSL certificate included

### Option 2: Vercel (FREE)
1. **Build the project:**
   ```bash
   cd /app/frontend
   npm run build
   ```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import the `/app/frontend` folder
   - Automatic deployment and custom domain

### Option 3: GitHub Pages (FREE)
1. **Push to GitHub:**
   - Create a GitHub repository
   - Upload the `/app/frontend` folder
   - Enable GitHub Pages in settings

### Option 4: Traditional Web Hosting
1. **Build and upload:**
   ```bash
   cd /app/frontend
   npm run build
   ```
   - Upload the `build` folder contents to your web server
   - Works with any hosting provider (cPanel, FTP, etc.)

## 📱 Features Included

### ✅ Bilingual Support
- French (default) and English
- Easy language switching
- All content translated

### ✅ Responsive Design
- Mobile-first approach
- Works on all devices
- Professional appearance

### ✅ Company Branding
- Your exact colors (black, red, dark blue)
- Professional typography
- Modern design

### ✅ Complete Sections
- Hero with call-to-action
- About company with CEO photo placeholder
- 3 Service categories (Services & Tests, Formation, Vente)
- Gallery for 6 project photos
- Client testimonials (SNEL, Kibali Gold, etc.)
- Contact form and information
- Professional footer

## 🔧 Customization Instructions

### To Update Content:
1. **Company Info:** Edit `/app/frontend/src/data/translations.js`
2. **Images:** Replace files in `/app/frontend/src/data/mockData.js`
3. **Colors:** Modify `/app/frontend/src/index.css`

### To Add CEO Photo:
Replace the placeholder in `/app/frontend/src/data/mockData.js`:
```javascript
export const ceoImage = {
  src: "path/to/your/ceo/photo.jpg",
  alt: "Direction Step Up Skills",
  title: "Équipe Direction"
};
```

### To Add Gallery Photos:
Update `/app/frontend/src/data/mockData.js`:
```javascript
export const galleryImages = [
  {
    id: 1,
    src: "path/to/project1.jpg",
    alt: "Description of project",
    title: "Project Name"
  },
  // Add up to 6 images
];
```

## 🌟 Performance Optimized
- Fast loading times
- SEO-friendly structure
- Modern React build
- Compressed assets

## 📞 Contact Information Included
- Phone: +243 84 470 0551, +243 82 518 6688
- Email: services@suskillscompany.com
- Address: Block E03, Camps Laurent Désiré Kabila, Mont Ngafula, Kinshasa
- WhatsApp integration
- Social media links

## 🎨 Design Features
- Professional color scheme
- Smooth animations
- Glass morphism effects
- Modern typography
- Gradient accents
- Interactive elements

Your website is production-ready and can be hosted anywhere that supports static HTML files!