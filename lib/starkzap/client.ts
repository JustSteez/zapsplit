import { StarkZap } from "starkzap"

// Singleton SDK instance — one per session, not per render
let _sdk: StarkZap | null = null

export function getStarkZap(): StarkZap {
  if (!_sdk) {
    _sdk = new StarkZap({
      network: (process.env.NEXT_PUBLIC_STARKNET_NETWORK as "mainnet" | "sepolia") ?? "sepolia",
      paymaster: {
        // Proxied through our API to keep the key server-side
        nodeUrl: "/api/paymaster",
      },
    })
  }
  return _sdk
}
