import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Cabeçalhos de proteção: evitam que o site seja embutido em outro e que arquivos sejam lidos com o tipo errado.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  // O indicador de desenvolvimento cobre a navegação inferior no celular.
  devIndicators: false,
  experimental: {
    serverActions: {
      // A importação envia o CSV (até 1 MB) para o servidor; sobra folga para o envelope.
      bodySizeLimit: "2mb",
    },
  },
};

export default nextConfig;
