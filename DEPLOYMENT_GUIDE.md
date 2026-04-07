# Deployment Guide - Netlify

## Prerequisites

- GitHub account with your portfolio repo pushed
- Netlify account (free tier available)
- Node.js 18+ installed locally

## Quick Start (Recommended)

### 1. **Push to GitHub**
```bash
cd /Users/shaik/portfolio-website
git init
git add .
git commit -m "Initial portfolio commit"
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git
git push -u origin main
```

### 2. **Connect to Netlify**

**Option A: Via Netlify UI (Easiest)**
1. Go to [netlify.com](https://netlify.com) and log in
2. Click "Add new site" → "Import an existing project"
3. Connect your GitHub account
4. Select the `portfolio-website` repository
5. Netlify auto-detects Next.js settings
6. Click "Deploy site"

**Option B: Via Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify init
```

## Build Configuration

Netlify should auto-detect these settings, but verify in **Site settings → Build & deploy**:

```
Build command:     npm run build
Publish directory: .next
```

## Environment Variables

None required for this project (it's purely frontend).

## Custom Domain Setup

1. In Netlify: **Domain settings → Add custom domain**
2. Follow DNS instructions for your domain registrar
3. Usually takes 5-30 minutes to propagate

**Example:**
- Domain: `shaikmusharraf.com`
- Netlify will provide CNAME records to add to your DNS

## Post-Deployment

### 1. **Test Live Site**
- [ ] Hero section loads with correct styling
- [ ] Navigation works (all links functional)
- [ ] Dashboard embeds display (may take a moment)
- [ ] Smooth scroll works
- [ ] Custom cursor appears on desktop
- [ ] Mobile responsive (test on phone)

### 2. **SEO & Meta Tags**
Already configured in `app/layout.tsx`:
- Meta description
- OpenGraph tags (social sharing)
- Twitter card
- Keywords

### 3. **Performance**
Netlify auto-optimizes:
- CSS minification
- JavaScript bundling
- Image optimization
- Caching headers

**Check performance:** https://pagespeed.web.dev/ (enter your Netlify URL)

## Continuous Deployment

Once connected:
- Any `git push` to `main` triggers auto-rebuild
- Deployments appear in Netlify dashboard
- Preview deployments available for pull requests

## Troubleshooting

### Build Fails
```bash
# Clear cache locally
rm -rf .next
npm run build

# Check for TypeScript errors
npm run lint
```

### Images Not Showing
- Ensure `/public/images/headshot.jpg` exists
- Check Next.js Image config in `next.config.js`
- Rebuild and redeploy

### Dashboard Embeds Blank
- Verify iframe URLs are accessible
- Check browser console for CORS errors
- May need to adjust iframe heights in `DashboardEmbed.tsx`

## Domain: shaikmusharraf.com

If using this domain:
1. Register at Namecheap, GoDaddy, or similar
2. Update DNS nameservers to Netlify's
3. Netlify auto-provisions SSL (free HTTPS)

---

## Final Checklist

- [ ] GitHub repo created and pushed
- [ ] Netlify site deployed
- [ ] Custom domain configured
- [ ] SSL certificate active (green 🔒)
- [ ] All pages accessible
- [ ] Mobile responsive verified
- [ ] Images loaded correctly
- [ ] Dashboards embedded and functional
- [ ] Navigation works
- [ ] Performance acceptable (Google PageSpeed > 80)

**Estimated time:** 15-20 minutes

---

**Support:** Contact Netlify support at support.netlify.com if issues arise.
