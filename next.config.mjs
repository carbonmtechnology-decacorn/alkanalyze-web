/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Local development hosts; optionally allow one named LAN host.
  // Additional hosts can be supplied with CARBONM_DEV_ORIGIN at runtime.
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    ...(process.env.CARBONM_DEV_ORIGIN ? [process.env.CARBONM_DEV_ORIGIN] : []),
  ],
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    return [
      {
        source: "/technology/alkanalyze",
        destination: "/technology/yieldboost",
        permanent: true,
      },
      { source: "/pathways/p2p", destination: "/pathways/p2naphtha", permanent: true },
      { source: "/pilot", destination: "/about", permanent: true },
      {
        source: "/technology/oleum-v1",
        destination: "/technology/magnet",
        permanent: true,
      },
    ];
  },
};
export default nextConfig;
