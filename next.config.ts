import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export para hospedagem no GitHub Pages (guilhermepatrick.github.io, raiz)
  output: "export",
  images: { unoptimized: true },
  // garante index.html por rota (404, etc.) no Pages
  trailingSlash: true,
};

export default nextConfig;
