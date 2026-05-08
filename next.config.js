/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Ensure we can use Framer Motion properly
  transpilePackages: ['framer-motion'],
};

export default nextConfig;
