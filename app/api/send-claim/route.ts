import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"
import { z } from "zod"

// Lazy-initialize so missing key doesn't crash at build time
let _resend: Resend | null = null
function getResend() {
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY!)
  return _resend
}

const SendClaimSchema = z.object({
  to: z.string().email(),
  claimUrl: z.string().url(),
  payerName: z.string().max(64),
  description: z.string().max(256),
  amount: z.string().max(32),
  currency: z.string().max(8),
  groupName: z.string().max(128),
  groupEmoji: z.string().max(8),
})

export async function POST(req: NextRequest) {
  if (!process.env.RESEND_API_KEY) {
    // Email not configured — silently skip, app still works
    return NextResponse.json({ ok: true, skipped: true })
  }

  let json: unknown
  try {
    json = await req.json()
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 })
  }

  const parsed = SendClaimSchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 })
  }

  const { to, claimUrl, payerName, description, amount, currency, groupName, groupEmoji } = parsed.data

  try {
    await getResend().emails.send({
      from: "ZapSplit <noreply@zapsplit-eta.vercel.app>",
      to,
      subject: `${payerName} is requesting ${amount} ${currency} — ZapSplit`,
      html: buildEmailHtml({ payerName, description, amount, currency, groupName, groupEmoji, claimUrl }),
    })

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Email send failed:", err)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}

function buildEmailHtml({
  payerName,
  description,
  amount,
  currency,
  groupName,
  groupEmoji,
  claimUrl,
}: {
  payerName: string
  description: string
  amount: string
  currency: string
  groupName: string
  groupEmoji: string
  claimUrl: string
}) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>ZapSplit — Claim your payment</title>
</head>
<body style="margin:0;padding:0;background:#0a0a12;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a12;padding:40px 16px;">
    <tr>
      <td align="center">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;">

          <!-- Logo -->
          <tr>
            <td align="center" style="padding-bottom:32px;">
              <span style="font-size:22px;font-weight:700;color:#5ddf8a;letter-spacing:-0.02em;">⚡ ZapSplit</span>
            </td>
          </tr>

          <!-- Main card -->
          <tr>
            <td style="background:#13131f;border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:36px 32px;">

              <!-- Group badge -->
              <p style="margin:0 0 20px;font-size:13px;color:#6b7280;text-align:center;">
                ${groupEmoji} ${groupName}
              </p>

              <!-- Amount -->
              <p style="margin:0 0 8px;font-size:48px;font-weight:700;color:#ffffff;text-align:center;letter-spacing:-0.03em;">
                ${amount} <span style="color:#5ddf8a;">${currency}</span>
              </p>

              <!-- Description -->
              <p style="margin:0 0 28px;font-size:15px;color:#9ca3af;text-align:center;">
                for &ldquo;${description}&rdquo;
              </p>

              <!-- Divider -->
              <hr style="border:none;border-top:1px solid rgba(255,255,255,0.08);margin:0 0 24px;" />

              <!-- Context -->
              <p style="margin:0 0 28px;font-size:14px;color:#9ca3af;text-align:center;line-height:1.6;">
                <strong style="color:#e5e7eb;">${payerName}</strong> paid for this and is requesting your share.<br/>
                Claim it privately — the amount is encrypted on-chain via ZK proof.
              </p>

              <!-- CTA button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="${claimUrl}"
                       style="display:inline-block;padding:14px 36px;background:#5ddf8a;color:#0a0a12;font-weight:700;font-size:16px;text-decoration:none;border-radius:999px;letter-spacing:-0.01em;">
                      ⚡ Claim ${amount} ${currency}
                    </a>
                  </td>
                </tr>
              </table>

              <!-- Yield note -->
              <p style="margin:24px 0 0;font-size:12px;color:#6b7280;text-align:center;">
                💰 This amount is earning ~4.5% APR staking yield until you claim it
              </p>
            </td>
          </tr>

          <!-- Privacy note -->
          <tr>
            <td style="padding:20px 0 0;">
              <p style="margin:0;font-size:12px;color:#4b5563;text-align:center;line-height:1.6;">
                🔒 No wallet needed · Sign in with email in 10 seconds<br/>
                Payment is ZK-private — no one can see the amount on-chain
              </p>
            </td>
          </tr>

          <!-- Link fallback -->
          <tr>
            <td style="padding:16px 0 0;">
              <p style="margin:0;font-size:11px;color:#374151;text-align:center;word-break:break-all;">
                If the button doesn't work, copy this link:<br/>
                <a href="${claimUrl}" style="color:#5ddf8a;">${claimUrl}</a>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:32px 0 0;">
              <p style="margin:0;font-size:11px;color:#374151;text-align:center;">
                ZapSplit · Built on Starknet · <a href="https://zapsplit-eta.vercel.app" style="color:#4b5563;">zapsplit-eta.vercel.app</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
