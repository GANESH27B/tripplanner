import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_GOOGLE_MAPS_API_KEY: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID: process.env.NEXT_PUBLIC_GOOGLE_MAPS_MAP_ID,
    // This is a workaround to check for the existence of the Gemini API key on the client.
    NEXT_PUBLIC_GEMINI_API_KEY_CHECK: process.env.GEMINI_API_KEY ? 'true' : '',
  },
  devIndicators: {
    buildActivity: false,
  },
  // The following is required for the app to run in a web-based IDE
  // The `allowedOrigins` is required for Turbopack to work properly
  experimental: {
    allowedOrigins: ['*'],
  },
};

export default nextConfig;
