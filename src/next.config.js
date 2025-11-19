// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/', // Ketika user mengakses root path
        destination: '/home', // Arahkan ke /home
        permanent: true, // Gunakan permanent: true untuk 308 redirect (disarankan untuk SEO)
      },
    ];
  },
};

module.exports = nextConfig;