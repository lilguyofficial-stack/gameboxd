/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { appDir: true },
  images: {
    domains: [
      'images.unsplash.com',
      // add your-supabase-bucket-id.supabase.co
    ],
  },
};
module.exports = nextConfig;
