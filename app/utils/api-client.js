"use client";

import { API_BASE_URL, API_ENDPOINTS, getApiUrl } from "./api-config";

/**
 * Client-side API utilities for fetching data from external API
 * These functions are used in statically exported pages
 */

// Search for apps
export async function searchApps(query) {
  try {
    const url = getApiUrl(API_ENDPOINTS.APP_SEARCH, { q: query });
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error searching apps:", error);
    // Return mock data as fallback
    return {
      results: [
        {
          id: "1",
          name: "Instagram",
          developer: "Meta Platforms, Inc.",
          category: "Social Networking",
          icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/10/51/33/105133e3-06be-e4e5-1121-f243ad6f2c8f/Prod-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
          rating: 4.7,
          downloads: "1B+",
        },
      ],
    };
  }
}

// Submit lead form
export async function submitLeadForm(formData) {
  try {
    const url = getApiUrl(API_ENDPOINTS.LEADS);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || `API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error submitting form:", error);
    throw error;
  }
}

// Load landing definition
export async function loadLandingDef(slug) {
  try {
    const url = getApiUrl(API_ENDPOINTS.LOAD_LANDING_DEF, { slug });
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error(`Error loading landing definition for slug: ${slug}`, error);
    throw error;
  }
}

// List landing definitions
export async function listLandingDefs() {
  try {
    const url = getApiUrl(API_ENDPOINTS.LIST_LANDING_DEFS);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error listing landing definitions:", error);
    throw error;
  }
}
