import type { NextConfig } from "next";

/**
 * ERR_BLOCKED_BY_RESPONSE is caused by cross-origin isolation headers on the
 * opening document. When a page sends `Cross-Origin-Embedder-Policy:
 * require-corp` or a restrictive `Cross-Origin-Opener-Policy`, Chromium
 * refuses the cross-origin navigation it triggers — which is exactly what
 * happens when a WhatsApp button opens wa.me and WhatsApp redirects it to
 * api.whatsapp.com.
 *
 * This site must therefore never impose COOP/COEP. Declaring `unsafe-none`
 * explicitly pins that intent so no accidental isolation can break the
 * WhatsApp and Instagram buttons.
 */
const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Cross-Origin-Opener-Policy", value: "unsafe-none" },
          { key: "Cross-Origin-Embedder-Policy", value: "unsafe-none" },
        ],
      },
    ];
  },
};

export default nextConfig;
