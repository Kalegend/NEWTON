#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Newton International School Website...\n');

// Check if Node.js version is compatible
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);

if (majorVersion < 18) {
  console.error('❌ Node.js 18 or higher is required. Current version:', nodeVersion);
  process.exit(1);
}

console.log('✅ Node.js version check passed');

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Create necessary directories
console.log('\n📁 Creating necessary directories...');
const directories = [
  'public/images',
  'public/images/about',
  'public/images/news',
  'public/images/events',
  'public/images/gallery',
  'public/images/testimonials',
  'public/images/leadership',
  'public/images/accreditations',
  'public/images/timeline',
  'components/about',
  'components/academics',
  'components/admissions',
  'components/contact',
  'components/events',
  'components/gallery',
  'components/news',
  'components/portals',
  'lib',
  'types',
  'styles'
];

directories.forEach(dir => {
  const dirPath = path.join(process.cwd(), dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Create placeholder images info
console.log('\n🖼️  Creating placeholder image information...');
const imageInfo = `# Image Placeholders

This directory contains placeholder references for images. Replace these with actual images:

## Required Images

### Homepage
- /hero-bg.jpg - Campus hero background
- /og-image.jpg - Open Graph social sharing image

### About Page
- /about/hero-bg.jpg - About page hero background
- /about/timeline/1998.jpg - Foundation year
- /about/timeline/2005.jpg - First graduation
- /about/timeline/2010.jpg - Campus expansion
- /about/timeline/2015.jpg - International recognition
- /about/timeline/2020.jpg - Digital transformation
- /about/timeline/2024.jpg - 25th anniversary

### Leadership
- /about/leadership/sarah-alami.jpg - Principal
- /about/leadership/ahmed-benali.jpg - Vice Principal
- /about/leadership/fatima-zahra.jpg - Head of Primary
- /about/leadership/mohammed-hassan.jpg - Head of Secondary
- /about/leadership/aicha-mansouri.jpg - Head of Student Affairs
- /about/leadership/youssef-alami.jpg - Head of Technology

### Accreditations
- /about/accreditations/ib-logo.png - International Baccalaureate
- /about/accreditations/cambridge-logo.png - Cambridge International
- /about/accreditations/cis-logo.png - Council of International Schools
- /about/accreditations/neasc-logo.png - NEASC
- /about/accreditations/morocco-education-logo.png - Ministry of Education
- /about/accreditations/apple-logo.png - Apple Distinguished School

### News & Events
- /news/science-competition.jpg - Science competition
- /news/sports-complex.jpg - Sports complex
- /news/parent-teacher.jpg - Parent-teacher conference

### Testimonials
- /testimonials/sarah-alami.jpg - Parent testimonial
- /testimonials/ahmed-benali.jpg - Parent testimonial
- /testimonials/fatima-zahra.jpg - Alumni testimonial
- /testimonials/mohammed-hassan.jpg - Parent testimonial

## Image Specifications

- Hero images: 1920x1080px minimum
- Profile images: 400x400px square
- Logo images: 200x200px square
- News thumbnails: 400x300px
- Gallery images: 1200x800px minimum

## Optimization

All images should be optimized for web:
- Use WebP format when possible
- Compress JPEG images
- Provide multiple sizes for responsive design
`;

fs.writeFileSync(path.join(process.cwd(), 'public/images/README.md'), imageInfo);
console.log('✅ Created image placeholder information');

// Create environment template
console.log('\n🔧 Creating environment template...');
const envTemplate = `# Environment Variables

# Database
DATABASE_URL="postgresql://username:password@localhost:5432/newton_school"

# Authentication
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Email Service
SMTP_HOST="smtp.gmail.com"
SMTP_PORT="587"
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"

# File Upload
UPLOAD_DIR="./uploads"
MAX_FILE_SIZE="10485760" # 10MB

# Analytics
GOOGLE_ANALYTICS_ID="GA_MEASUREMENT_ID"

# Social Media
FACEBOOK_URL="https://facebook.com/newton-school"
INSTAGRAM_URL="https://instagram.com/newton-school"
LINKEDIN_URL="https://linkedin.com/company/newton-school"
YOUTUBE_URL="https://youtube.com/newton-school"

# School Information
SCHOOL_NAME="Newton International School"
SCHOOL_ADDRESS="Mohammedia, Morocco"
SCHOOL_PHONE="+212 5XX-XXXXXX"
SCHOOL_EMAIL="info@newton-school.ma"
SCHOOL_WEBSITE="https://newton-school.ma"
`;

fs.writeFileSync(path.join(process.cwd(), '.env.example'), envTemplate);
console.log('✅ Created environment template');

// Create development script
console.log('\n⚙️  Creating development scripts...');
const devScript = `#!/bin/bash

echo "🚀 Starting Newton International School development server..."
echo "📱 Open http://localhost:3000 in your browser"
echo "🛠️  Press Ctrl+C to stop the server"
echo ""

npm run dev
`;

fs.writeFileSync(path.join(process.cwd(), 'dev.sh'), devScript);
fs.chmodSync(path.join(process.cwd(), 'dev.sh'), '755');
console.log('✅ Created development script');

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Copy .env.example to .env and configure your environment variables');
console.log('2. Add your images to the public/images directory');
console.log('3. Run "npm run dev" to start the development server');
console.log('4. Open http://localhost:3000 in your browser');
console.log('\n📚 Documentation:');
console.log('- README.md - Project overview and setup instructions');
console.log('- public/images/README.md - Image requirements and specifications');
console.log('\n🔗 Useful commands:');
console.log('- npm run dev - Start development server');
console.log('- npm run build - Build for production');
console.log('- npm run lint - Run ESLint');
console.log('- npm run type-check - Run TypeScript type checking');
console.log('\n✨ Happy coding!');
