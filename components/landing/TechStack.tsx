"use client"

import { motion } from "framer-motion"

const MODULES = [
  {
    name: "Privy",
    role: "Auth & Embedded Wallets",
    desc: "Email, Google, and Apple login. No wallet download ever. Every user gets a Starknet account auto-created in the background.",
    badge: "Identity",
  },
  {
    name: "Starkzap SDK",
    role: "Core Web3 Layer",
    desc: "The official Starknet developer SDK. Orchestrates wallets, paymaster, confidential transfers, and staking in one TypeScript package.",
    badge: "Core",
  },
  {
    name: "AVNU Paymaster",
    role: "Gasless Transactions",
    desc: "AVNU sponsors every on-chain transaction. Users never need STRK to pay gas — the entire UX is gasless by default.",
    badge: "UX",
  },
  {
    name: "Tongo / STRK20",
    role: "ZK-Private Transfers",
    desc: "Confidential token transfers using zero-knowledge proofs. On-chain observers see that a transfer happened — but not the amount, sender, or recipient.",
    badge: "Privacy",
  },
  {
    name: "Starknet Staking",
    role: "Yield on Unclaimed Funds",
    desc: "Funds held in escrow are auto-staked via Starknet's native delegation pools. Recipients earn APR while they delay claiming.",
    badge: "Yield",
  },
  {
    name: "Cairo / Starknet",
    role: "ZK Rollup Infrastructure",
    desc: "Every ZapSplit transaction settles on Starknet — a ZK rollup with ~$0.001 tx fees, native account abstraction, and Ethereum-grade security.",
    badge: "L2",
  },
]

const BADGE_COLORS: Record<string, string> = {
  Identity: "oklch(72% 0.22 145 / 0.15)",
  Core: "oklch(65% 0.20 260 / 0.15)",
  UX: "oklch(80% 0.18 80 / 0.15)",
  Privacy: "oklch(65% 0.20 25 / 0.15)",
  Yield: "oklch(72% 0.22 145 / 0.15)",
  L2: "oklch(65% 0.20 260 / 0.15)",
}

const BADGE_TEXT: Record<string, string> = {
  Identity: "var(--color-accent)",
  Core: "oklch(65% 0.20 260)",
  UX: "var(--color-warning)",
  Privacy: "var(--color-danger)",
  Yield: "var(--color-accent)",
  L2: "oklch(65% 0.20 260)",
}

export function TechStack() {
  return (
    <section style={{ padding: "var(--space-section) 1.5rem", maxWidth: "1100px", margin: "0 auto" }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: "center", marginBottom: "3.5rem" }}
      >
        <p style={{ color: "var(--color-accent)", fontWeight: 500, marginBottom: "0.75rem", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          Under the hood
        </p>
        <h2 style={{ fontSize: "var(--text-3xl)" }}>
          Best-in-class{" "}
          <span className="font-serif" style={{ fontStyle: "italic" }}>
            infrastructure
          </span>
        </h2>
        <p style={{ color: "var(--color-muted)", marginTop: "0.75rem", fontSize: "var(--text-base)", maxWidth: "520px", margin: "0.75rem auto 0" }}>
          ZapSplit is built on production-grade Starknet primitives — not wrappers or hacks.
        </p>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1rem" }}>
        {MODULES.map((mod, i) => (
          <motion.div
            key={mod.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              padding: "1.5rem",
              transition: "border-color 0.2s",
            }}
            onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--color-accent)")}
            onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.borderColor = "var(--color-border)")}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: "var(--text-base)", marginBottom: "0.15rem" }}>{mod.name}</div>
                <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>{mod.role}</div>
              </div>
              <span
                style={{
                  fontSize: "var(--text-xs)",
                  padding: "0.2rem 0.6rem",
                  borderRadius: "999px",
                  background: BADGE_COLORS[mod.badge],
                  color: BADGE_TEXT[mod.badge],
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                }}
              >
                {mod.badge}
              </span>
            </div>
            <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", lineHeight: 1.65 }}>{mod.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
