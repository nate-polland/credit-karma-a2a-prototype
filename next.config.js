/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for hosting on a file server (no Node): npm run build:static
  // BASE_PATH set in CI for GitHub Pages (e.g. /repo-name)
  ...(process.env.BUILD_STATIC === "1"
    ? {
        output: "export",
        ...(process.env.BASE_PATH ? { basePath: process.env.BASE_PATH } : {}),
      }
    : {}),
};
module.exports = nextConfig;
