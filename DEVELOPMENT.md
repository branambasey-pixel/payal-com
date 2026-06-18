# Development Guide - Payal.com

## Quick Start

### 1. Initial Setup
```bash
npm install
cp .env.local.example .env.local
```

### 2. Configure Environment Variables
Update `.env.local`:
```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_API_TOKEN=your_api_token_here
```

### 3. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Code Organization

### Components (`components/`)
- Reusable React components
- Client components use `"use client"` directive
- TypeScript interfaces for props
- Tailwind CSS for styling

### Library (`lib/`)
- API utilities (`strapi.ts`)
- Constants (`constants.ts`)
- Type definitions (`types.ts`)
- Helper functions

### App Router (`app/`)
- `layout.tsx` - Root layout with metadata
- `page.tsx` - Homepage
- `sitemap.ts` - SEO sitemap
- `robots.ts` - SEO robots.txt
- `globals.css` - Global styles

## Component Development

### Creating a New Component

1. **Create component file**
```tsx
// components/MyComponent.tsx
"use client"; // if using client-side features

import React from "react";

interface MyComponentProps {
  title: string;
  description?: string;
}

export default function MyComponent({
  title,
  description,
}: MyComponentProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-serif font-bold text-luxury-black">
        {title}
      </h2>
      {description && <p className="text-luxury-black/80">{description}</p>}
    </div>
  );
}
```

2. **Import in layout/page**
```tsx
import MyComponent from "@/components/MyComponent";

export default function Page() {
  return (
    <main>
      <MyComponent title="Example" />
    </main>
  );
}
```

## Styling Guidelines

### Tailwind CSS Classes
Use existing custom classes from `tailwind.config.ts`:

```tsx
// Colors
className="text-luxury-gold bg-luxury-black text-luxury-white"

// Shadows
className="shadow-luxury shadow-luxury-md shadow-luxury-lg shadow-dark"

// Responsive
className="text-base sm:text-lg md:text-xl lg:text-2xl"

// Spacing
className="p-4 sm:p-6 lg:p-8"

// Grid
className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
```

### Custom CSS
Add global styles to `app/globals.css`:

```css
.custom-class {
  @apply text-luxury-gold font-serif font-bold;
}
```

## Working with Strapi

### Fetching Data (Server Component)
```tsx
import { getHighlights } from "@/lib/strapi";

export default async function Page() {
  const highlights = await getHighlights();
  
  return <Highlights highlights={highlights} />;
}
```

### Using Data (Client Component)
```tsx
"use client";

import { useEffect, useState } from "react";

export default function MyComponent() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_STRAPI_URL}/api/highlights`)
      .then((res) => res.json())
      .then((data) => {
        setData(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading...</div>;
  
  return <div>{/* render data */}</div>;
}
```

## Image Handling

### Using Next.js Image Component
```tsx
import Image from "next/image";

<Image
  src="/path/to/image.jpg"
  alt="Description"
  width={300}
  height={300}
  className="rounded-lg"
  priority // use for above-the-fold images
  sizes="(max-width: 640px) 100vw, 300px"
/>
```

### Strapi Images
```tsx
import { getStrapiImageUrl } from "@/lib/strapi";

const imageUrl = getStrapiImageUrl(strapiImage);

<Image
  src={imageUrl}
  alt={strapiImage.alternativeText}
  width={strapiImage.width}
  height={strapiImage.height}
/>
```

## Typography

### Hierarchy
```tsx
// Page title
<h1 className="text-5xl sm:text-6xl font-serif font-bold">Title</h1>

// Section heading
<h2 className="text-3xl sm:text-4xl font-serif font-bold">Section</h2>

// Subsection
<h3 className="text-2xl sm:text-3xl font-serif font-bold">Subsection</h3>

// Regular text
<p className="text-base sm:text-lg text-luxury-black/80">Paragraph</p>

// Small text
<span className="text-sm text-luxury-black/60">Small text</span>
```

## Responsive Design

### Mobile-First Approach
```tsx
<div className="
  p-4              // mobile
  sm:p-6           // small screens
  md:p-8           // medium screens
  lg:p-10          // large screens
  xl:p-12          // extra large
">
  Content
</div>
```

### Grid Layout
```tsx
<div className="
  grid
  grid-cols-1      // 1 column on mobile
  sm:grid-cols-2   // 2 columns on tablets
  lg:grid-cols-3   // 3 columns on desktop
  gap-4 sm:gap-6 lg:gap-8
">
  {/* items */}
</div>
```

## Types and Interfaces

### Define types in `lib/types.ts`
```typescript
export interface CustomType {
  id: number;
  title: string;
  description: string;
  image?: StrapiImage;
  createdAt: string;
}
```

### Use in components
```tsx
import { CustomType } from "@/lib/types";

interface ComponentProps {
  item: CustomType;
}

export default function Component({ item }: ComponentProps) {
  // ...
}
```

## Testing

### Type Checking
```bash
npm run type-check
```

### Building
```bash
npm run build
```

### Linting
```bash
npm run lint
```

## Common Tasks

### Add a new page
```tsx
// app/about/page.tsx
import Header from "@/components/Header";

export const metadata = {
  title: "About - Payal",
  description: "About Payal luxury jewellery",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>{/* content */}</main>
    </>
  );
}
```

### Add a new API endpoint
```tsx
// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  
  // Process request
  
  return NextResponse.json({ success: true });
}
```

### Add environment variable
1. Update `.env.local`
2. Add to `.env.local.example`
3. Use in code: `process.env.NEXT_PUBLIC_VAR_NAME`

### Optimize images
1. Ensure images are under 500KB
2. Use WebP format
3. Set proper width/height
4. Use `priority` prop for above-the-fold

## Performance Tips

1. **Use Server Components** by default
2. **Code Splitting** with dynamic imports
3. **Image Optimization** with Next.js Image
4. **Lazy Loading** for below-the-fold content
5. **Minimize Dependencies** check bundle size
6. **CSS Purging** with Tailwind
7. **Static Generation** for better performance

## Debugging

### Enable Debug Logs
```tsx
// In components
console.log("Debug info:", variable);
```

### Browser DevTools
- Chrome DevTools → Network tab (API calls)
- Chrome DevTools → Performance tab (metrics)
- Chrome DevTools → Coverage tab (unused CSS/JS)

### Strapi Logs
```bash
# In Strapi terminal
# Logs show API requests and errors
```

## Commit Messages

Follow conventional commits:
```
feat: Add trending highlights section
fix: Fix mobile navigation spacing
docs: Update deployment guide
style: Format code with Prettier
refactor: Extract profile card component
test: Add component tests
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Strapi API](https://docs.strapi.io/dev-docs/api)
- [TypeScript](https://www.typescriptlang.org/docs)

## Troubleshooting

### Port 3000 already in use
```bash
# Kill process on port 3000
lsof -i :3000
kill -9 <PID>

# Or use different port
npm run dev -- -p 3001
```

### Cache issues
```bash
# Clear Next.js cache
rm -rf .next

# Clear npm cache
npm cache clean --force

# Reinstall
npm install
```

### Hot reload not working
```bash
# Restart dev server
npm run dev
```

---

Happy coding! 🚀
