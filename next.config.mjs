/** @type {import('next').NextConfig} */
const nextConfig = {
  // Cloudflare Pages serves static files. Keep local Next.js server builds available.
  output: process.env.CF_PAGES === "1" ? "export" : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
