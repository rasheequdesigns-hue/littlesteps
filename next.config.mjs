/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Gallery images are served from the Trae image service.
    remotePatterns: [
      { protocol: "https", hostname: "coresg-normal.trae.ai" },
    ],
  },
};

export default nextConfig;
