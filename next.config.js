/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    // !! WARN !!
    // Dangerously allow production builds to successfully complete even if
    // your project has type errors.
    ignoreBuildErrors: true,
  },
  // Use a different output directory
  distDir: 'build-output',
  // Disable webpack profiling to avoid EPERM errors
  webpack: (config, { dev }) => {
    if (!dev) {
      config.devtool = false;
      // Disable source maps and other features that might cause EPERM errors
      config.optimization = {
        ...config.optimization,
        minimize: true,
      };
    }
    return config;
  },
}

module.exports = nextConfig
