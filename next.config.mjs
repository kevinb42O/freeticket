/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  env: {
    FREETICKET_DEMO: process.env.FREETICKET_DEMO ?? '0',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
