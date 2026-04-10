export async function POST(req: Request) {
  const body = await req.json()

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }

  // API key is optional — not required for Sepolia testnet
  const apiKey = process.env.AVNU_API_KEY
  if (apiKey && apiKey !== "your-avnu-api-key") {
    headers["x-paymaster-api-key"] = apiKey
  }

  const response = await fetch("https://starknet.paymaster.avnu.fi", {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  })

  const data = await response.json()
  return Response.json(data, { status: response.status })
}
