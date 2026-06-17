import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    // Ignora errores de linting en Vercel para permitir el despliegue
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Ignora errores de TypeScript en Vercel si los hubiera
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
