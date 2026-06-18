import axios, { AxiosInstance } from "axios";

const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const strapiToken = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

const strapiApi: AxiosInstance = axios.create({
  baseURL: `${strapiUrl}/api`,
  headers: {
    "Content-Type": "application/json",
    ...(strapiToken && { Authorization: `Bearer ${strapiToken}` }),
  },
});

export interface StrapiResponse<T> {
  data: T | T[];
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiImage {
  id: number;
  name: string;
  alternativeText?: string;
  caption?: string;
  width: number;
  height: number;
  formats?: {
    thumbnail?: { url: string; width: number; height: number };
    small?: { url: string; width: number; height: number };
    medium?: { url: string; width: number; height: number };
    large?: { url: string; width: number; height: number };
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider: string;
  provider_metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
}

export async function fetchFromStrapi<T>(
  endpoint: string,
  query?: Record<string, string | number | boolean>
): Promise<T> {
  try {
    const response = await strapiApi.get<StrapiResponse<T>>(endpoint, {
      params: query,
    });
    return Array.isArray(response.data.data)
      ? (response.data.data as T)
      : (response.data.data as T);
  } catch (error) {
    console.error(`Error fetching from Strapi ${endpoint}:`, error);
    throw error;
  }
}

export async function getHomePage() {
  return fetchFromStrapi("/home-pages", {
    populate: "*",
  });
}

export async function getHighlights() {
  return fetchFromStrapi("/highlights", {
    populate: "image",
    sort: "sort_order:asc",
  });
}

export async function getFeaturedProfiles() {
  return fetchFromStrapi("/featured-profiles", {
    populate: "image",
    filters: {
      featured: true,
    },
    sort: "sort_order:asc",
  });
}

export function getStrapiImageUrl(image: StrapiImage | null): string {
  if (!image) return "";
  
  const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
  
  if (image.url.startsWith("http")) {
    return image.url;
  }
  
  return `${baseUrl}${image.url}`;
}
