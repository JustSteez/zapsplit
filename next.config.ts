import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  turbopack: {
    // Fix "multiple lockfiles" warning — point to this repo's root
    root: path.resolve(__dirname),
  },

  // Allow Starkzap / starknet.js ESM packages to be bundled
  serverExternalPackages: ["starknet", "starkzap", "@fatsolutions/tongo-sdk"],

  // Security headers — applied to all routes
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // unsafe-eval required by starknet.js WASM; remove when upstream fixes it
              "script-src 'self' 'unsafe-eval' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' data: https://fonts.gstatic.com",
              "img-src 'self' data: https: blob:",
              "connect-src 'self' https://*.privy.io wss://*.privy.io https://starknet.paymaster.avnu.fi https://*.starknet.io https://free-rpc.nethermind.io https://api.avnu.fi https://sepolia.api.avnu.fi",
              "frame-src https://*.privy.io",
              "object-src 'none'",
              "base-uri 'self'",
            ].join("; "),
          },
        ],
      },
    ]
  },

  // Required for crypto libs used by starknet.js
  webpack(config) {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
      crypto: false,
    }
    return config
  },
}

export default nextConfig
