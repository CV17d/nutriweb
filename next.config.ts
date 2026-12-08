import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Mantén las configuraciones que ya tengas aquí...
  serverExternalPackages: ["pg"],
  images: {
    // Las imágenes subidas desde el panel viven en Supabase Storage. Al pasarlas por el
    // optimizador de Next (Lambda + CloudFront en AWS), Supabase entrega cada archivo
    // una sola vez y los visitantes reciben versiones redimensionadas y cacheadas.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
    formats: ["image/webp"],
    // Los archivos se suben con nombre UUID y nunca se sobrescriben: se pueden cachear mucho tiempo.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;
