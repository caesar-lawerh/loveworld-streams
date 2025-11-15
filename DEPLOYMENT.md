# Deployment Guide for LoveWorld Streams

This guide will help you deploy your LoveWorld Streams application so it can be used by people worldwide.

## Quick Deploy Options

### Option 1: Deploy to Vercel (Recommended - Easiest)

Vercel is the company behind Next.js and offers the easiest deployment experience:

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Next.js settings
   - Click "Deploy"
   - Your app will be live in ~2 minutes!

3. **Set Environment Variables** (if using Supabase):
   - In Vercel dashboard, go to your project → Settings → Environment Variables
   - Add:
     - `NEXT_PUBLIC_SUPABASE_URL` = your Supabase project URL
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your Supabase anon key

**Your app will be live at**: `https://your-project-name.vercel.app`

---

### Option 2: Deploy to Netlify

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Sign up/login with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `.next`
   - Click "Deploy site"

3. **Set Environment Variables**:
   - Site settings → Environment variables
   - Add Supabase credentials if needed

---

### Option 3: Deploy to Railway

1. **Push to GitHub**

2. **Deploy to Railway**:
   - Go to [railway.app](https://railway.app)
   - Sign up/login with GitHub
   - Click "New Project" → "Deploy from GitHub repo"
   - Select your repository
   - Railway auto-detects Next.js
   - Add environment variables if needed
   - Your app deploys automatically

---

### Option 4: Deploy to Your Own Server

#### Prerequisites:
- Node.js 18+ installed
- A server with a domain name (or IP address)
- PM2 or similar process manager (optional but recommended)

#### Steps:

1. **Build the application**:
   ```bash
   npm install
   npm run build
   ```

2. **Start the production server**:
   ```bash
   npm start
   ```
   Or with PM2:
   ```bash
   npm install -g pm2
   pm2 start npm --name "loveworld-streams" -- start
   pm2 save
   pm2 startup
   ```

3. **Set up a reverse proxy** (Nginx example):
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

4. **Set up SSL** (Let's Encrypt):
   ```bash
   sudo apt-get install certbot python3-certbot-nginx
   sudo certbot --nginx -d your-domain.com
   ```

---

## Environment Variables Setup

### For Development (Local)

Create a `.env.local` file in the root directory:

```env
# Supabase Configuration (Optional - app works with mock data without these)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Example:
# NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
# NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### For Production

Set these in your hosting platform's environment variables section:
- Vercel: Project Settings → Environment Variables
- Netlify: Site Settings → Environment Variables
- Railway: Project → Variables

---

## Setting Up Supabase (Optional but Recommended)

The app currently works with mock data, but for a production app, you'll want real authentication and data storage:

1. **Create a Supabase account**:
   - Go to [supabase.com](https://supabase.com)
   - Sign up for free
   - Create a new project

2. **Get your credentials**:
   - Project Settings → API
   - Copy your Project URL and anon/public key

3. **Set up your database schema**:
   - Go to SQL Editor in Supabase
   - Create tables for users, films, watchlists, etc.
   - (You can use the mock data structure as a reference)

4. **Enable Authentication**:
   - Go to Authentication → Providers
   - Enable Email provider
   - Configure as needed

---

## Post-Deployment Checklist

- [ ] Test all pages load correctly
- [ ] Test authentication (login/signup)
- [ ] Test video playback
- [ ] Test search functionality
- [ ] Test watchlist feature
- [ ] Test on mobile devices
- [ ] Set up custom domain (optional)
- [ ] Configure SSL/HTTPS
- [ ] Set up analytics (optional)
- [ ] Set up error monitoring (optional)

---

## Making Your App Public

### With Custom Domain:

1. **Get a domain name** (from Namecheap, GoDaddy, etc.)
2. **Point DNS to your hosting**:
   - Vercel: Add domain in project settings → Domains
   - Netlify: Site settings → Domain management
   - Railway: Project → Settings → Domains
3. **SSL is automatically configured** by most platforms

### Share Your App:

Once deployed, share your URL:
- Vercel: `https://your-project.vercel.app`
- Netlify: `https://your-project.netlify.app`
- Railway: `https://your-project.up.railway.app`

---

## Troubleshooting

### Build Errors:
- Make sure all dependencies are in `package.json`
- Check Node.js version (needs 18+)
- Review build logs in your hosting platform

### Environment Variables Not Working:
- Make sure variables start with `NEXT_PUBLIC_` for client-side access
- Restart your deployment after adding variables
- Check variable names match exactly

### Video Playback Issues:
- Ensure video URLs are publicly accessible
- Check CORS settings if hosting videos externally
- Verify video format compatibility

---

## Need Help?

- Next.js Docs: https://nextjs.org/docs
- Vercel Docs: https://vercel.com/docs
- Supabase Docs: https://supabase.com/docs

---

## Current Status

✅ **Ready to Deploy**: The app works with mock data and can be deployed immediately
⚠️ **Optional Enhancement**: Set up Supabase for real authentication and data storage
🚀 **Deploy Now**: Choose any option above and get your app live in minutes!

