/** @type {import('next').NextConfig} */
const nextConfig = {
  // For Cloudflare Pages, we need to use static export
  output: "standalone",
  // Disable image optimization since it's not supported in static export
  images: {
    unoptimized: true,
  },
  // Ensure trailing slashes for proper static file serving
  trailingSlash: true,
};

export default nextConfig;
