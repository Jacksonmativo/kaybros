/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  trailingSlash: false,
  devIndicators: false,
  experimental: {
    agentUpgrade: 'security',
  },
}
export default nextConfig
