/** Static export: `npm run build` creates the `out/` folder you can upload to Vercel, Netlify, Hostinger or any host. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
