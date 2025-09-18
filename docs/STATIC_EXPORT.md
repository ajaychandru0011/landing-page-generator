# Static Export Guide

This guide explains how to use the Landing Page Generator with static export, which allows you to host your landing pages on platforms that don't support server-side rendering (like GitHub Pages).

## Understanding Static Export

When using static export (`output: "export"` in Next.js config), your site is pre-rendered into static HTML files without requiring a Node.js server. This means:

1. All pages must be pre-rendered at build time
2. API routes cannot be used directly (they require a server)
3. Dynamic server-side functionality is not available

## How We Handle API Routes in Static Export

To make the Landing Page Generator work with static export, we've implemented a client-side API strategy:

1. **External API**: All API calls are redirected to an external API server at `https://toolstaging.maakeetoo.com`
2. **Client-side Fetching**: Components use client-side API utilities to fetch data from the external API
3. **Fallback Mechanisms**: For cases where the API is unavailable, we provide fallback data

## Important: No API Routes in Static Export

For static export to work properly, the `/app/api` directory should not be included in the build. All API calls should be made client-side using the utilities in `/app/utils/api-client.js`.

If you're deploying with static export, you should:

1. Temporarily move the `/app/api` directory out of the build path before building
2. Use only client-side API calls in your components

## Using the Landing Page Generator with Static Export

### Configuration

The project is already configured for static export. In `next.config.mjs`, you'll see:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
};

export default nextConfig;
```

### Building for Static Export

To build your site for static export:

```bash
# Temporarily move API directory (optional if you're using client-side API calls only)
mv app/api app/api-backup

# Build the site
npm run build

# Restore API directory if needed
mv app/api-backup app/api
```

This will generate a static version of your site in the `out` directory, which you can deploy to any static hosting service.

### Limitations in Static Export Mode

When using static export, be aware of these limitations:

1. **Form Submissions**: Contact forms will submit to the external API instead of a local endpoint
2. **Search Functionality**: Search features will query the external API
3. **Live Preview Tool**: Some features of the live preview tool are limited:
   - "Load from URL" is disabled
   - API-dependent features may have reduced functionality

### Client-side API Utilities

For developers extending the project, we've provided client-side API utilities in `app/utils/api-client.js`:

```javascript
// Example of using client-side API utilities
import { searchApps } from "../../utils/api-client";

// In your component
const handleSearch = async (query) => {
  const results = await searchApps(query);
  // Process results...
};
```

## Deployment Options

### GitHub Pages

1. Build your site:

   ```bash
   npm run build
   ```

2. Deploy the `out` directory to GitHub Pages:
   ```bash
   # If using gh-pages package
   npx gh-pages -d out
   ```

### Netlify/Vercel

Both Netlify and Vercel support static exports from Next.js:

1. Set the build command to `npm run build`
2. Set the publish directory to `out`

### Other Static Hosting

You can deploy the `out` directory to any static hosting service, including:

- AWS S3 + CloudFront
- Firebase Hosting
- Surge.sh
- Cloudflare Pages

## Customizing the External API

If you want to use your own API server instead of `https://toolstaging.maakeetoo.com`:

1. Update the `API_BASE_URL` in `app/utils/api-config.js`:

   ```javascript
   export const API_BASE_URL = "https://your-api-server.com";
   ```

2. Ensure your API server implements the same endpoints:
   - `/api/app-search`
   - `/api/leads`
   - `/api/load-landing-def`
   - `/api/list-landing-defs`

## Switching Between Development and Production

For development, you might want to use local API routes instead of the external API:

1. Update `next.config.mjs` to remove static export:

   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     // Remove output: "export" for development
   };

   export default nextConfig;
   ```

2. Run the development server:

   ```bash
   npm run dev
   ```

3. Before deploying, restore static export:

   ```javascript
   /** @type {import('next').NextConfig} */
   const nextConfig = {
     output: "export",
   };

   export default nextConfig;
   ```
