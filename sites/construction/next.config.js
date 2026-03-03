/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  env: {
    NEXT_PUBLIC_SITE_NAME: 'Construction Calculator',
    NEXT_PUBLIC_SITE_URL: 'https://constructioncalculator.net'
  }
};

module.exports = nextConfig;
