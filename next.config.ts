import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100 % statique (dossier `out/`), servi tel quel par Netlify.
  // Cache Components / Partial Prefetching ne sont pas compatibles avec l'export statique.
  output: "export",
  // /enveloppes/tech/ → enveloppes/tech/index.html : marche partout sans règle de réécriture.
  trailingSlash: true,
  images: {
    // Pas de serveur d'optimisation d'images en export statique.
    unoptimized: true,
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
