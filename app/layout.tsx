import type { Metadata } from "next";
import "./globals.css";

const defaultUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://payal.com";

export const metadata: Metadata = {
  title: "Payal - Luxury Jewellery Collection",
  description: "Discover exclusive luxury jewellery designs at Payal.com",
  metadataBase: new URL(defaultUrl),
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: defaultUrl,
    siteName: "Payal",
    title: "Payal - Luxury Jewellery Collection",
    description: "Discover exclusive luxury jewellery designs at Payal.com",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Payal Luxury Jewellery",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Payal - Luxury Jewellery Collection",
    description: "Discover exclusive luxury jewellery designs at Payal.com",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  canonical: defaultUrl,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href={defaultUrl} />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-luxury-white text-luxury-black">
        {children}
      </body>
    </html>
  );
}
