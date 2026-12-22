/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        destination: 'https://hugopanghutechnology.world/',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
