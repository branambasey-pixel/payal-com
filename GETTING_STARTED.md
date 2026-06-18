# Getting Started - Payal.com

Welcome! This is your complete guide to the Payal.com luxury jewellery website.

## 🎯 5-Minute Quick Start

New here? Start here for a working website in 5 minutes:

```bash
# 1. Install (2 min)
npm install

# 2. Copy environment template (1 min)
cp .env.local.example .env.local

# 3. Start development server (1 min)
npm run dev

# 4. Open browser (1 min)
# Visit http://localhost:3000
# 🎉 Website is live!
```

**See [QUICK_START.md](./QUICK_START.md) for more details.**

---

## 📚 Documentation Map

Choose your path based on your role:

### 👨‍💻 For Developers

**Start Here**: [QUICK_START.md](./QUICK_START.md) (5 minutes)

Then Read in Order:
1. [DEVELOPMENT.md](./DEVELOPMENT.md) - Component development, styling, API integration
2. [ARCHITECTURE.md](./ARCHITECTURE.md) - System design and technical details
3. [README.md](./README.md) - Project overview

**When Ready to Deploy**: [DEPLOYMENT.md](./DEPLOYMENT.md)

**API Integration**: See `lib/strapi.ts` and `lib/api-examples.ts`

### 🎨 For Designers

1. Check `tailwind.config.ts` for color system
2. Review `app/globals.css` for styling structure
3. Examine components for patterns
4. Color palette:
   - Gold: #D4AF37
   - Black: #000000
   - White: #FFFFFF
   - Red: #FF0000

**Want to customize design?** See [DEVELOPMENT.md](./DEVELOPMENT.md) → "Customization"

### 🚀 For DevOps/Deployment

1. Read [DEPLOYMENT.md](./DEPLOYMENT.md) (full guide)
2. Use [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md) before launch
3. Set up monitoring and backups
4. Configure CI/CD pipeline

### 🎓 For Learning

Study this progression:
1. [README.md](./README.md) - Project overview
2. [ARCHITECTURE.md](./ARCHITECTURE.md) - How it's built
3. [DEVELOPMENT.md](./DEVELOPMENT.md) - How to extend it
4. Code inspection - Study actual implementations

---

## 🗂️ File Organization

```
📄 Documentation Files
├── README.md                    ← Project overview
├── QUICK_START.md              ← 5-minute setup (start here!)
├── GETTING_STARTED.md          ← This file
├── DEVELOPMENT.md              ← Development guide
├── ARCHITECTURE.md             ← Technical architecture
├── STRAPI_SETUP.md             ← CMS setup guide
├── DEPLOYMENT.md               ← Production deployment
├── PRODUCTION_CHECKLIST.md     ← Pre-launch checklist
└── PROJECT_SUMMARY.md          ← What was built

💻 Source Code
├── app/                        ← Next.js pages & routes
├── components/                 ← React components
├── lib/                        ← Utilities & helpers
└── public/                     ← Static assets

⚙️ Configuration
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── .env.local.example
├── .prettierrc.json
├── .eslintrc.json
└── .gitignore
```

---

## 🎯 Common Goals

### "I want to..."

#### ...Start developing right now
→ [QUICK_START.md](./QUICK_START.md)

#### ...Understand how it's built
→ [ARCHITECTURE.md](./ARCHITECTURE.md)

#### ...Set up Strapi CMS
→ [STRAPI_SETUP.md](./STRAPI_SETUP.md)

#### ...Deploy to production
→ [DEPLOYMENT.md](./DEPLOYMENT.md)

#### ...Add a new component
→ [DEVELOPMENT.md](./DEVELOPMENT.md) → "Component Development"

#### ...Customize colors/styling
→ [DEVELOPMENT.md](./DEVELOPMENT.md) → "Styling Guidelines"

#### ...Fetch data from CMS
→ [DEVELOPMENT.md](./DEVELOPMENT.md) → "Working with Strapi"

#### ...Add a new page
→ [DEVELOPMENT.md](./DEVELOPMENT.md) → "Common Tasks"

#### ...Check if ready for launch
→ [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md)

#### ...Understand the API
→ `lib/strapi.ts` + `lib/api-examples.ts`

#### ...See what was built
→ [PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)

---

## 📦 What You Get

✅ **Complete Frontend**
- Next.js 15 with App Router
- TypeScript for type safety
- Tailwind CSS for styling
- 6 production-ready components
- SEO optimized
- Mobile responsive

✅ **CMS Integration Ready**
- Strapi API client configured
- Type-safe data fetching
- Image handling
- Error handling

✅ **Production Ready**
- Environment configuration
- Build optimization
- Security headers
- Performance optimized
- Deployment guides

✅ **Comprehensive Documentation**
- 2000+ lines of guides
- Code examples
- API documentation
- Deployment procedures
- Architecture diagrams

---

## 🚀 Typical Workflow

### Day 1: Setup & Understand
```
npm install
npm run dev
→ Website loads in browser
→ Read ARCHITECTURE.md
→ Explore source code
```

### Day 2: Set Up Strapi
```
Follow STRAPI_SETUP.md
→ Create content types
→ Create sample content
→ Generate API token
→ Link to Next.js
```

