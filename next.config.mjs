/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ['image/avif', 'image/webp'] },
  // Keep old hovernest.com URLs (and any ads pointing at them) working.
  async redirects() {
    return [
      { source: '/internships', destination: '/internship', permanent: true },
      { source: '/pricing', destination: '/internship', permanent: true },
      { source: '/about', destination: '/company', permanent: true },
      { source: '/gallery', destination: '/company#gallery', permanent: true },
      { source: '/products', destination: '/technology#platforms', permanent: true },
      { source: '/contact', destination: '/partner', permanent: true },
      { source: '/blog', destination: '/journal/ai-flight-controllers', permanent: false },
      { source: '/blog/:slug', destination: '/journal/:slug', permanent: true },
      { source: '/journal', destination: '/journal/ai-flight-controllers', permanent: false },
    ];
  },
};
export default nextConfig;
