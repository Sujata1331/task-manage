# Deployment Guide

## Deploying to Vercel

### Step 1: Push to GitHub

1. Initialize git repository (if not already done):
```bash
git init
git add .
git commit -m "Initial commit: Task Management App"
```

2. Create a new repository on GitHub and push:
```bash
git remote add origin <your-github-repo-url>
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign in with your GitHub account
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will automatically detect Next.js and configure the project
6. Click "Deploy"

### Step 3: Access Your Live App

Once deployed, Vercel will provide you with a live URL (e.g., `https://your-app.vercel.app`)

## Alternative: Deploy to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Sign in with your GitHub account
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `.next`
6. Click "Deploy site"

## Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Features Implemented

✅ User Login (Frontend Only - localStorage)
✅ Dashboard with Statistics
✅ Full CRUD Operations (Create, Read, Update, Delete)
✅ Task Filters (Status, Priority, Category)
✅ Search Functionality
✅ Responsive Design
✅ Multi-User Support
✅ Dark/Light Mode Toggle
✅ Drag-and-Drop Task Reordering
✅ Smooth Animations and Transitions