### Day 3: Customize & Test
```
npm run dev
→ Modify components
→ Test all features
→ Check mobile responsive
→ Test API integration
```

### Day 4: Deploy
```
Follow DEPLOYMENT.md
→ Choose platform (Vercel recommended)
→ Configure domain
→ Deploy code
→ Monitor for issues
```

### Day 5: Launch
```
Use PRODUCTION_CHECKLIST.md
→ Final testing
→ Set up monitoring
→ Go live
→ Monitor for 24 hours
```

---

## 🆘 Quick Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Images not loading?
1. Check Strapi is running: `http://localhost:1337`
2. Verify `NEXT_PUBLIC_STRAPI_URL` in `.env.local`
3. Check image permissions in Strapi

### API calls failing?
1. Start Strapi: `npm run develop` (in Strapi folder)
2. Verify API token in `.env.local`
3. Check Strapi logs for errors

### TypeScript errors?
```bash
npm run type-check
npm run build
```

### Still stuck?
1. Check relevant documentation file
2. Search code for examples
3. Check Strapi docs: https://docs.strapi.io
4. Check Next.js docs: https://nextjs.org/docs

---

## 📋 Checklist: From Setup to Launch

- [ ] 1. Run `npm install` and `npm run dev` (5 min)
- [ ] 2. Read [ARCHITECTURE.md](./ARCHITECTURE.md) (15 min)
- [ ] 3. Explore source code (15 min)
- [ ] 4. Set up Strapi using [STRAPI_SETUP.md](./STRAPI_SETUP.md) (30 min)
- [ ] 5. Create sample content in Strapi (30 min)
- [ ] 6. Link Strapi API to Next.js (10 min)
- [ ] 7. Test all pages and features (30 min)
- [ ] 8. Customize branding/colors (30 min)
- [ ] 9. Test on mobile devices (15 min)
- [ ] 10. Follow [PRODUCTION_CHECKLIST.md](./PRODUCTION_CHECKLIST.md) (30 min)
- [ ] 11. Deploy using [DEPLOYMENT.md](./DEPLOYMENT.md) (30 min)
- [ ] 12. Monitor for 24 hours (ongoing)

**Total Time**: ~4-5 hours to production ⚡

---

## 🎓 Learning Resources Included

### In This Repository
- Component examples (6 ready-to-use components)
- API utilities (`lib/strapi.ts`)
- API examples (`lib/api-examples.ts`)
- Type definitions (`lib/types.ts`)
- SEO utilities (`lib/seo.ts`)
- Configuration examples

### External Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Strapi Documentation](https://docs.strapi.io)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Web.dev Performance Guide](https://web.dev/performance)

---

## 💡 Key Concepts

### Next.js App Router
- Each folder = route
- `page.tsx` = route content
- `layout.tsx` = shared layout
- `api/` = API endpoints

### Server vs Client Components
- **Default: Server Components** (faster, secure)
- **Use Client Components for**: Interactivity, state, hooks
- Mark with `"use client"` directive

### Tailwind CSS
- Utility-first approach
- Responsive prefixes: `sm:`, `md:`, `lg:`
- Custom theme in `tailwind.config.ts`
- No separate CSS files needed

### Strapi CMS
- Headless CMS (content separate from presentation)
- REST API endpoints
- Media library
- Role-based access control
- Admin panel for content management

---

## 🎯 Success Criteria

You'll know you're successful when:

✅ Website loads at `http://localhost:3000`
✅ All sections render correctly
✅ Mobile responsive design works
✅ Strapi API integrates successfully
✅ Images load from Strapi
✅ Contact buttons work
✅ SEO metadata present
✅ Production build succeeds
✅ Website deploys successfully
✅ Performance metrics are good

---

## 📞 Support

### Included in This Project
- 2000+ lines of documentation
- Code examples for common tasks
- API integration examples
- Troubleshooting guides
- Deployment procedures

### External Support
- **Next.js**: https://nextjs.org/docs
- **Strapi**: https://docs.strapi.io
- **Tailwind**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

---

## 🎉 Ready to Start?

### Option 1: Quick Start (5 minutes)
```bash
npm install && npm run dev
```
Then visit http://localhost:3000

### Option 2: Deep Dive (1 hour)
1. Read [QUICK_START.md](./QUICK_START.md)
2. Read [ARCHITECTURE.md](./ARCHITECTURE.md)
3. Explore source code
4. Run dev server

### Option 3: Full Understanding (2-3 hours)
Read all documentation in order:
1. [QUICK_START.md](./QUICK_START.md)
2. [README.md](./README.md)
3. [ARCHITECTURE.md](./ARCHITECTURE.md)
4. [DEVELOPMENT.md](./DEVELOPMENT.md)
5. [STRAPI_SETUP.md](./STRAPI_SETUP.md)

---

## ✨ You're All Set!

This is a **production-ready** website with:
- ✅ Complete codebase
- ✅ Full documentation
- ✅ Type safety
- ✅ Performance optimization
- ✅ Security hardening
- ✅ SEO optimization

**Start with**: `npm install && npm run dev`

**Need help?** Check the documentation files above.

**Ready to launch?** Follow [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**Happy coding! 🚀**
