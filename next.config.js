/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    domains: ['img.shields.io', 'komarev.com'],
  },
}

module.exports = nextConfig 