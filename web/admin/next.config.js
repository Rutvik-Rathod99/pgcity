/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@pgcity/shared'],
  experimental: {
    serverComponentsExternalPackages: ['pg'],
  },
  images: {
    unoptimized: true,
  },
  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = [
        ...(config.externals || []),
        { pg: 'commonjs pg', 'pg-native': 'commonjs pg-native' },
      ];
    }
    return config;
  },
};

module.exports = nextConfig;
