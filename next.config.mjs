/** @type {import('next').NextConfig} */
// 部署到 GitHub Pages（项目站，子路径 /rheuma-doctor-demo/）：静态导出 + basePath。
const repo = "rheuma-doctor-demo";
const isPages = process.env.DEPLOY_TARGET === "pages";

const nextConfig = {
  reactStrictMode: true,
  output: "export", // 纯静态导出到 out/
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: isPages ? `/${repo}` : "",
  assetPrefix: isPages ? `/${repo}/` : "",
};

export default nextConfig;
