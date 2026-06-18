import { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://payal.com";
const siteName = "Payal";

export interface SEOMetadata {
  title: string;
  description: string;
  image?: string;
  url?: string;
  author?: string;
  keywords?: string[];
  type?: "website" | "article" | "product";
  publishedDate?: Date;
  modifiedDate?: Date;
}

/**
 * Generate metadata for a page
 */
export function generateMetadata(seo: SEOMetadata): Metadata {
  const url = seo.url || siteUrl;
  const image = seo.image || `${siteUrl}/og-image.jpg`;

  return {
    title: seo.title,
    description: seo.description,
    authors: seo.author ? [{ name: seo.author }] : undefined,
    keywords: seo.keywords,
    canonical: url,
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: url,
      siteName: siteName,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: seo.title,
        },
      ],
      type: seo.type === "article" ? "article" : "website",
      ...(seo.publishedDate && {
        publishedTime: seo.publishedDate.toISOString(),
      }),
      ...(seo.modifiedDate && {
        modifiedTime: seo.modifiedDate.toISOString(),
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}

/**
 * Generate JSON-LD structured data for organization
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    description: "Exclusive luxury jewellery collection",
    sameAs: [
      // Add your social media links here
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      telephone: "+918558854468",
      email: "contact@payal.com",
    },
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
  };
}

/**
 * Generate JSON-LD structured data for product
 */
export function generateProductSchema(product: {
  name: string;
  description: string;
  image: string;
  price?: string;
  currency?: string;
  rating?: number;
  reviewCount?: number;
  availability?: "InStock" | "OutOfStock";
}) {
  return {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    image: product.image,
    description: product.description,
    ...(product.price && {
      offers: {
        "@type": "Offer",
        price: product.price,
        priceCurrency: product.currency || "INR",
        availability: `https://schema.org/${product.availability || "InStock"}`,
      },
    }),
    ...(product.rating && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: product.rating,
        reviewCount: product.reviewCount || 0,
      },
    }),
  };
}

/**
 * Generate JSON-LD structured data for breadcrumb
 */
export function generateBreadcrumbSchema(
  breadcrumbs: Array<{ name: string; url: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${siteUrl}${crumb.url}`,
    })),
  };
}

/**
 * Generate JSON-LD structured data for local business
 */
export function generateLocalBusinessSchema(business: {
  name: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  hours?: Array<{
    day: string;
    open: string;
    close: string;
  }>;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: business.name,
    image: `${siteUrl}/logo.png`,
    description: "Luxury jewellery collection",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    telephone: business.phone,
    url: siteUrl,
    ...(business.latitude && business.longitude && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: business.latitude,
        longitude: business.longitude,
      },
    }),
    ...(business.hours && {
      openingHoursSpecification: business.hours.map((hour) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: hour.day,
        opens: hour.open,
        closes: hour.close,
      })),
    }),
  };
}

/**
 * Escape HTML entities for safety
 */
export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (char) => map[char]);
}

/**
 * Generate canonical URL
 */
export function getCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${cleanPath}`;
}

/**
 * Generate page metadata for homepage
 */
export const homePageMetadata = generateMetadata({
  title: "Payal - Exclusive Luxury Jewellery Collection",
  description:
    "Discover exclusive luxury jewellery designs at Payal.com. Premium gold, diamond, and bridal collections.",
  keywords: [
    "luxury jewellery",
    "gold jewellery",
    "diamond jewellery",
    "bridal jewellery",
    "premium jewellery",
    "jewellery collection",
  ],
  type: "website",
  url: siteUrl,
});
