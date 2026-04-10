import { nanoid } from "nanoid"

export function generateClaimToken(): string {
  return nanoid(20)
}

export function claimUrl(token: string): string {
  const base =
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_APP_URL ?? "https://zapsplit.app"
  return `${base}/claim/${token}`
}
