/** @type {import("next").NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  devIndicators: false,
  // Endereços antigos do guia principal (antes o guia era só para quem mora no Brasil).
  async redirects() {
    return [
      { source: "/en/blog/how-to-find-remote-jobs-in-brazil", destination: "/en/blog/how-to-find-remote-jobs", permanent: true },
      { source: "/es/blog/como-encontrar-empleo-remoto-en-brasil", destination: "/es/blog/como-encontrar-empleo-remoto", permanent: true },
    ];
  },
};

export default nextConfig;
