/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/graphic-design",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/cloud-solutions",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/website-management",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/pricing",
        destination: "/contact",
        permanent: true,
      },
      {
        source: "/software-development",
        destination: "/services",
        permanent: true,
      },
      {
        source: "/web-development",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
