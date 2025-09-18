# Deployment Guide

This guide explains how to deploy the Landing Page Generator system in different environments.

## Deployment Options

The Landing Page Generator can be deployed in two ways:

1. **Server-side Rendering** (Recommended for full functionality)
2. **Static Export** (For simple hosting without server requirements)

## Server-side Rendering Deployment

For full functionality, including the live preview tool and API routes, deploy using server-side rendering:

### Deployment Steps

1. Ensure your `next.config.mjs` does NOT have `output: "export"` set:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server-side rendering configuration
};

export default nextConfig;
```

2. Deploy to a hosting platform that supports Next.js server-side rendering:
   - Vercel (recommended)
   - Netlify
   - AWS Amplify
   - Any Node.js hosting environment

### Benefits

- Full functionality of all features
- API routes work properly
- Live preview tool with all features enabled
- Form submissions work

## Static Export Deployment

For simple hosting without server requirements (e.g., GitHub Pages), use static export:

### Deployment Steps

1. Temporarily move API routes out of the build process:

```bash
# Backup API routes
mkdir -p temp_backup
cp -r app/api temp_backup/

# Remove API routes for build
rm -rf app/api

# Update next.config.mjs
```

2. Set your `next.config.mjs` to use static export:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
```

3. Build the project:

```bash
npm run build
```

4. Deploy the `out` directory to your static hosting provider

5. After deployment, restore the API routes:

```bash
# Restore API routes
cp -r temp_backup/api app/
rm -rf temp_backup
```

### Limitations of Static Export

When using static export, the following limitations apply:

1. **API Routes**: All API routes are disabled
2. **Form Submissions**: Contact forms won't work (consider using a third-party form service)
3. **Live Preview Tool**: Limited functionality:
   - "Load from URL" feature is disabled
   - API-dependent features won't work

### Workarounds for Static Export

For form submissions in static export mode, consider these alternatives:

1. Use a third-party form service like Formspree or Netlify Forms
2. Use client-side form submission to a separate API endpoint
3. Use email mailto: links for simple contact options

## Development vs. Production Configuration

For development, you may want to use server-side rendering even if you plan to deploy as a static export:

1. During development, use:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // No output: "export" for development
};

export default nextConfig;
```

2. For production build, switch to:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
```

This allows you to use all features during development while still being able to deploy as a static site.
