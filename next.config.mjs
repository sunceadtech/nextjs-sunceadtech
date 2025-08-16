/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // static HTML export
  images: {
    unoptimized: true, // Next.js image optimization disable for static export
  },
  trailingSlash: true, // optional: har route ke end me / add kare
  basePath: '', // agar subfolder me deploy kar rahe ho to path yaha set karo
};

export default nextConfig;
