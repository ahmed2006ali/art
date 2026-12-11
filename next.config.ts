import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "blogger.googleusercontent.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/waterfalls-fountains", destination: "/services", permanent: true },
      // old Blogger URLs
      { source: "/p/waterfalls-and-fountains-design.html", destination: "/services", permanent: true },
      { source: "/p/landscape-decoration-company.html", destination: "/", permanent: true },
    ];
  },
};
export default nextConfig;
