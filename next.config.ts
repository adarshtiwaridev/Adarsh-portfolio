import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Old public URLs that are live today and may be linked from job portals or cached by social previews.
  async redirects() {
    return [
      { source: "/Adarsh_Nextjs.pdf", destination: "/Adarsh_Resume.pdf", permanent: true },
      { source: "/image/Hero/Hero.png", destination: "/og.png", permanent: true },
      {
        source: "/certifications/:name(ibm|gnb|postman|tata-forage|deloitte-forage).png",
        destination: "/certifications/:name.webp",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
