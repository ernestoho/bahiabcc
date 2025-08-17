# Cloudflare Pages Deployment Guide

## 🚀 Quick Deployment

Your Bahía Beach Club app is now ready for Cloudflare Pages! Here's how to deploy:

### Option 1: GitHub Integration (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Ready for Cloudflare deployment"
   git push origin main
   ```

2. **Connect to Cloudflare Pages**
   - Go to [Cloudflare Dashboard](https://dash.cloudflare.com/)
   - Navigate to Pages → Create a project
   - Connect your GitHub repository
   - Select your repository

3. **Configure Build Settings**
   - Build command: `npm run build:cloudflare`
   - Build output directory: `dist/public`
   - Functions directory: `functions`
   - Node.js version: `18` or `20`

### Option 2: Direct Upload

1. **Build locally**
   ```bash
   npm run build:cloudflare
   ```

2. **Deploy with Wrangler**
   ```bash
   npx wrangler pages deploy dist/public --project-name bahia-beach-club
   ```

## 🔧 Configuration Files Created

- `wrangler.toml` - Cloudflare Worker configuration
- `functions/api/[...path].ts` - Serverless API function
- `_headers` - Security and CORS headers
- `_redirects` - SPA routing configuration
- `scripts/build-cloudflare.js` - Custom build script

## 🌐 What's Included

### Static Frontend
- ✅ Optimized React build with Vite
- ✅ Beach-themed responsive design
- ✅ PWA-ready configuration
- ✅ SEO-optimized meta tags

### Serverless API
- ✅ Menu endpoints (`/api/menu`, `/api/menu/category`)
- ✅ Events listing (`/api/events`)
- ✅ Reservation booking (`/api/reservations`)
- ✅ Event RSVP (`/api/events/{id}/rsvp`)
- ✅ CORS configuration for all origins

### Performance Features
- ✅ Cloudflare CDN for global distribution
- ✅ Automatic HTTPS/SSL certificates
- ✅ Edge caching for optimal speed
- ✅ Gzip compression enabled

## 🔒 Security Headers

Configured security headers include:
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Content-Security-Policy for XSS protection

## 📱 Mobile & PWA

The app is mobile-first and includes:
- Responsive design for all screen sizes
- Touch-friendly navigation
- Optimized images with lazy loading
- Fast loading times on mobile networks

## 🗄️ Data Storage

Currently using in-memory storage with sample data. For production, consider:
- Cloudflare D1 (SQLite) for simple data
- Cloudflare KV for key-value storage
- External database (Neon, PlanetScale) for complex data

## 🎯 Next Steps

1. **Deploy** using one of the methods above
2. **Custom Domain** - Add your domain in Cloudflare Pages settings
3. **Analytics** - Enable Cloudflare Web Analytics
4. **Monitoring** - Set up alerts for function errors
5. **Database** - Connect a production database for persistent data

Your beach club app will be live at: `https://your-project.pages.dev`

## 🆘 Troubleshooting

**Build fails?**
- Check Node.js version (18+ required)
- Ensure all dependencies are installed: `npm install`

**Functions not working?**
- Verify functions directory is correct
- Check function logs in Cloudflare dashboard

**CORS errors?**
- Headers are configured in `_headers` file
- API function includes CORS headers

Need help? Check the Cloudflare Pages documentation or contact support.