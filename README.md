# Newton International School - Mohammedia

A modern, responsive website for Newton International School built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 Modern, accessible design with Newton green branding
- 📱 Mobile-first responsive layout
- ⚡ Fast performance with Next.js 14
- 🔍 SEO optimized with meta tags and schema markup
- 🎯 TypeScript for type safety
- 🎨 Tailwind CSS for styling
- 📊 Analytics ready
- 🔒 Security best practices

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd newton-international-school
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/                    # Next.js 14 app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/            # React components
│   ├── Header.tsx         # Navigation header
│   ├── Footer.tsx         # Site footer
│   ├── Hero.tsx           # Homepage hero section
│   └── ...                # Other components
├── public/                # Static assets
│   ├── kilo.png          # School logo
│   └── ...               # Other images
├── styles/               # Additional styles
├── types/                # TypeScript type definitions
└── lib/                  # Utility functions
```

## Design System

### Colors
- Primary Green: `#0B542B` (Newton green)
- Secondary Gold: `#D9B44A`
- Background: `#F5F5F5`
- Text: `#111827`

### Typography
- Headings: Playfair Display (serif)
- Body: Inter (sans-serif)

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Deployment

The site is ready for deployment on Vercel, Netlify, or any other platform that supports Next.js.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

© 2024 Newton International School. All rights reserved.
