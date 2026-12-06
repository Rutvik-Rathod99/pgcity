/** @type {import('next').NextConfig} */
const nextConfig = {
  transpilePackages: ['@pgcity/shared'],
  experimental: {
    serverComponentsExternalPackages: ['pg'],
  },
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/500',
        destination: '/server-error',
      },
    ];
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
