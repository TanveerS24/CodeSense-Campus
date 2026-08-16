/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: [
    '@codesense/ui',
    '@codesense/design-system',
    '@codesense/auth',
    '@codesense/api-client',
    '@codesense/types',
    '@codesense/utils',
    '@codesense/validation',
  ],
  images: {
    domains: ['images.unsplash.com', 'lh3.googleusercontent.com'],
  },
};

module.exports = nextConfig;
