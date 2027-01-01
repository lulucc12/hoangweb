import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
  async redirects() {
    return [
      // URL cũ/thừa Google đã phát hiện: đưa về trang chuẩn thay vì 404
      // để không lãng phí lượt thu thập và giữ tín hiệu liên kết.
      { source: '/blog/blog', destination: '/blog', permanent: true },
      { source: '/lien-he', destination: '/contact', permanent: true },
      { source: '/dich-vu', destination: '/services', permanent: true },
      { source: '/dich-vu/khang-nghi-facebook', destination: '/services/facebook-dinh-chi-180-ngay', permanent: true },
      { source: '/dich-vu/:path*', destination: '/services/:path*', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};

export default nextConfig;