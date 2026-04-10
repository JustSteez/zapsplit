"use client"

import { motion } from "framer-motion"
import { X, Check } from "lucide-react"

const ROWS = [
  { label: "Transaction fees", bad: "$3–10 per split", good: "$0.00 — always" },
  { label: "Settlement time", bad: "1–3 business days", good: "~30 seconds" },
  { label: "Payment privacy", bad: "Fully public on-chain", good: "ZK-encrypted on Starknet" },
  { label: "Yield on funds", bad: "0% — money sits idle", good: "4–6% APR while unclaimed" },
  { label: "Wallet required", bad: "Yes — seed phrases, installs", good: "No — email login only" },
  { label: "Who can see amounts", bad: "Anyone with a block explorer", good: "Only sender + recipient" },
  { label: "Gas cost", bad: "Paid by user in ETH", good: "Sponsored by AVNU paymaster" },
]

export function Comparison() {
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
          Why ZapSplit
        </p>
        <h2 style={{ fontSize: "var(--text-3xl)" }}>
          The old way is{" "}
          <span className="font-serif" style={{ fontStyle: "italic", color: "var(--color-danger)" }}>
            broken.
          </span>
        </h2>
        <p style={{ color: "var(--color-muted)", marginTop: "0.75rem", fontSize: "var(--text-base)" }}>
          Splitting bills shouldn't cost money, take days, or expose your finances.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: "var(--color-surface)",
          border: "1px solid var(--color-border)",
          borderRadius: "var(--radius-xl)",
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", borderBottom: "1px solid var(--color-border)" }}>
          <div style={{ padding: "1.25rem 1.5rem", fontSize: "var(--text-sm)", color: "var(--color-muted)" }} />
          <div style={{ padding: "1.25rem 1.5rem", borderLeft: "1px solid var(--color-border)", textAlign: "center" }}>
            <span style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)", fontWeight: 500 }}>
              Venmo / PayPal / Cash App
            </span>
          </div>
          <div style={{
            padding: "1.25rem 1.5rem",
            borderLeft: "1px solid var(--color-border)",
            textAlign: "center",
            background: "oklch(72% 0.22 145 / 0.06)",
          }}>
            <span style={{ fontSize: "var(--text-sm)", color: "var(--color-accent)", fontWeight: 700 }}>
              ⚡ ZapSplit
            </span>
          </div>
        </div>

        {/* Rows */}
        {ROWS.map((row, i) => (
          <div
            key={row.label}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr",
              borderBottom: i < ROWS.length - 1 ? "1px solid var(--color-border)" : "none",
            }}
          >
            <div style={{ padding: "1rem 1.5rem", fontSize: "var(--text-sm)", fontWeight: 500 }}>
              {row.label}
            </div>
            <div style={{ padding: "1rem 1.5rem", borderLeft: "1px solid var(--color-border)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <X size={14} style={{ color: "var(--color-danger)", flexShrink: 0 }} />
              <span style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>{row.bad}</span>
            </div>
            <div style={{
              padding: "1rem 1.5rem",
              borderLeft: "1px solid var(--color-border)",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              background: "oklch(72% 0.22 145 / 0.04)",
            }}>
              <Check size={14} style={{ color: "var(--color-accent)", flexShrink: 0 }} />
              <span style={{ fontSize: "var(--text-sm)", color: "var(--color-text)" }}>{row.good}</span>
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  )
}
