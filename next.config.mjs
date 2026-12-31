/** @type {import('next').NextConfig} */
const nextConfig = {
  // Export static files on Cloudflare while keeping local next start available.
  output: process.env.CF_PAGES === "1" || process.env.WORKERS_CI === "1"
    ? "export"
    : undefined,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
