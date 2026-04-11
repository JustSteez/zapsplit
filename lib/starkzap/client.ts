"use client"

import { StarkZap } from "starkzap"

// Singleton SDK instance — one per browser session, not per render
let _sdk: StarkZap | null = null

export function getStarkZap(): StarkZap {
  if (typeof window === "undefined") {
    throw new Error("getStarkZap() must only be called in a browser context")
  }
  if (!_sdk) {
    _sdk = new StarkZap({
      network: (process.env.NEXT_PUBLIC_STARKNET_NETWORK as "mainnet" | "sepolia") ?? "mainnet",
      paymaster: {
        // Proxied through /api/paymaster to keep the AVNU key server-side
        nodeUrl: "/api/paymaster",
      },
    })
  }
  return _sdk
}
