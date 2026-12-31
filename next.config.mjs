/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
      },
    ],
    qualities: [75, 85, 90],    
    // 2560 and 3840 keep full-width images sharp on Retina and ultrawide screens
    deviceSizes: [640, 828, 1200, 1920, 2560, 3840],
    imageSizes: [64, 128, 256],
    minimumCacheTTL: 2678400, // 31 days, mainly saves writes and transformations
  },
};

export default nextConfig;
