# Deployment Guide - Payal.com

## Environment Setup

### Production Environment Variables
Create `.env.production.local`:

```env
# Strapi Configuration
NEXT_PUBLIC_STRAPI_URL=https://your-strapi-domain.com
NEXT_PUBLIC_STRAPI_API_TOKEN=your_production_api_token

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://payal.com
NEXT_PUBLIC_SITE_NAME=Payal

# Contact Information
NEXT_PUBLIC_PHONE_1=+91 8558854468
NEXT_PUBLIC_PHONE_2=+91 8558873511
NEXT_PUBLIC_WHATSAPP_NUMBER=918558854468
```

## Deployment Platforms

### 1. Vercel (Recommended for Next.js)

#### Setup
```bash
npm install -g vercel
vercel login
vercel
```

#### Configuration
Create `vercel.json`:
```json
{
  "env": {
    "NEXT_PUBLIC_STRAPI_URL": "@strapi_url",
    "NEXT_PUBLIC_STRAPI_API_TOKEN": "@strapi_token",
    "NEXT_PUBLIC_SITE_URL": "@site_url"
  },
  "redirects": [
    {
      "source": "/robots.txt",
      "destination": "/api/robots"
    }
  ],
  "buildCommand": "npm run build",
  "outputDirectory": ".next"
}
```

#### Deploy
```bash
# Set environment variables in Vercel dashboard
# Settings → Environment Variables

# Deploy
vercel deploy --prod
```

### 2. Netlify

#### Connect to GitHub
1. Push code to GitHub repository
2. Login to Netlify
3. Select "New site from Git"
4. Connect GitHub repo
5. Configure build:
   - Build command: `npm run build`
   - Publish directory: `.next`

#### Environment Variables
Netlify Dashboard → Site settings → Build & deploy → Environment:
```
NEXT_PUBLIC_STRAPI_URL=https://strapi.payal.com
NEXT_PUBLIC_STRAPI_API_TOKEN=your_token
NEXT_PUBLIC_SITE_URL=https://payal.com
```

### 3. DigitalOcean App Platform

#### Create App
```bash
# Create app.yaml
cat > app.yaml << EOF
name: payal-com
services:
- name: web
  github:
    repo: your-username/payal-com
    branch: main
  build_command: npm run build
  http_port: 3000
  env:
  - key: NEXT_PUBLIC_STRAPI_URL
    value: \${strapi.PUBLIC_STRAPI_URL}
  - key: NEXT_PUBLIC_STRAPI_API_TOKEN
    value: \${strapi.STRAPI_TOKEN}
EOF

# Deploy
doctl apps create --spec app.yaml
```

### 4. Docker Deployment

#### Dockerfile
```dockerfile
FROM node:18-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:18-alpine

WORKDIR /app
ENV NODE_ENV=production

RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

USER nextjs

EXPOSE 3000

ENV PORT=3000
CMD ["npm", "start"]
```

#### Build and Run
```bash
docker build -t payal-com:latest .
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_STRAPI_URL=https://strapi.payal.com \
  -e NEXT_PUBLIC_STRAPI_API_TOKEN=your_token \
  payal-com:latest
```

## Pre-Deployment Checklist

- [ ] Environment variables configured
- [ ] Strapi API running and accessible
- [ ] API token generated and valid
- [ ] Images optimized and uploaded
- [ ] Meta tags and OG images set
- [ ] Mobile responsiveness tested
- [ ] Contact links verified
- [ ] Performance optimized
- [ ] Security headers configured
- [ ] HTTPS enabled

## Post-Deployment

### Monitoring
1. Monitor uptime (UptimeRobot, Pingdom)
2. Track errors (Sentry, LogRocket)
3. Analyze performance (Web Vitals, Lighthouse)

### Maintenance
1. Regular Strapi backups
2. Update dependencies monthly
3. Monitor API quota
4. Review access logs

### Performance Optimization
- Enable image optimization
- Configure CDN for static assets
- Implement caching headers
- Enable gzip compression

## CI/CD Pipeline

### GitHub Actions Example
Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run type check
        run: npm run type-check
      
      - name: Build
        run: npm run build
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
```

## Domain Configuration

### DNS Records
```
A Record: @ -> Your hosting IP
CNAME: www -> Your hosting domain
```

### SSL Certificate
- Vercel/Netlify: Auto-generated
- Self-hosted: Use Let's Encrypt with Certbot

## Rollback Plan

If issues occur:
```bash
# Vercel
vercel rollback

# GitHub
git revert <commit-hash>
git push origin main
```

## Troubleshooting

### Build fails
- Check Node version (need 18+)
- Clear cache: `npm cache clean --force`
- Remove lock file and reinstall

### Slow performance
- Optimize images
- Enable compression
- Use CDN
- Profile with Lighthouse

### API connection issues
- Verify Strapi URL in env vars
- Check API token validity
- Verify CORS settings
- Check firewall/security groups
