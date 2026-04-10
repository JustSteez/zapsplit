"use client"

import { OnboardStrategy, ArgentXV050Preset } from "starkzap"
import { getStarkZap } from "./client"

export type ZapWallet = Awaited<ReturnType<typeof connectWallet>>["wallet"]

export async function connectWallet(
  privyAccessToken: string,
  walletId: string,
  publicKey: string
) {
  const sdk = getStarkZap()

  const { wallet } = await sdk.onboard({
    strategy: OnboardStrategy.Privy,
    accountPreset: ArgentXV050Preset,
    deploy: "if_needed",
    feeMode: "sponsored",
    privy: {
      resolve: async () => ({
        walletId,
        publicKey,
        serverUrl: "/api/wallet/sign",
        accessToken: privyAccessToken,
      }),
    },
  })

  return { wallet }
}
