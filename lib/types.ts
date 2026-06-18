// Strapi Content Type Definitions

export interface StrapiAttributes {
  id: number;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

export interface HomePage extends StrapiAttributes {
  meta_title: string;
  meta_description: string;
  meta_image: StrapiImage;
  welcome_title: string;
  welcome_description: string;
}

export interface Highlight extends StrapiAttributes {
  title: string;
  image: StrapiImage;
  sort_order: number;
}

export interface FeaturedProfile extends StrapiAttributes {
  name: string;
  image: StrapiImage;
  phone_number?: string;
  whatsapp_number?: string;
  featured: boolean;
  sort_order: number;
}

export interface StrapiImage extends StrapiAttributes {
  name: string;
  alternativeText?: string;
  caption?: string;
  width: number;
  height: number;
  formats?: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider: string;
}

interface StrapiImageFormat {
  url: string;
  width: number;
  height: number;
}

// Component Props Types

export interface HeaderProps {
  className?: string;
}

export interface HighlightsProps {
  highlights: Highlight[];
}

export interface WelcomeSectionProps {
  title?: string;
  description?: string;
}

export interface ProfileCardProps {
  id: number;
  name: string;
  imageUrl?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
}

export interface FeaturedProfilesProps {
  profiles: FeaturedProfile[];
  demoImages: string[];
}

export interface FloatingActionButtonsProps {
  className?: string;
}

// API Response Types

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    pageSize: number;
    pageCount: number;
    total: number;
  };
}
