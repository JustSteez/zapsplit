"use client"

import { TongoConfidential, Amount, getPresets, fromAddress } from "starkzap"
import type { ConfidentialRecipient } from "starkzap"
import type { ZapWallet } from "./wallets"

const TONGO_CONTRACT = process.env.NEXT_PUBLIC_TONGO_CONTRACT ?? "0x0"

export function createConfidential(privateKey: string, wallet: ZapWallet) {
  return new TongoConfidential({
    privateKey,
    contractAddress: fromAddress(TONGO_CONTRACT),
    provider: wallet.getProvider(),
  })
}

export async function confidentialSend(
  wallet: ZapWallet,
  confidential: TongoConfidential,
  recipient: ConfidentialRecipient,
  amountUsd: string
) {
  const chainId = wallet.getChainId()
  const presets = getPresets(chainId)
  const token = presets.USDC ?? presets.STRK

  const tx = await wallet
    .tx()
    .confidentialTransfer(confidential, {
      amount: Amount.parse(amountUsd, token),
      to: recipient,
      sender: wallet.address,
    })
    .send()

  return tx
}

export async function confidentialFund(
  wallet: ZapWallet,
  confidential: TongoConfidential,
  amountUsd: string
) {
  const chainId = wallet.getChainId()
  const presets = getPresets(chainId)
  const token = presets.USDC ?? presets.STRK

  const tx = await wallet
    .tx()
    .confidentialFund(confidential, {
      amount: Amount.parse(amountUsd, token),
      sender: wallet.address,
    })
    .send()

  return tx
}

export async function confidentialClaim(
  wallet: ZapWallet,
  confidential: TongoConfidential,
  amountUsd: string,
  decimals: number,
  symbol?: string
) {
  const tx = await wallet
    .tx()
    .confidentialWithdraw(confidential, {
      amount: Amount.parse(amountUsd, decimals, symbol),
      to: wallet.address,
      sender: wallet.address,
    })
    .send()

  return tx
}

export function serializeRecipient(r: ConfidentialRecipient): string {
  return JSON.stringify({ x: r.x.toString(), y: r.y.toString() })
}

export function deserializeRecipient(s: string): ConfidentialRecipient {
  const { x, y } = JSON.parse(s)
  return { x: BigInt(x), y: BigInt(y) }
}
