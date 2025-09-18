/**
 * API configuration for the landing page generator
 * This file contains configuration for both development and production environments
 */

// Base URL for the external API
export const API_BASE_URL = "https://toolstaging.maakeetoo.com";

// API endpoints
export const API_ENDPOINTS = {
  APP_SEARCH: "/api/app-search",
  LEADS: "/api/leads",
  LOAD_LANDING_DEF: "/api/load-landing-def",
  LIST_LANDING_DEFS: "/api/list-landing-defs",
};

// Helper function to get the full API URL
export function getApiUrl(endpoint, params = {}) {
  const url = new URL(API_BASE_URL + endpoint);

  // Add query parameters
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      url.searchParams.append(key, value);
    }
  });

  return url.toString();
}
