/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // GitHub Pages serves this project from /Si rather than the domain root.
  basePath: '/Si',
  // Export each route as a directory with index.html for GitHub Pages.
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
