# Payal.com - Luxury Jewellery Website

A modern, production-ready luxury jewellery website built with Next.js 15, TypeScript, Tailwind CSS, and Strapi CMS.

## 🎯 Features

- **Modern Design**: Luxury gold & black theme with premium UI/UX
- **Mobile-First**: Fully responsive across all devices
- **CMS Integration**: Strapi headless CMS for content management
- **SEO Optimized**: Meta tags, structured data, sitemap, robots.txt
- **Performance**: Image optimization, lazy loading, code splitting
- **Accessibility**: WCAG compliant, semantic HTML, ARIA labels
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **CMS**: Strapi (Headless)
- **Icons**: Lucide React
- **HTTP Client**: Axios

## 📁 Project Structure

```
.
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   ├── globals.css        # Global styles
│   ├── sitemap.ts         # SEO sitemap
│   └── robots.ts          # SEO robots.txt
├── components/            # React components
│   ├── Header.tsx         # Sticky header
│   ├── Highlights.tsx     # Trending highlights section
│   ├── WelcomeSection.tsx # Welcome/hero section
│   ├── FeaturedProfiles.tsx  # Profile grid
│   ├── ProfileCard.tsx    # Individual profile card
│   └── FloatingActionButtons.tsx # FAB buttons
├── lib/                   # Utility functions
│   ├── strapi.ts         # Strapi API client
│   └── constants.ts      # App constants
├── public/               # Static assets
├── tailwind.config.ts    # Tailwind configuration
├── tsconfig.json         # TypeScript configuration
├── next.config.ts        # Next.js configuration
├── package.json          # Dependencies
└── .env.local.example    # Environment variables template
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd payal-com
npm install
```

2. **Set up environment variables**
```bash
cp .env.local.example .env.local
```

3. **Update `.env.local` with your values**
```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=your_token_here
NEXT_PUBLIC_SITE_URL=https://payal.com
```

4. **Start the development server**
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📚 Sections

### Header
- Sticky navigation
- Text-based logo: "payal.com"
- Minimal luxury design

### Trending Highlights
- Horizontal scrollable carousel
- 5 featured collections
- Gold circular borders
- Touch-optimized navigation

### Welcome Section
- Centered hero section
- Editable content from Strapi
- Elegant typography

### Featured Profiles
- 15 profile cards in grid layout
- Profile images, names
- Call and WhatsApp buttons
- Hover animations

### Floating Action Buttons
- Fixed bottom-right position
- Call and WhatsApp buttons
- Smooth animations
- Always visible on mobile

## 🎨 Design System

### Colors
- **Gold**: #D4AF37
- **Black**: #000000
- **White**: #FFFFFF
- **Red**: #FF0000 (Logo accent)

### Typography
- **Serif**: Georgia, serif (headings)
- **Sans**: Inter, system-ui (body)

### Spacing
- Mobile-first responsive design
- Consistent padding and margins
- Tailwind spacing scale

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md, lg)
- **Desktop**: > 1024px (xl, 2xl)

## 🔗 Integration

### Strapi CMS Setup
Follow the [STRAPI_SETUP.md](./STRAPI_SETUP.md) guide to:
1. Install and configure Strapi
2. Create content types
3. Generate API tokens
4. Populate initial data

### API Endpoints
All API calls are handled through:
- `lib/strapi.ts` - Strapi client functions
- `NEXT_PUBLIC_STRAPI_URL` - Strapi base URL
- `NEXT_PUBLIC_STRAPI_API_TOKEN` - API authentication

## 📊 SEO

### Meta Tags
- Dynamic title and description
- Open Graph tags for social sharing
- Twitter Card support
- Canonical URLs

### Structured Data
- JSON-LD for organization
- Product schema (when available)
- Local business schema

### Sitemaps
- `sitemap.xml` - Auto-generated
- `robots.txt` - Auto-generated

## 🎬 Contact Integration

### Phone Numbers
- Primary: +91 8558854468
- Secondary: +91 8558873511

### Buttons
- Call button: `tel:+918558854468`
- WhatsApp button: `https://wa.me/918558854468`

## 🏗️ Building for Production

```bash
# Build the application
npm run build

# Start production server
npm start

# Type check
npm run type-check

# Lint code
npm run lint
```

## 📦 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions:
- Vercel (recommended)
- Netlify
- DigitalOcean
- Docker
- Self-hosted

### Quick Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## 🔐 Security

- HTTPS enforced in production
- Content Security Policy headers
- XSS protection
- CSRF protection
- Secure API token storage
- Rate limiting ready

## ⚡ Performance

- Image optimization with Next.js Image
- Lazy loading for images
- Code splitting by route
- CSS purging with Tailwind
- Minimal JavaScript bundle

### Web Vitals Targets
- LCP: < 2.5s
- FID: < 100ms
- CLS: < 0.1

## 🧪 Testing

### TypeScript Check
```bash
npm run type-check
```

### Build Test
```bash
npm run build
```

## 🐛 Troubleshooting

### Images not loading
- Verify Strapi URL in environment variables
- Check image permissions in Strapi
- Ensure images are uploaded to correct collection

### API connection fails
- Confirm Strapi is running
- Check API token validity
- Verify CORS configuration

### Styling issues
- Clear Next.js cache: `rm -rf .next`
- Rebuild Tailwind: `npm run build`

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Strapi Documentation](https://docs.strapi.io)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

## 🤝 Contributing

To contribute to this project:
1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📝 License

This project is proprietary to Payal.com.

## 📞 Support

For support, contact: +91 8558854468

---

**Built with ❤️ for luxury**
