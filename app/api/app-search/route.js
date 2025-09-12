/**
 * API route for searching apps
 * This is a mock implementation that returns example data
 * In a production environment, you would connect to a real API or database
 */

export async function GET(request) {
  // Get the search query from URL parameters
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.toLowerCase() || "";

  // If no query, return empty results
  if (!query) {
    return Response.json({ results: [] });
  }

  // Simulate API latency
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Mock database of apps - in a real application this would come from a database or external API
  const appDatabase = [
    {
      id: "1",
      name: "Instagram",
      developer: "Meta Platforms, Inc.",
      category: "Social Networking",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/10/51/33/105133e3-06be-e4e5-1121-f243ad6f2c8f/Prod-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/instagram/id389801252",
      rating: 4.7,
      downloads: "1B+",
      price: "Free",
    },
    {
      id: "2",
      name: "Spotify: Music and Podcasts",
      developer: "Spotify AB",
      category: "Music",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/a4/66/37/a466374f-6d40-ea48-7530-0e8496b2d94c/AppIcon-1x_U007emarketing-0-7-0-0-85-220-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/spotify-music-and-podcasts/id324684580",
      rating: 4.8,
      downloads: "500M+",
      price: "Free",
    },
    {
      id: "3",
      name: "TikTok",
      developer: "TikTok Pte. Ltd.",
      category: "Entertainment",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/4d/7d/b5/4d7db5ca-2283-123b-e9fc-53d5d022a3f8/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/tiktok/id835599320",
      rating: 4.8,
      downloads: "1B+",
      price: "Free",
    },
    {
      id: "4",
      name: "YouTube",
      developer: "Google LLC",
      category: "Entertainment",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/71/26/90/71269026-261b-e2b7-6bf8-48404b076520/logo_youtube_color-0-1x_U007emarketing-0-7-0-0-85-220.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/youtube-watch-listen-stream/id544007664",
      rating: 4.7,
      downloads: "5B+",
      price: "Free",
    },
    {
      id: "5",
      name: "WhatsApp Messenger",
      developer: "WhatsApp Inc.",
      category: "Social Networking",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/cf/9b/da/cf9bda47-85c3-5d93-d3ea-70c6df90d731/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/whatsapp-messenger/id310633997",
      rating: 4.8,
      downloads: "5B+",
      price: "Free",
    },
    {
      id: "6",
      name: "Twitter",
      developer: "Twitter, Inc.",
      category: "Social Networking",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/d0/66/17/d0661777-66c7-c9d7-3e0e-2a568029d483/ProductionAppIcon-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/twitter/id333903271",
      rating: 4.6,
      downloads: "500M+",
      price: "Free",
    },
    {
      id: "7",
      name: "Facebook",
      developer: "Meta Platforms, Inc.",
      category: "Social Networking",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/8e/fd/cc/8efdcc29-62c4-e672-fbfa-c3094140a015/Icon-Production-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/facebook/id284882215",
      rating: 4.0,
      downloads: "5B+",
      price: "Free",
    },
    {
      id: "8",
      name: "Snapchat",
      developer: "Snap, Inc.",
      category: "Social Networking",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/6c/43/dd/6c43dd9b-25b3-eeaa-3d9e-329ce2617206/AppIcon-1x_U007emarketing-0-7-0-0-0-85-220-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/snapchat/id447188370",
      rating: 4.1,
      downloads: "1B+",
      price: "Free",
    },
    {
      id: "9",
      name: "Uber",
      developer: "Uber Technologies, Inc.",
      category: "Travel",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple126/v4/dd/f0/36/ddf0369d-1c78-752a-deef-59aa0c37f08a/AppIcon-0-1x_U007emarketing-0-7-0-85-220.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/uber/id368677368",
      rating: 4.8,
      downloads: "500M+",
      price: "Free",
    },
    {
      id: "10",
      name: "Google Maps",
      developer: "Google LLC",
      category: "Navigation",
      icon: "https://is1-ssl.mzstatic.com/image/thumb/Purple116/v4/4c/a8/b6/4ca8b609-da4f-4f15-9fbb-414086d53a8a/logo_maps_ios_color-0-0-1x_U007emarketing-0-0-0-6-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
      url: "https://apps.apple.com/us/app/google-maps/id585027354",
      rating: 4.7,
      downloads: "5B+",
      price: "Free",
    },
  ];

  // Filter apps based on search query
  const results = appDatabase.filter((app) => {
    const nameMatch = app.name.toLowerCase().includes(query);
    const developerMatch = app.developer.toLowerCase().includes(query);
    const categoryMatch = app.category.toLowerCase().includes(query);
    return nameMatch || developerMatch || categoryMatch;
  });

  // Return the filtered results
  return Response.json({ results });
}
