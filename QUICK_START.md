# Quick Start Guide - Get Your App Live in 5 Minutes! 🚀

## Step 1: Push to GitHub (2 minutes)

```bash
# If you haven't initialized git yet
git init
git add .
git commit -m "Ready to deploy"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/loveworld-streams.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel (3 minutes)

1. Go to **[vercel.com](https://vercel.com)**
2. Click **"Sign Up"** (use GitHub to sign in)
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Click **"Deploy"** (Vercel auto-detects Next.js)
6. **Done!** Your app is live at `https://your-project.vercel.app`

## Step 3: Share Your App! 🎉

Copy your Vercel URL and share it with anyone:
- ✅ Works on all devices (mobile, tablet, desktop)
- ✅ HTTPS enabled automatically
- ✅ Fast global CDN
- ✅ Auto-deploys on every git push

## That's It!

Your LoveWorld Streams app is now:
- ✅ Live and accessible worldwide
- ✅ Using mock data (works immediately)
- ✅ Ready for users to browse content, watch videos, and use watchlists

## Optional: Add Real Authentication

If you want real user accounts (optional):
1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Copy your project URL and anon key
4. Add them as environment variables in Vercel:
   - Go to your project → Settings → Environment Variables
   - Add `NEXT_PUBLIC_SUPABASE_URL`
   - Add `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Redeploy

**But the app works perfectly fine without this!** Mock data is enabled by default.

---

## Need More Help?

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Detailed deployment options
- Custom domain setup
- Server deployment
- Troubleshooting

