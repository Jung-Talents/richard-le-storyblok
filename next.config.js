/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      "a.storyblok.com",
      "a2.storyblok.com", // Alternative Storyblok CDN
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'ALLOWALL',
          },
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://app.storyblok.com https://*.storyblok.com",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
