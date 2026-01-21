# Daniel Project

A React-based web application exploring Singapore's historical and political landscape, with a focus on Lee Kuan Yew's era and related economic topics.

## What This Project Does

This project presents an interactive research website covering various aspects of Singapore's history and development, including:

- **Q&A Section**: Interactive question and answer interface
- **Log Section**: Historical timeline and event logging
- **Paper Section**: Academic papers and research documents
- **Copper Tales**: Content related to copper industry and economic history
- **Lee Kuan Yew Home**: Dedicated section about Lee Kuan Yew's leadership
- **Crisis and Control**: Analysis of historical crises and government responses
- **Reform Measures**: Documentation of policy reforms
- **Outcomes and Limitations**: Research findings and study limitations
- **Singapore Paradox**: Exploration of Singapore's unique development paradox

The application uses hash-based routing to navigate between different sections, providing a seamless single-page application experience.

## Technology Stack

### Core Technologies
- **React 19.2.0**: Modern React library for building user interfaces
- **React DOM 19.2.0**: React rendering library for web applications
- **React Router DOM 7.12.0**: Client-side routing (implemented via hash routing)

### Build Tools & Development
- **Vite 7.2.4**: Next-generation frontend build tool for fast development and optimized production builds
- **@vitejs/plugin-react 5.1.1**: Vite plugin for React support with Fast Refresh

### Code Quality
- **ESLint 9.39.1**: JavaScript linter for code quality
- **eslint-plugin-react-hooks**: ESLint rules for React Hooks
- **eslint-plugin-react-refresh**: ESLint plugin for React Fast Refresh

### Development Features
- Hot Module Replacement (HMR) for instant development feedback
- Fast Refresh for React components
- Optimized production builds with code splitting

## Code Introduction and Project Architecture

### Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Main navigation header
│   ├── QA.jsx          # Q&A section component
│   ├── Log.jsx         # Log/timeline component
│   ├── Paper.jsx       # Paper section component
│   ├── Copper.jsx      # Copper tales component
│   ├── CopperHome.jsx  # Copper home page
│   ├── LeeKuanHome.jsx # Lee Kuan Yew section
│   ├── CrisisAndControl.jsx      # Crisis analysis component
│   ├── ReformMeasures.jsx        # Reform measures component
│   ├── OutcomesAndLimitations.jsx # Research outcomes component
│   ├── SingaporeParadox.jsx      # Singapore paradox component
│   └── Sidebar components       # Navigation sidebars
├── assets/             # Static assets (images, videos)
│   ├── QA/            # Q&A related images
│   ├── log/           # Log section assets
│   ├── copper/        # Copper section assets
│   └── ...            # Other section assets
├── App.jsx            # Main application component with routing logic
├── main.jsx           # Application entry point
└── index.css          # Global styles
```

### Architecture Overview

**Main Application Flow:**
1. **Entry Point** (`main.jsx`): Initializes React application and renders the root `App` component
2. **App Component** (`App.jsx`): 
   - Manages application state and routing logic
   - Implements hash-based routing system
   - Conditionally renders header based on current page
   - Handles page navigation through URL hash changes

**Routing System:**
- Uses browser hash routing (`#/pageName`) for navigation
- Maps URL hashes to component states
- Supports multiple page routes: `qa`, `log`, `paper`, `copper`, `copperHome`, `leeKuanHome`, `crisisAndControl`, `reformMeasures`, `outcomesAndLimitations`, `singaporeParadox`
- Default route is `qa` (Q&A section)

**Component Architecture:**
- Each major section is a separate React component
- Components are self-contained with their own CSS files
- Header component is conditionally rendered (hidden on certain pages)
- Sidebar components provide navigation within specific sections

**Styling:**
- Component-scoped CSS files for each component
- Global styles in `index.css`
- Responsive design considerations

### Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

### Key Features

- **Single Page Application (SPA)**: All navigation happens client-side without page reloads
- **Hash-based Routing**: Simple routing implementation using URL hash fragments
- **Component-based Architecture**: Modular React components for maintainability
- **Asset Management**: Organized asset structure with WebP images and video content
- **Fast Development**: Vite provides instant HMR and fast build times

## Deployment Guide

