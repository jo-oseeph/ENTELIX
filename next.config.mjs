/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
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
