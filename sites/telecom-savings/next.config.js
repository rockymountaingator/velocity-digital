/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  env: {
    NEXT_PUBLIC_SITE_NAME: 'Telecom Savings Calculator',
    NEXT_PUBLIC_SITE_URL: 'https://telecomsavingscalc.com'
  }
};

module.exports = nextConfig;
