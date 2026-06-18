# Strapi CMS Setup Guide for Payal.com

## Overview
This guide provides step-by-step instructions to set up Strapi headless CMS for the Payal.com luxury jewellery website.

## Prerequisites
- Node.js v18+
- npm or yarn
- PostgreSQL (or SQLite for development)

## Installation

### 1. Create Strapi Project
```bash
npx create-strapi-app@latest payal-strapi --quickstart
cd payal-strapi
npm run develop
```

Strapi will run on `http://localhost:1337`

### 2. Create Admin User
- Open http://localhost:1337/admin
- Create your first admin account with email and password
- Save these credentials securely

## Content Type Configuration

### Create Content Types in Strapi Admin Panel

#### 1. Home Page
Navigate to Content-type Builder → Create new Collection Type

**Name:** Home Page  
**API ID:** home-page

**Fields:**
- `meta_title` (Text, required)
- `meta_description` (Rich Text, required)
- `meta_image` (Media, required)
- `welcome_title` (Text, required)
- `welcome_description` (Rich Text, required)

#### 2. Highlights
Navigate to Content-type Builder → Create new Collection Type

**Name:** Highlight  
**API ID:** highlight

**Fields:**
- `title` (Text, required)
- `image` (Media, required)
- `sort_order` (Number, required, default: 0)

#### 3. Featured Profiles
Navigate to Content-type Builder → Create new Collection Type

**Name:** Featured Profile  
**API ID:** featured-profile

**Fields:**
- `name` (Text, required)
- `image` (Media, required)
- `phone_number` (Text)
- `whatsapp_number` (Text)
- `featured` (Boolean, default: true)
- `sort_order` (Number, required, default: 0)

## API Token Generation

### Create API Token for Next.js
1. Go to Strapi Admin → Settings → API Tokens
2. Click "Create new API token"
3. Set the following:
   - **Name:** payal-nextjs
   - **Description:** Token for Next.js frontend
   - **Type:** Custom
   - **Permissions:** 
     - ✓ find (read)
     - ✓ findOne (read)

4. Copy the generated token
5. Add to your Next.js `.env.local`:
```env
NEXT_PUBLIC_STRAPI_API_TOKEN=your_token_here
```

## API Usage

### Endpoints Available

#### Get Home Page Data
```
GET /api/home-pages?populate=*
```

#### Get Highlights
```
GET /api/highlights?populate=image&sort=sort_order:asc
```

#### Get Featured Profiles
```
GET /api/featured-profiles?populate=image&filters[featured][$eq]=true&sort=sort_order:asc
```

## Image Upload

### Configure Image Uploads
1. Go to Settings → Media Library
2. Choose your storage provider:
   - **Local** (development): Default, stores in `uploads/` folder
   - **AWS S3** (production): Recommended for production
   - **Cloudinary** (production): Alternative option

### Upload Images in Admin Panel
1. Navigate to Content → [Collection Type]
2. Create/Edit an entry
3. Click on Media field
4. Upload images (recommended: JPG/PNG, optimized)

## Seeding Data (Optional)

To create initial content, use Strapi Admin Panel:

### Sample Highlights
1. Navigate to Content → Highlights
2. Create 5 highlights:
   - Latest Trends
   - Bridal Collection
   - Gold Jewellery
   - Diamond Collection
   - Premium Designs

### Sample Featured Profiles
1. Navigate to Content → Featured Profiles
2. Create 15 profiles using the names defined in `lib/constants.ts`

## Environment Variables

### For Development
```env
# Database (if not using SQLite)
DATABASE_CLIENT=postgres
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_NAME=payal_strapi
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_password

# Admin URL
ADMIN_JWT_SECRET=your_secret_key_here
```

### For Production
Configure these in your hosting platform:
- `DATABASE_*` credentials
- `ADMIN_JWT_SECRET`
- `API_TOKEN_SALT`
- `JWT_SECRET`
- `TRANSFER_TOKEN_SALT`

## API Rate Limiting (Production)

Configure in `config/middlewares.js`:
```js
{
  name: 'strapi::security',
  config: {
    contentSecurityPolicy: false,
  },
},
{
  name: 'strapi::cors',
  config: {
    enabled: true,
    origin: ['https://payal.com'],
    credentials: true,
  },
},
{
  name: 'strapi::body',
  config: {
    formLimit: '256mb',
    jsonLimit: '2mb',
  },
},
{
  name: 'strapi::powered-by',
  enabled: false,
},
```

## Deployment

### Deploy Strapi to Production
Options:
1. **Heroku** (Quick, but not free)
2. **Railway** (Simple, paid)
3. **DigitalOcean** (Recommended, scalable)
4. **AWS** (Enterprise-grade)

### Using DigitalOcean App Platform
```bash
# Create Procfile
echo "web: NODE_ENV=production npm start" > Procfile

# Deploy
doctl apps create --spec app.yaml
```

## Troubleshooting

### Images not loading
- Check CORS configuration
- Verify image file permissions
- Check `NEXT_PUBLIC_STRAPI_URL` is correct

### API token not working
- Regenerate token
- Check permissions are set correctly
- Verify token in `.env.local`

### Database connection issues
- Verify database credentials
- Check database is running
- Look at Strapi logs: `npm run develop`

## Next Steps

1. ✓ Set up Strapi
2. ✓ Create content types
3. ✓ Generate API token
4. ✓ Add content (highlights, profiles, homepage data)
5. ✓ Link Next.js frontend to Strapi API
6. ✓ Configure image storage
7. ✓ Deploy to production

## Support
- Strapi Documentation: https://docs.strapi.io
- Community Forum: https://forum.strapi.io
