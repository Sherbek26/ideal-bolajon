/** @type {import('next').NextConfig} */
// GITHUB_PAGES=1 bo'lsa: statik sayt (out/), manzil /ideal-bolajon/ ostida
const pages = process.env.GITHUB_PAGES === '1';
const base = process.env.PAGES_BASE_PATH ?? '/ideal-bolajon';
const nextConfig = {
  reactStrictMode: true,
  ...(pages ? { output: 'export', basePath: base, trailingSlash: true, images: { unoptimized: true }, env: { NEXT_PUBLIC_ASSET_BASE: `${base}/` } } : {})
};
export default nextConfig;
