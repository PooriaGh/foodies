/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname:
          'maxschwarzmueller-nextjs-demo-users-image.s3.ir-thr-at1.arvanstorage.ir',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

module.exports = nextConfig;
