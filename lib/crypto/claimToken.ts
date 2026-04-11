import { nanoid } from "nanoid"

export function generateClaimToken(): string {
  return nanoid(20)
}

export interface ClaimPayload {
  token: string
  groupId: string
  groupName: string
  groupEmoji: string
  currency: string
  expenseId: string
  description: string
  amount: string
  memberHandle: string
}

/** Encode all claim data into the URL — works on any device, no localStorage needed */
export function claimUrl(token: string, payload?: ClaimPayload): string {
  const base =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ?? "https://zapsplit-eta.vercel.app"

  if (!payload) return `${base}/claim/${token}`

  const encoded = btoa(JSON.stringify(payload))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "")

  return `${base}/claim/${token}?d=${encoded}`
}

/** Decode claim payload from URL query param */
export function decodeClaimPayload(encoded: string): ClaimPayload | null {
  try {
    const padded = encoded.replace(/-/g, "+").replace(/_/g, "/")
    const pad = padded.length % 4
    const paddedStr = pad ? padded + "=".repeat(4 - pad) : padded
    return JSON.parse(atob(paddedStr)) as ClaimPayload
  } catch {
    return null
  }
}
