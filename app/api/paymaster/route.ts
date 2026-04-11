import { NextRequest, NextResponse } from "next/server"
import { z } from "zod"

// Basic schema — AVNU expects JSON-RPC style paymaster calls
const PaymasterBodySchema = z.object({
  method: z.string().max(64),
  params: z.unknown(),
  id: z.union([z.string(), z.number()]).optional(),
  jsonrpc: z.string().optional(),
})

// In-memory rate limiter — replace with Upstash Redis for multi-instance
const requestCounts = new Map<string, { count: number; reset: number }>()
const RATE_LIMIT = 30
const RATE_WINDOW_MS = 60_000

function checkRateLimit(ip: string): boolean {
  const now = Date.now()
  const entry = requestCounts.get(ip) ?? { count: 0, reset: now + RATE_WINDOW_MS }
  if (now > entry.reset) {
    entry.count = 0
    entry.reset = now + RATE_WINDOW_MS
  }
  entry.count++
  requestCounts.set(ip, entry)
  return entry.count <= RATE_LIMIT
}

export async function POST(req: NextRequest) {
  // Rate limit by IP
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown"
  if (!checkRateLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 })
  }

  // Validate request body
  let json: unknown
  try {
    json = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = PaymasterBodySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 })
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  const apiKey = process.env.AVNU_API_KEY
  if (apiKey && apiKey !== "your-avnu-api-key") {
    headers["x-paymaster-api-key"] = apiKey
  }

  try {
    const response = await fetch("https://starknet.paymaster.avnu.fi", {
      method: "POST",
      headers,
      body: JSON.stringify(parsed.data),
    })

    const data = await response.json()
    return NextResponse.json(data, { status: response.status })
  } catch {
    return NextResponse.json(
      { error: "Paymaster unavailable" },
      { status: 502 }
    )
  }
}