### Prerequisites

Before deploying, ensure you have:
- Node.js (v18 or higher) installed
- npm or yarn package manager
- Git repository set up (if deploying via CI/CD)

### Step 1: Install Dependencies

```bash
# Install all project dependencies
npm install
```

### Step 2: Build for Production

```bash
# Create optimized production build
npm run build
```

This command will:
- Compile and optimize all React components
- Bundle and minify JavaScript and CSS
- Process and optimize images and assets
- Generate production-ready files in the `dist/` directory

### Step 3: Test Production Build Locally

```bash
# Preview the production build locally
npm run preview
```

This starts a local server (usually on `http://localhost:4173`) to test the production build before deploying.

### Step 4: Deploy to Production

Choose one of the following deployment methods:

#### Option A: Deploy to Vercel (Recommended)

1. **Install Vercel CLI** (if not already installed):
```bash
npm i -g vercel
```

2. **Login to Vercel**:
```bash
vercel login
```

3. **Deploy**:
```bash
# Deploy to production
vercel --prod

# Or deploy to preview
vercel
```

4. **Automatic Deployment** (via Git):
   - Connect your GitHub/GitLab/Bitbucket repository to Vercel
   - Vercel will automatically deploy on every push to main branch
   - Configure build settings:
     - Build Command: `npm run build`
     - Output Directory: `dist`
     - Install Command: `npm install`

#### Option B: Deploy to Netlify

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Login to Netlify**:
```bash
netlify login
```

3. **Deploy**:
```bash
# Build and deploy
npm run build
netlify deploy --prod --dir=dist

# Or deploy to preview
netlify deploy --dir=dist
```

4. **Automatic Deployment** (via Git):
   - Connect your repository to Netlify
   - Configure build settings in Netlify dashboard:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Netlify will auto-deploy on every push

#### Option C: Deploy to GitHub Pages

1. **Install gh-pages package**:
```bash
npm install --save-dev gh-pages
```

2. **Add deploy script to `package.json`**:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. **Configure Vite for GitHub Pages** (`vite.config.js`):
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // Replace with your repository name
  server: {
    host: '0.0.0.0',
    port: 5173,
  },
})
```

4. **Deploy**:
```bash
npm run deploy
```

#### Option D: Deploy to Traditional Web Server (Nginx/Apache)

1. **Build the project**:
```bash
npm run build
```

2. **Upload files**:
   - Upload the entire contents of the `dist/` directory to your web server
   - Use FTP, SCP, or your hosting provider's file manager

3. **Configure Nginx** (example):
```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/daniel-project/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|webp|mp4)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

4. **Configure Apache** (`.htaccess` in `dist/` directory):
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule . /index.html [L]
</IfModule>
```

### Step 5: Post-Deployment Verification

After deployment, verify:

1. **Check all routes work correctly**:
   - Visit the main page
   - Test hash-based navigation (e.g., `#/log`, `#/paper`)
   - Verify all images and assets load properly

2. **Test responsive design**:
   - Check on mobile, tablet, and desktop views
   - Verify all interactive elements work

3. **Performance check**:
   - Use browser DevTools to check load times
   - Verify assets are properly cached
   - Check console for any errors

### Environment-Specific Configuration

If you need environment-specific configurations:

1. **Create environment files**:
   - `.env.development` - Development environment variables
   - `.env.production` - Production environment variables

2. **Access in code**:
```javascript
const apiUrl = import.meta.env.VITE_API_URL || 'default-url'
```

3. **Build with environment**:
```bash
# Development build
npm run dev

# Production build (uses .env.production)
npm run build
```

### Troubleshooting

**Issue: Routes return 404 after deployment**
- Solution: Configure your server to redirect all routes to `index.html` (see Nginx/Apache config above)

**Issue: Assets not loading**
- Solution: Check `base` path in `vite.config.js` matches your deployment path

**Issue: Build fails**
- Solution: Run `npm install` to ensure all dependencies are installed
- Check Node.js version compatibility
- Clear `node_modules` and reinstall: `rm -rf node_modules package-lock.json && npm install`

**Issue: Hash routing not working**
- Solution: Ensure your server configuration allows hash-based routing (SPA configuration)
