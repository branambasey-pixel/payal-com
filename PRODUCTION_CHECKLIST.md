# Production Deployment Checklist - Payal.com

Use this checklist to ensure everything is ready for production deployment.

## Pre-Deployment (Before Going Live)

### Environment & Configuration
- [ ] Production `.env.production.local` file configured
- [ ] NEXT_PUBLIC_STRAPI_URL points to production Strapi
- [ ] NEXT_PUBLIC_STRAPI_API_TOKEN is valid and secure
- [ ] NEXT_PUBLIC_SITE_URL set to production domain
- [ ] All environment variables are documented
- [ ] Sensitive keys are not committed to git

### Code Quality
- [ ] TypeScript build succeeds: `npm run build`
- [ ] Type checking passes: `npm run type-check`
- [ ] No console errors or warnings
- [ ] All imports are resolved correctly
- [ ] Unused dependencies removed
- [ ] Code formatted with Prettier: `npm run format`

### Frontend Testing
- [ ] Homepage loads and displays correctly
- [ ] All sections render properly
- [ ] Images load without issues
- [ ] Responsive design tested on mobile, tablet, desktop
- [ ] Navigation works correctly
- [ ] Links work (Call, WhatsApp buttons)
- [ ] Forms (if any) submit correctly
- [ ] No JavaScript errors in console

### SEO & Metadata
- [ ] Meta title and description are present
- [ ] Open Graph tags configured
- [ ] Twitter Card tags configured
- [ ] Favicon and PWA manifest configured
- [ ] sitemap.xml generates correctly
- [ ] robots.txt is accessible
- [ ] Structured data validates: https://schema.org/validator
- [ ] Canonical URLs are correct

### Performance
- [ ] Images are optimized (WebP, proper sizing)
- [ ] Bundle size checked: `npm run analyze`
- [ ] Lighthouse score > 80
- [ ] Core Web Vitals metrics acceptable
  - LCP < 2.5s
  - FID < 100ms
  - CLS < 0.1
- [ ] No unused CSS
- [ ] JavaScript is minified

### Security
- [ ] HTTPS enabled (enforced)
- [ ] Security headers configured
  - X-Content-Type-Options: nosniff
  - X-Frame-Options: DENY
  - X-XSS-Protection: 1; mode=block
- [ ] CORS configured correctly
- [ ] API keys not exposed in frontend
- [ ] No sensitive data in localStorage
- [ ] SQL injection prevention (if using database)
- [ ] XSS protection enabled
- [ ] CSRF tokens implemented (if needed)
- [ ] Rate limiting configured

### Strapi Setup
- [ ] Strapi in production mode
- [ ] Database backups configured
- [ ] API tokens set with proper permissions
- [ ] Image uploads configured (local or S3)
- [ ] Database connection secure (SSL/TLS)
- [ ] Admin panel password is strong
- [ ] Email notifications configured (optional)
- [ ] Logs are being collected

### Content Management
- [ ] All required content created in Strapi
- [ ] Homepage data populated
- [ ] At least 5 highlights created
- [ ] 15 featured profiles created with images
- [ ] Images optimized for web
- [ ] Content reviewed for typos
- [ ] Brand colors and branding applied correctly

### Browser & Device Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)
- [ ] Tablet devices
- [ ] Slow network testing (3G, 4G)

### Accessibility
- [ ] Alt text on all images
- [ ] Proper heading hierarchy (h1, h2, h3)
- [ ] Keyboard navigation works
- [ ] Color contrast ratios meet WCAG standards
- [ ] Focus indicators visible
- [ ] ARIA labels where needed

### Analytics & Monitoring
- [ ] Google Analytics configured (if desired)
- [ ] Error tracking set up (Sentry, LogRocket, etc.)
- [ ] Uptime monitoring configured (UptimeRobot, etc.)
- [ ] Performance monitoring enabled
- [ ] CDN configured and working

### Domain & DNS
- [ ] Domain registered and pointing to hosting
- [ ] DNS records configured
- [ ] A/AAAA records pointing to correct IP
- [ ] MX records configured (if email needed)
- [ ] TXT records for verification (SPF, DKIM)
- [ ] SSL/TLS certificate installed
- [ ] www subdomain redirects to main domain

### Backup & Recovery
- [ ] Database backup strategy implemented
- [ ] Regular backup schedule in place
- [ ] Backup restoration tested
- [ ] Code repository backed up (GitHub)
- [ ] Disaster recovery plan documented

## Deployment Steps

### 1. Final Build Test
```bash
npm run build
npm start
# Test locally at http://localhost:3000
```

### 2. Deploy to Staging (Optional)
- Deploy to staging environment
- Run full QA testing
- Get stakeholder approval
- Monitor for 24 hours

### 3. Deploy to Production
```bash
# Via Vercel
vercel deploy --prod

# Via Netlify
netlify deploy --prod

# Via Docker
docker build -t payal-com:latest .
docker push your-registry/payal-com:latest
```

### 4. Verify Production
- [ ] Site loads correctly
- [ ] All pages functional
- [ ] API endpoints responding
- [ ] Strapi CMS accessible
- [ ] Images loading
- [ ] Analytics tracking
- [ ] SSL certificate valid
- [ ] Performance acceptable

### 5. Post-Deployment Monitoring (First 24 hours)
- [ ] Monitor error logs
- [ ] Check Google Search Console
- [ ] Verify ranking in search results
- [ ] Monitor server/API uptime
- [ ] Check user behavior in analytics
- [ ] Monitor Core Web Vitals
- [ ] Respond to user issues quickly

## Post-Deployment (After Going Live)

### Monitoring
- [ ] Monitor uptime 24/7
- [ ] Review error logs daily
- [ ] Check performance metrics
- [ ] Monitor user feedback
- [ ] Review security logs

### Maintenance
- [ ] Weekly content updates
- [ ] Monthly security updates
- [ ] Monthly backup verification
- [ ] Quarterly dependency updates
- [ ] Quarterly security audit

### Optimization
- [ ] Monitor and improve Lighthouse scores
- [ ] Optimize Core Web Vitals
- [ ] A/B test designs
- [ ] Gather user feedback
- [ ] Implement improvements

## Rollback Plan

If critical issues occur:

### Quick Rollback (Vercel)
```bash
vercel rollback
```

### Git Rollback
```bash
git revert <commit-hash>
git push origin main
```

### Database Rollback
- Restore from backup
- Follow Strapi recovery procedure

## Emergency Contacts

- **Hosting Support**: [Platform support link]
- **Domain Registrar**: [Registrar support]
- **Strapi Support**: [Strapi community/docs]
- **Team Members**: [Contact list]

## Rollout Timeline

- **T-7 days**: Final code review
- **T-3 days**: Deploy to staging
- **T-1 day**: Final testing & approval
- **T-0**: Deploy to production
- **T+1 day**: Monitoring and follow-up
- **T+7 days**: Post-launch assessment

## Sign-Off

- **Deployed by**: ___________________
- **Date**: ___________________
- **Approved by**: ___________________
- **Notes**: ___________________________

---

**Remember**: Thorough testing and preparation prevent production issues. Take your time!
