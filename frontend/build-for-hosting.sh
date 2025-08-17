#!/bin/bash

# Step Up Skills Website - Build Script for Hosting
# This script prepares your website for easy hosting

echo "🚀 Building Step Up Skills Website for Hosting..."

# Navigate to frontend directory
cd /app/frontend

# Install dependencies (if needed)
echo "📦 Installing dependencies..."
npm install

# Build production version
echo "🔨 Building production version..."
npm run build

# Create hosting package
echo "📁 Creating hosting package..."
mkdir -p /app/hosting-package
cp -r build/* /app/hosting-package/

# Create simple deployment files
cat > /app/hosting-package/.htaccess << 'EOF'
# Enable GZIP compression
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/plain
    AddOutputFilterByType DEFLATE text/html
    AddOutputFilterByType DEFLATE text/xml
    AddOutputFilterByType DEFLATE text/css
    AddOutputFilterByType DEFLATE application/xml
    AddOutputFilterByType DEFLATE application/xhtml+xml
    AddOutputFilterByType DEFLATE application/rss+xml
    AddOutputFilterByType DEFLATE application/javascript
    AddOutputFilterByType DEFLATE application/x-javascript
</IfModule>

# Handle React Router
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteRule ^ index.html [QSA,L]
EOF

# Create instructions
cat > /app/hosting-package/README.txt << 'EOF'
STEP UP SKILLS WEBSITE - HOSTING INSTRUCTIONS
============================================

1. Upload all files in this folder to your web server
2. Make sure index.html is in the root directory
3. Your website will be live immediately!

For more hosting options, see the HOSTING_GUIDE.md file.

The website includes:
- Bilingual support (French/English)
- Mobile responsive design
- Professional company branding
- Contact forms and gallery
- SEO optimized

Contact: services@suskillscompany.com
EOF

echo "✅ Build complete!"
echo "📁 Files ready for hosting in: /app/hosting-package/"
echo "📖 See HOSTING_GUIDE.md for deployment instructions"
echo ""
echo "🌟 Your professional website is ready to go live!"