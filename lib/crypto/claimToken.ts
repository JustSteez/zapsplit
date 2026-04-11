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

/** Unicode-safe base64url encode (handles emoji, non-ASCII characters) */
function b64Encode(str: string): string {
  return btoa(
    encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, (_, p1) =>
      String.fromCharCode(parseInt(p1, 16))
    )
  )
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=/g, "")
}

/** Unicode-safe base64url decode */
function b64Decode(str: string): string {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/")
  const pad = padded.length % 4
  const paddedStr = pad ? padded + "=".repeat(4 - pad) : padded
  return decodeURIComponent(
    atob(paddedStr)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  )
}

/** Encode all claim data into the URL — works on any device, no localStorage needed */
export function claimUrl(token: string, payload?: ClaimPayload): string {
  const base =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ?? "https://zapsplit-eta.vercel.app"

  if (!payload) return `${base}/claim/${token}`

  const encoded = b64Encode(JSON.stringify(payload))
  return `${base}/claim/${token}?d=${encoded}`
}

/** Decode claim payload from URL query param */
export function decodeClaimPayload(encoded: string): ClaimPayload | null {
  try {
    return JSON.parse(b64Decode(encoded)) as ClaimPayload
  } catch {
    return null
  }
}
