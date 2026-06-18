import React from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Highlights from "@/components/Highlights";
import WelcomeSection from "@/components/WelcomeSection";
import FeaturedProfiles from "@/components/FeaturedProfiles";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import { SITE_CONFIG } from "@/lib/constants";

// Demo images - in production these will come from Strapi
const DEMO_IMAGES = [
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop",
  "https://images.unsplash.com/photo-1515562141207-6811bcad1492?w=500&h=500&fit=crop",
  "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=500&h=500&fit=crop",
  "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&h=500&fit=crop",
  "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop",
];

// Demo highlights data
const DEMO_HIGHLIGHTS = [
  {
    id: 1,
    attributes: {
      title: "Latest Trends",
      image: {
        data: {
          attributes: {
            url: DEMO_IMAGES[0],
            width: 300,
            height: 300,
          },
        },
      },
      sort_order: 1,
    },
  },
  {
    id: 2,
    attributes: {
      title: "Bridal",
      image: {
        data: {
          attributes: {
            url: DEMO_IMAGES[1],
            width: 300,
            height: 300,
          },
        },
      },
      sort_order: 2,
    },
  },
  {
    id: 3,
    attributes: {
      title: "Gold",
      image: {
        data: {
          attributes: {
            url: DEMO_IMAGES[2],
            width: 300,
            height: 300,
          },
        },
      },
      sort_order: 3,
    },
  },
  {
    id: 4,
    attributes: {
      title: "Diamond",
      image: {
        data: {
          attributes: {
            url: DEMO_IMAGES[3],
            width: 300,
            height: 300,
          },
        },
      },
      sort_order: 4,
    },
  },
  {
    id: 5,
    attributes: {
      title: "Premium",
      image: {
        data: {
          attributes: {
            url: DEMO_IMAGES[4],
            width: 300,
            height: 300,
          },
        },
      },
      sort_order: 5,
    },
  },
];

export const metadata: Metadata = {
  title: "Payal - Exclusive Luxury Jewellery Collection",
  description:
    "Discover exclusive luxury jewellery designs at Payal.com. Premium gold, diamond, and bridal collections.",
  openGraph: {
    title: "Payal - Exclusive Luxury Jewellery Collection",
    description:
      "Discover exclusive luxury jewellery designs at Payal.com. Premium gold, diamond, and bridal collections.",
    type: "website",
    locale: "en_IN",
    url: `${SITE_CONFIG.DOMAIN}/`,
    siteName: SITE_CONFIG.NAME,
    images: [
      {
        url: `${SITE_CONFIG.DOMAIN}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: "Payal - Luxury Jewellery",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payal - Exclusive Luxury Jewellery Collection",
    description:
      "Discover exclusive luxury jewellery designs at Payal.com. Premium gold, diamond, and bridal collections.",
    images: [`${SITE_CONFIG.DOMAIN}/og-image.jpg`],
  },
};

export default function Home() {
  // TODO: Fetch real data from Strapi when API is configured
  // const homepage = await getHomePage();
  // const highlights = await getHighlights();
  // const profiles = await getFeaturedProfiles();

  return (
    <main className="w-full min-h-screen bg-luxury-white">
      {/* Header */}
      <Header />

      {/* Content sections with top padding for fixed header */}
      <div className="pt-20">
        {/* Trending Highlights */}
        <Highlights highlights={DEMO_HIGHLIGHTS} />

        {/* Welcome Section */}
        <WelcomeSection
          title="Welcome to Payal.com"
          description="Discover our exclusive collection of luxury jewellery, featuring premium gold, diamond, and bridal designs. Each piece is crafted with elegance and precision, bringing timeless beauty to every occasion."
        />

        {/* Featured Profiles */}
        <FeaturedProfiles profiles={[]} demoImages={DEMO_IMAGES} />
      </div>

      {/* Floating Action Buttons */}
      <FloatingActionButtons />
    </main>
  );
}
