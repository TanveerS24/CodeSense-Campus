const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
require('dotenv').config();

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '',
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || '',
    NEXT_PUBLIC_API_GATEWAY_URL: process.env.NEXT_PUBLIC_API_GATEWAY_URL || 'http://localhost:4000',
  },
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
