/** @type {import('next').NextConfig} */
const basePath = "/alternative";

const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    unoptimized: true
  }
};

export default nextConfig;
