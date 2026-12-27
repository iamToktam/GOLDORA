/** @type {import('next').NextConfig} */
const isStaticExport = process.env.NEXT_STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  reactStrictMode: true,
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  ...(isStaticExport
    ? {
        output: "export",
        basePath,
        trailingSlash: true,
        images: {
          loader: "custom",
          loaderFile: "./image-loader.js",
        },
      }
    : {}),
};

export default nextConfig;
