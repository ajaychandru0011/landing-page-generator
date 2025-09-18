import { NextResponse } from 'next/server';
import { API_BASE_URL } from './app/utils/api-config';

// This middleware will handle API requests by redirecting them to the external API
export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Check if this is an API route
  if (pathname.startsWith('/api/')) {
    // Redirect to the external API
    const url = new URL(pathname, API_BASE_URL);
    
    // Copy all search params
    request.nextUrl.searchParams.forEach((value, key) => {
      url.searchParams.append(key, value);
    });
    
    return NextResponse.rewrite(url);
  }
  
  // For non-API routes, continue with normal processing
  return NextResponse.next();
}

// Configure which paths this middleware will run on
export const config = {
  matcher: ['/api/:path*'],
};
