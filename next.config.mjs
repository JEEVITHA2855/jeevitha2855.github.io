/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'export', // Outputs static HTML/CSS/JS files
  images: {
    unoptimized: true, // 👈 REQUIRED: Disables server-side optimization so the build succeeds
    remotePatterns: [
      { protocol: "https", hostname: "://pexels.com" },
      { protocol: "https", hostname: "cdn.jsdelivr.net" },
    ],
  },
};

export default nextConfig;
