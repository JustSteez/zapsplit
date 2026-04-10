"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const FAQS = [
  {
    q: "Do my friends need to download a wallet or install anything?",
    a: "No. Recipients just open a link and sign in with their email or Google account. Their Starknet wallet is created automatically in the background — they never see a seed phrase, never install MetaMask, never need ETH for gas.",
  },
  {
    q: "How does the privacy actually work?",
    a: "Payments use Tongo confidential transfers, which are built on the STRK20 standard on Starknet. When you send a split, a ZK proof is generated on the client side proving the transfer is valid — without revealing the amount or recipient. Anyone watching the blockchain sees \"a Tongo transfer happened\" and nothing else.",
  },
  {
    q: "What does 'yield while waiting' mean exactly?",
    a: "When you create an expense and send claim links, the funds are held in escrow on Starknet and automatically staked in Starknet's native delegation pools. Every second a recipient delays, the escrowed STRK earns ~4–6% APR. When they finally claim, they receive the principal. The yield accrues to you as the payer.",
  },
  {
    q: "What currencies does ZapSplit support?",
    a: "Currently USDC (stable, pegged to $1) and STRK (Starknet's native token, earns yield). We plan to add ETH and wBTC. All splits are settled on Starknet — bridging from Ethereum or Solana is supported via the Starkzap bridge module.",
  },
  {
    q: "What happens if a friend never claims their split?",
    a: "Unclaimed funds appear in your Vault. You can reclaim them at any time — the claim link simply becomes inactive when you do. All yield earned during the waiting period is yours to keep.",
  },
  {
    q: "Is ZapSplit custodial?",
    a: "For the MVP, funds are held in a payer-controlled escrow derived from the claim token (trust-your-group model). A fully trustless escrow Cairo contract is on the roadmap. The private key that controls your Starknet account is managed by Privy's embedded wallet infrastructure — not stored on ZapSplit servers.",
  },
  {
    q: "What are the fees?",
    a: "Zero. Gas is sponsored by AVNU's paymaster service. ZapSplit charges no platform fee during the current beta. We may introduce an optional pro tier for teams in the future.",
  },
  {
    q: "Is ZapSplit audited?",
    a: "ZapSplit runs on Starknet mainnet. The underlying infrastructure — Starknet, AVNU paymaster, and Privy — are all production-grade and battle-tested. Tongo confidential transfers are currently on testnet and will be enabled on mainnet once deployed by Fat Solutions.",
  },
]

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section style={{ padding: "var(--space-section) 1.5rem", maxWidth: "740px", margin: "0 auto" }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: "center", marginBottom: "3rem" }}
      >
        <p style={{ color: "var(--color-accent)", fontWeight: 500, marginBottom: "0.75rem", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          FAQ
        </p>
        <h2 style={{ fontSize: "var(--text-3xl)" }}>
          Questions,{" "}
          <span className="font-serif" style={{ fontStyle: "italic" }}>answered.</span>
        </h2>
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
        {FAQS.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20px" }}
            transition={{ delay: i * 0.04, duration: 0.4 }}
            style={{
              background: "var(--color-surface)",
              border: `1px solid ${open === i ? "oklch(72% 0.22 145 / 0.3)" : "var(--color-border)"}`,
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              transition: "border-color 0.2s",
            }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              style={{
                width: "100%",
                padding: "1.25rem 1.5rem",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "1rem",
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--color-text)",
                textAlign: "left",
              }}
            >
              <span style={{ fontWeight: 500, fontSize: "var(--text-base)", lineHeight: 1.4 }}>{faq.q}</span>
              <span style={{ flexShrink: 0, color: "var(--color-accent)" }}>
                {open === i ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div style={{ padding: "0 1.5rem 1.25rem", color: "var(--color-muted)", fontSize: "var(--text-sm)", lineHeight: 1.7, borderTop: "1px solid var(--color-border)" }}>
                    <div style={{ paddingTop: "1rem" }}>{faq.a}</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
