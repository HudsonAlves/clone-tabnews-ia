/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // O CSS do site é pequeno (< 1 KB): embuti-lo no HTML elimina a
    // requisição extra que bloqueava a primeira renderização.
    inlineCss: true,
  },
};

export default nextConfig;
