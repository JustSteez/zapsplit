import type { NextConfig } from "next"
import path from "path"

const nextConfig: NextConfig = {
  turbopack: {
    // Fix "multiple lockfiles" warning — point to this repo's root
    root: path.resolve(__dirname),
  },

  // Allow Starkzap / starknet.js ESM packages to be bundled
  serverExternalPackages: ["starknet", "starkzap", "@fatsolutions/tongo-sdk"],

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
