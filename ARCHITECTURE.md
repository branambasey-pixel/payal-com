# Architecture - Payal.com

## System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Client Browser                            │
│  (Next.js 15 SSR/ISR, TypeScript, Tailwind CSS)             │
└──────────────────────┬──────────────────────────────────────┘
                       │
                       ├─→ Static Assets (Vercel CDN)
                       │
                       ├─→ API Routes (/api/*)
                       │    └─→ Health checks
                       │    └─→ Server-side validation
                       │
                       └─→ Third-party APIs
                            └─→ Strapi CMS (http://localhost:1337)
                                 ├─→ Content
                                 ├─→ Images
                                 ├─→ Metadata
                                 └─→ Database
```

## Technology Stack

### Frontend
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Components**: React 19
- **Icons**: Lucide React
- **HTTP**: Axios

### Backend / CMS
- **Headless CMS**: Strapi
- **Database**: PostgreSQL (recommended) or SQLite (dev)
- **API**: RESTful
- **Authentication**: Token-based (Bearer)

### DevOps
- **Hosting**: Vercel (recommended), Netlify, Docker
- **Package Manager**: npm
- **Version Control**: Git/GitHub
- **CI/CD**: GitHub Actions (optional)

## File Structure Explained

```
payal-com/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles
│   ├── sitemap.ts               # Dynamic sitemap.xml
│   ├── robots.ts                # Dynamic robots.txt
│   └── api/
│       └── health/route.ts       # Health check endpoint
│
├── components/                   # Reusable React components
│   ├── Header.tsx               # Sticky navigation header
│   ├── Highlights.tsx           # Trending carousel section
│   ├── WelcomeSection.tsx       # Hero/welcome section
│   ├── FeaturedProfiles.tsx     # Profile grid container
│   ├── ProfileCard.tsx          # Individual profile card
│   └── FloatingActionButtons.tsx # Fixed FAB buttons
│
├── lib/                          # Utilities & helpers
│   ├── strapi.ts                # Strapi API client
│   ├── api-examples.ts          # API usage examples
│   ├── constants.ts             # App constants
│   ├── types.ts                 # TypeScript interfaces
│   └── seo.ts                   # SEO utilities
│
├── public/                       # Static assets
│   └── site.webmanifest         # PWA manifest
│
├── Configuration Files
│   ├── package.json             # Dependencies
│   ├── tsconfig.json            # TypeScript config
│   ├── next.config.ts           # Next.js config
│   ├── tailwind.config.ts       # Tailwind config
│   ├── postcss.config.js        # PostCSS config
│   ├── .prettierrc.json         # Code formatting
│   ├── .eslintrc.json           # Linting rules
│   └── .env.local.example       # Env vars template
│
├── Documentation
│   ├── README.md                # Project overview
│   ├── QUICK_START.md           # Quick start guide
│   ├── DEVELOPMENT.md           # Development guide
│   ├── ARCHITECTURE.md          # This file
│   ├── STRAPI_SETUP.md          # Strapi setup guide
│   ├── DEPLOYMENT.md            # Deployment guide
│   └── PRODUCTION_CHECKLIST.md  # Pre-launch checklist
│
└── .gitignore                   # Git ignore rules
```

## Data Flow

### 1. Page Request
```
Browser Request
    ↓
Next.js Router
    ↓
[Server Component] app/page.tsx
    ├─→ Fetch metadata from Strapi
    ├─→ Fetch highlights from Strapi
    └─→ Fetch profiles from Strapi
        ↓
    [Pass data to components]
        ↓
    [Client Components]
    ├─→ Header (sticky logic)
    ├─→ Highlights (carousel logic)
    ├─→ WelcomeSection (static)
    ├─→ FeaturedProfiles (card grid)
    └─→ FloatingActionButtons (FAB)
        ↓
    Render HTML + CSS + JS
        ↓
    Browser (SSR)
```

### 2. Image Loading
```
Next.js Image Component
    ↓
next/image Handler
    ├─→ Fetch from Strapi CDN/uploads
    ├─→ Optimize (WebP, resize)
    ├─→ Cache in Vercel CDN
    └─→ Serve to browser
```

### 3. API Call Flow
```
Client Action
    ↓
fetch() or Axios
    ↓
lib/strapi.ts (strapiApi instance)
    ├─→ Add Authorization header
    ├─→ Add Content-Type header
    └─→ Send to Strapi
        ↓
    Strapi API (/api/endpoint)
        ↓
    Strapi Database
        ↓
    Return JSON Response
        ↓
    Component receives data
```

## Component Architecture

### Header (Client Component)
```tsx
Props: none
State: isSticky (scroll position)
Interactions:
  - Scroll listener
  - Sticky positioning
```

### Highlights (Client Component)
```tsx
Props: highlights (array)
State: scrollRef (carousel)
Interactions:
  - Left/Right scroll buttons
  - Touch/mouse scroll
```

### ProfileCard (Client Component)
```tsx
Props: name, imageUrl, phone, whatsapp
Interactions:
  - Call link (tel://)
  - WhatsApp link (wa.me/)
  - Hover animation
```

### FeaturedProfiles (Server Component)
```tsx
Props: profiles, demoImages
Logic: Mix CMS data with demo images
Renders: Grid of ProfileCard components
```

### FloatingActionButtons (Client Component)
```tsx
Props: none
Interactions:
  - Call button (tel://)
  - WhatsApp button (wa.me/)
  - Fixed positioning
```

## API Integration

### Strapi API Client (lib/strapi.ts)

```typescript
// Instance setup
const strapiApi = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    Authorization: `Bearer ${TOKEN}`,
  }
})

// Main function
async function fetchFromStrapi<T>(endpoint, query) {
  // Handles errors
  // Returns typed data
}

// Exported helpers
- getHomePage()
- getHighlights()
- getFeaturedProfiles()
- getStrapiImageUrl()
```

### API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/home-pages` | GET | Homepage content & metadata |
| `/api/highlights` | GET | Trending highlights |
| `/api/featured-profiles` | GET | Profile cards data |
| `/api/health` | GET | Health check |

### Error Handling

```typescript
try {
  const data = await fetchFromStrapi(endpoint)
  // Process data
} catch (error) {
  console.error('API Error:', error)
  // Show fallback content
  // Log to error tracking service
}
```

## Styling Architecture

### Tailwind CSS Layers

```
@tailwind base;      // Reset + HTML defaults
@tailwind components; // Custom component classes
@tailwind utilities;  // Utility classes

Custom theme values:
- Colors: luxury.gold, luxury.black, etc.
- Shadows: shadow-luxury-sm/md/lg
- Animations: fade-in, slide-up, pulse-soft
- Spacing: extends default scale
```

### Class Naming Convention

```
Grid Layout:
grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3

Responsive Text:
text-sm sm:text-base md:text-lg lg:text-xl

Luxury Shadows:
shadow-luxury hover:shadow-luxury-lg

Colors:
text-luxury-gold bg-luxury-black border-luxury-gold
```

## SEO Architecture

### Static SEO
- Meta tags in root layout
- Open Graph tags
- Twitter Cards
- Robots.txt
- Sitemap.xml

### Dynamic SEO (via Strapi)
- Page titles from CMS
- Descriptions from CMS
- Meta images from CMS
- Structured data generation

### Schema.org Markup
- Organization schema
- Product schema (profiles)
- Breadcrumb schema
- Local business schema

## Performance Optimization

### Image Optimization
```
Next.js Image Component
├─→ Lazy loading
├─→ Responsive sizing
├─→ Format conversion (WebP)
└─→ CDN caching
```

### Code Splitting
```
Route-based splitting
├─→ app/page.tsx (homepage code)
├─→ app/api/* (API routes)
└─→ Unused code eliminated
```

### CSS Optimization
```
Tailwind CSS
├─→ Purge unused styles
├─→ Minify CSS
└─→ Critical CSS inlined
```

## Security Architecture

### Frontend Security
- CSP headers configured
- XSS protection enabled
- CORS properly configured
- Secure API token storage

### Backend Security (Strapi)
- Bearer token authentication
- HTTPS enforced
- Rate limiting
- Database encryption

### Data Protection
- No sensitive data in localStorage
- API calls use HTTPS
- Tokens in environment variables
- No credentials in code

## Scalability

### Horizontal Scaling
- Stateless frontend (Next.js)
- Serverless deployment ready
- CDN for static assets
- Strapi can scale separately

### Caching Strategy
```
CDN Cache (Vercel)
├─→ Static assets (forever)
├─→ Images (1 year)
└─→ Pages (revalidate on demand)

Browser Cache
└─→ Service Worker (optional)
```

### Database Optimization
- Strapi handles caching
- Pagination implemented
- Proper indexing
- Query optimization

## Monitoring & Observability

### Available Endpoints
- `/api/health` - Service health status
- `/_next/image/health` - Image optimization status
- `/sitemap.xml` - SEO sitemap
- `/robots.txt` - Robot directives

### Logging Strategy
- Console logs for development
- Error tracking service (Sentry)
- Analytics (Google Analytics)
- Performance monitoring (Web Vitals)

### Metrics to Track
- Page load time
- Core Web Vitals
- API response time
- Error rate
- User interactions

## Development Workflow

### Local Development
```
npm run dev
├─→ Next.js dev server (port 3000)
├─→ Hot reload on file changes
└─→ Connected to local Strapi
```

### Type Safety
```
npm run type-check
├─→ TypeScript compilation
├─→ No runtime errors
└─→ Better IDE support
```

### Build & Test
```
npm run build
├─→ Optimization
├─→ Minification
├─→ Image optimization
└─→ Static generation

npm start
└─→ Production server
```

## Deployment Architecture

### Vercel (Recommended)
```
Git Push
    ↓
GitHub Webhook
    ↓
Vercel Build
├─→ npm install
├─→ npm run build
├─→ Image optimization
└─→ CDN distribution
    ↓
Global CDN Cache
├─→ Edge locations worldwide
└─→ Automatic routing
```

### Alternative: Docker
```
Dockerfile
├─→ Build stage (Node 18)
├─→ Runtime stage (minimal)
└─→ EXPOSE 3000
    ↓
    docker build
        ↓
    docker push to registry
        ↓
    Deploy to host
```

## Environment Management

### Development (.env.local)
```
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=dev_token
```

### Staging (.env.staging)
```
NEXT_PUBLIC_STRAPI_URL=https://strapi-staging.example.com
NEXT_PUBLIC_STRAPI_API_TOKEN=staging_token
```

### Production (.env.production.local)
```
NEXT_PUBLIC_STRAPI_URL=https://strapi.payal.com
NEXT_PUBLIC_STRAPI_API_TOKEN=secure_production_token
```

## Future Extensibility

### Easy to Add
- New pages: Just create `app/page-name/page.tsx`
- New API endpoints: Create `app/api/endpoint/route.ts`
- New components: Add to `components/`
- New types: Add to `lib/types.ts`

### Common Additions
- Contact form → `app/api/contact/route.ts`
- Blog section → Strapi collection + new page
- Product catalog → Extend Featured Profiles
- Newsletter signup → API endpoint
- User authentication → Next.js middleware

---

This architecture ensures scalability, maintainability, and performance while remaining flexible for future enhancements.
