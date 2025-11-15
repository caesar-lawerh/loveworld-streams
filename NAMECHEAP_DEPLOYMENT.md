# Deploying to Namecheap - Complete Guide

## Important: Namecheap Hosting Types

Namecheap offers different hosting types. Your Next.js app needs **Node.js support**, so check which type you have:

### Option 1: Namecheap Shared Hosting (Most Common)
❌ **Does NOT support Node.js apps directly**
- You'll need to use a different approach (see below)

### Option 2: Namecheap VPS/Dedicated Server
✅ **Supports Node.js** - You can run Next.js directly

### Option 3: Namecheap Stellar Business/Stellar Plus
✅ **May support Node.js** - Check your hosting panel

---

## Method 1: Static Export (Works on Any Namecheap Hosting)

If you have shared hosting without Node.js, export your app as static files:

### Step 1: Configure Next.js for Static Export

Update `next.config.mjs`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
    domains: ['image.tmdb.org', 'via.placeholder.com'],
  },
};

export default nextConfig;
```

### Step 2: Build Static Files

```bash
npm run build
```

This creates an `out` folder with all static files.

### Step 3: Upload to Namecheap

**Files to upload:**
- Upload the entire `out` folder contents to your `public_html` directory via FTP/cPanel File Manager

**Upload these files/folders:**
```
out/
├── _next/          ← Upload this folder
├── *.html          ← Upload all HTML files
└── *.js            ← Upload all JS files
```

**Via cPanel File Manager:**
1. Log into Namecheap cPanel
2. Go to File Manager
3. Navigate to `public_html` folder
4. Upload all contents from the `out` folder
5. Make sure `.htaccess` is uploaded (if you create one)

### Step 4: Create .htaccess File

Create a `.htaccess` file in `public_html`:

```apache
# Enable rewrite engine
RewriteEngine On

# Handle Next.js routing
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ /index.html [L]

# Cache static assets
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
</IfModule>
```

---

## Method 2: Node.js Hosting (VPS/Dedicated)

If you have Node.js support:

### Step 1: Upload Project Files

**Upload these files/folders via FTP/SSH:**

```
loveworld-streams/
├── .next/              ← Upload this (build output)
├── public/             ← Upload this (your thumbnails)
├── node_modules/       ← DON'T upload (install on server)
├── app/                ← Upload this
├── components/         ← Upload this
├── contexts/           ← Upload this
├── data/               ← Upload this
├── lib/                ← Upload this
├── types/              ← Upload this
├── middleware.ts       ← Upload this
├── next.config.mjs     ← Upload this
├── package.json        ← Upload this
├── package-lock.json    ← Upload this
├── tsconfig.json       ← Upload this
├── tailwind.config.ts  ← Upload this
├── postcss.config.mjs  ← Upload this
└── .env.local          ← Upload this (if you have one)
```

**DO NOT upload:**
- `node_modules/` (install on server)
- `.git/` folder
- `.next/cache/` folder

### Step 2: Connect via SSH

```bash
ssh username@your-server-ip
cd /path/to/your/app
```

### Step 3: Install Dependencies

```bash
npm install --production
```

### Step 4: Build the App

```bash
npm run build
```

### Step 5: Start the Server

**Option A: Using PM2 (Recommended)**

```bash
npm install -g pm2
pm2 start npm --name "loveworld-streams" -- start
pm2 save
pm2 startup
```

**Option B: Using nohup**

```bash
nohup npm start > app.log 2>&1 &
```

### Step 6: Configure Port

Make sure your app runs on the port Namecheap assigns (usually 3000 or a custom port).

Update `package.json` if needed:
```json
"start": "next start -p 3000"
```

---

## Method 3: Using Namecheap cPanel (If Node.js Available)

1. Log into cPanel
2. Find "Node.js" or "Node.js Selector" in the software section
3. Create a new Node.js application
4. Set:
   - Node.js version: 18+ or 20+
   - Application root: `public_html/loveworld-streams`
   - Application URL: Your domain or subdomain
   - Application startup file: `server.js` (create this - see below)

### Create server.js in root:

```javascript
const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = process.env.PORT || 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  }).listen(port, (err) => {
    if (err) throw err;
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
```

---

## Quick Checklist

### For Static Export:
- [ ] Update `next.config.mjs` with `output: 'export'`
- [ ] Run `npm run build`
- [ ] Upload `out` folder contents to `public_html`
- [ ] Create `.htaccess` file
- [ ] Test your domain

### For Node.js Hosting:
- [ ] Upload project files (except `node_modules`)
- [ ] SSH into server
- [ ] Run `npm install --production`
- [ ] Run `npm run build`
- [ ] Start with PM2 or nohup
- [ ] Configure port/firewall
- [ ] Test your domain

---

## Troubleshooting

### Static Export Issues:
- **404 errors**: Check `.htaccess` rewrite rules
- **Images not loading**: Set `images.unoptimized: true` in config
- **Routes not working**: Ensure all HTML files are uploaded

### Node.js Issues:
- **Port already in use**: Change port in `package.json`
- **Permission denied**: Check file permissions (`chmod 755`)
- **Module not found**: Run `npm install` on server
- **Build fails**: Check Node.js version (needs 18+)

---

## Recommended: Use Vercel Instead

For Next.js apps, **Vercel is much easier**:
1. Push to GitHub
2. Connect to Vercel
3. Auto-deploys
4. Free SSL
5. Global CDN

See `DEPLOYMENT.md` for Vercel instructions.

---

## Need Help?

- Namecheap Support: https://www.namecheap.com/support/
- Next.js Deployment: https://nextjs.org/docs/deployment
- Static Export Docs: https://nextjs.org/docs/app/building-your-application/deploying/static-exports

