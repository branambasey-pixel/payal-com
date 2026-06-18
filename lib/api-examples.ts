/**
 * API Integration Examples
 * 
 * This file contains example functions showing how to integrate with Strapi CMS.
 * Use these as templates for your own API calls.
 */

import axios from "axios";

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN;

const apiClient = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    Authorization: `Bearer ${STRAPI_TOKEN}`,
    "Content-Type": "application/json",
  },
});

// Example: Fetch with pagination
export async function fetchWithPagination(
  endpoint: string,
  page = 1,
  pageSize = 10
) {
  try {
    const response = await apiClient.get(endpoint, {
      params: {
        pagination: {
          page,
          pageSize,
        },
      },
    });
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}

// Example: Search/filter data
export async function searchProfiles(query: string) {
  try {
    const response = await apiClient.get("/featured-profiles", {
      params: {
        filters: {
          name: {
            $containsi: query,
          },
        },
        populate: "image",
      },
    });
    return response.data.data;
  } catch (error) {
    console.error("Error searching profiles:", error);
    throw error;
  }
}

// Example: Create new entry (if needed for contact form)
export async function submitContactForm(formData: {
  name: string;
  email: string;
  message: string;
  phone?: string;
}) {
  try {
    const response = await apiClient.post("/contact-submissions", {
      data: formData,
    });
    return response.data;
  } catch (error) {
    console.error("Error submitting contact form:", error);
    throw error;
  }
}

// Example: Fetch with multiple relations
export async function getFullHomePageData() {
  try {
    const [homePage, highlights, profiles] = await Promise.all([
      apiClient.get("/home-pages", {
        populate: "*",
      }),
      apiClient.get("/highlights", {
        populate: "image",
        sort: "sort_order:asc",
      }),
      apiClient.get("/featured-profiles", {
        populate: "image",
        filters: { featured: true },
        sort: "sort_order:asc",
      }),
    ]);

    return {
      homePage: homePage.data.data,
      highlights: highlights.data.data,
      profiles: profiles.data.data,
    };
  } catch (error) {
    console.error("Error fetching homepage data:", error);
    throw error;
  }
}

// Example: Error handling wrapper
export async function safeFetch<T>(
  fn: () => Promise<T>
): Promise<{ success: boolean; data?: T; error?: string }> {
  try {
    const data = await fn();
    return { success: true, data };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("API Error:", message);
    return { success: false, error: message };
  }
}

// Example: Image upload (if needed)
export async function uploadImage(file: File, collectionName: string) {
  const formData = new FormData();
  formData.append("files", file);
  formData.append("ref", collectionName);

  try {
    const response = await axios.post(`${STRAPI_URL}/api/upload`, formData, {
      headers: {
        Authorization: `Bearer ${STRAPI_TOKEN}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
}

// Example: Get single item by ID
export async function getProfileById(id: number) {
  try {
    const response = await apiClient.get(`/featured-profiles/${id}`, {
      populate: "image",
    });
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching profile ${id}:`, error);
    throw error;
  }
}

// Example: Sort and filter complex query
export async function getFilteredProfiles(filters: {
  featured?: boolean;
  sortBy?: "name" | "sort_order" | "createdAt";
  sortOrder?: "asc" | "desc";
  limit?: number;
}) {
  try {
    const response = await apiClient.get("/featured-profiles", {
      params: {
        filters: {
          ...(typeof filters.featured !== "undefined" && {
            featured: filters.featured,
          }),
        },
        sort: `${filters.sortBy || "sort_order"}:${filters.sortOrder || "asc"}`,
        pagination: {
          limit: filters.limit || 15,
        },
        populate: "image",
      },
    });
    return response.data.data;
  } catch (error) {
    console.error("Error fetching filtered profiles:", error);
    throw error;
  }
}

// Example: Real-time data synchronization
export async function pollForUpdates(
  endpoint: string,
  interval = 60000,
  onUpdate: (data: any) => void
) {
  const interval_id = setInterval(async () => {
    try {
      const response = await apiClient.get(endpoint);
      onUpdate(response.data.data);
    } catch (error) {
      console.error("Error polling endpoint:", error);
    }
  }, interval);

  return () => clearInterval(interval_id);
}

// Example: Batch operations
export async function updateMultipleProfiles(
  updates: Array<{ id: number; data: Record<string, unknown> }>
) {
  try {
    const promises = updates.map(({ id, data }) =>
      apiClient.put(`/featured-profiles/${id}`, { data })
    );
    return await Promise.all(promises);
  } catch (error) {
    console.error("Error updating profiles:", error);
    throw error;
  }
}
