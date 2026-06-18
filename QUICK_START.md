# Quick Start - Payal.com

Get up and running in 5 minutes!

## Step 1: Install Dependencies (2 min)

```bash
npm install
```

## Step 2: Set Up Environment Variables (1 min)

```bash
cp .env.local.example .env.local
```

For now, keep the default values pointing to localhost for Strapi.

## Step 3: Start Development Server (1 min)

```bash
npm run dev
```

Visit `http://localhost:3000` - the website is live!

## Step 4: Preview the Website (1 min)

You'll see:
- ✅ Sticky header with "payal.com" logo
- ✅ 5 Trending Highlights in a horizontal carousel
- ✅ Welcome section with brand description
- ✅ 15 Featured Profile cards in a grid
- ✅ Call and WhatsApp buttons (FAB)

## 🎯 What's Already Included

✅ **Complete Next.js 15 Setup**
- App Router
- TypeScript
- Server Components
- API routes

✅ **Responsive Design**
- Mobile-first approach
- Tailwind CSS
- Luxury theme (Gold & Black)
- Optimized images

✅ **Components Ready**
- Header
- Highlights carousel
- Welcome section
- Profile cards
- Floating action buttons

✅ **Strapi Integration**
- API client configured
- Types defined
- API examples provided
- Error handling

✅ **SEO Ready**
- Meta tags
- Sitemap generation
- Robots.txt
- Schema.org markup
- Open Graph tags

## 🔄 Next Steps (Choose One)

### Option A: Connect to Strapi CMS (Recommended)

1. **Set up Strapi** (Follow [STRAPI_SETUP.md](./STRAPI_SETUP.md))
   ```bash
   npx create-strapi-app@latest payal-strapi --quickstart
   cd payal-strapi
   npm run develop
   ```

2. **Create Content Types** in Strapi Admin
   - Home Page
   - Highlights
   - Featured Profiles

3. **Generate API Token**
   - Go to Strapi Admin → Settings → API Tokens
   - Create token with read permissions

4. **Update `.env.local`**
   ```env
   NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
   NEXT_PUBLIC_STRAPI_API_TOKEN=your_token_here
   ```

5. **Enable Real Data** in `app/page.tsx`
   - Uncomment the CMS fetch calls
   - Comment out DEMO data

### Option B: Keep Using Demo Data

The app already works with demo data! No action needed.

### Option C: Deploy to Production

See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Vercel (recommended)
- Netlify
- DigitalOcean
- Docker

## 📝 Common Tasks

### Add a New Page
```tsx
// app/about/page.tsx
export default function About() {
  return <div>About page</div>;
}
```

### Modify Styling
Edit `tailwind.config.ts` for custom colors or spacing.

### Change Content
Edit `app/page.tsx` directly or hook up Strapi CMS.

### Deploy Anywhere
```bash
npm run build  # creates .next folder
npm start      # runs production server
```

## 🆘 Troubleshooting

### Port 3000 Already in Use
```bash
npm run dev -- -p 3001
```

### Images Not Loading
- Check Strapi is running on port 1337
- Verify API URL in `.env.local`

### TypeScript Errors
```bash
npm run type-check
npm run build
```

## 📚 Documentation

- **[README.md](./README.md)** - Project overview
- **[DEVELOPMENT.md](./DEVELOPMENT.md)** - Development guide
- **[STRAPI_SETUP.md](./STRAPI_SETUP.md)** - Strapi configuration
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment
- **[PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)** - Pre-launch checklist

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  luxury: {
    gold: "#D4AF37",      // Change here
    black: "#000000",     // And here
    white: "#FFFFFF",
  },
}
```

### Change Logo
Edit `components/Header.tsx`:
```tsx
<span className="text-accent-red">payal</span>
<span className="text-luxury-black">.com</span>
```

### Change Contact Numbers
Edit `lib/constants.ts`:
```typescript
PHONE_1: "+91 YOUR_NUMBER_HERE"
```

### Change Profile Names
Edit `lib/constants.ts` → `PROFILE_NAMES` array

## ✅ Production Readiness

Before deploying to production, complete:
1. ✅ [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)
2. ✅ Test on real devices
3. ✅ Set up Strapi CMS with real content
4. ✅ Configure DNS and domain
5. ✅ Set up monitoring/analytics

## 🚀 One-Click Deploy

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

## 📊 Performance Tips

- Images are auto-optimized
- CSS is purged (unused styles removed)
- Code is split by route
- Strapi is configured for caching

Check performance:
```bash
npm run build
npm start
# Open http://localhost:3000 and run Lighthouse
```

## 🎓 Learning Resources

- [Next.js 15 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Strapi Documentation](https://docs.strapi.io)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## ❓ Questions?

Check these files for detailed info:
- API usage: See `lib/strapi.ts` and `lib/api-examples.ts`
- Component API: See each component's props interface
- Styling: See `tailwind.config.ts`
- Types: See `lib/types.ts`

---

**You're all set!** 🎉

Next: `npm run dev` to start building!
