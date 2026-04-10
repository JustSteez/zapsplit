"use client"

import { motion } from "framer-motion"
import { Eye, EyeOff, ShieldCheck } from "lucide-react"

export function PrivacyExplainer() {
  return (
    <section
      style={{
        padding: "var(--space-section) 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4rem",
          alignItems: "center",
        }}
        className="privacy-grid"
      >
        {/* Left: explanation */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <p style={{ color: "var(--color-accent)", fontWeight: 500, marginBottom: "0.75rem", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
            Zero-knowledge privacy
          </p>
          <h2 style={{ fontSize: "var(--text-3xl)", marginBottom: "1.5rem" }}>
            Your finances are{" "}
            <span className="font-serif" style={{ fontStyle: "italic" }}>
              yours.
            </span>
          </h2>
          <p style={{ color: "var(--color-muted)", lineHeight: 1.7, marginBottom: "2rem", fontSize: "var(--text-base)" }}>
            Every payment on ZapSplit uses STRK20 confidential transfers and Tongo
            ZK proofs. On-chain observers see a transfer happened — but not who sent
            it, who received it, or how much.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {[
              { icon: EyeOff, text: "Amounts are hidden from the public ledger" },
              { icon: ShieldCheck, text: "ZK proofs guarantee correctness without revealing data" },
              { icon: Eye, text: "Only you and your counterparty can decrypt the note" },
            ].map((item, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div
                  style={{
                    width: "2rem",
                    height: "2rem",
                    borderRadius: "var(--radius-sm)",
                    background: "oklch(72% 0.22 145 / 0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "var(--color-accent)",
                    flexShrink: 0,
                  }}
                >
                  <item.icon size={14} />
                </div>
                <span style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>{item.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right: visual comparison */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          {/* Without ZapSplit */}
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid oklch(65% 0.20 25 / 0.3)",
              borderRadius: "var(--radius-lg)",
              padding: "1.5rem",
            }}
          >
            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-danger)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
              ✗ Without ZapSplit
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-muted)", lineHeight: 1.8 }}>
              <div>From: 0xAlice → 0xBob</div>
              <div style={{ color: "oklch(65% 0.20 25)" }}>Amount: 47.50 USDC ← visible</div>
              <div style={{ color: "oklch(65% 0.20 25)" }}>Memo: "dinner split" ← visible</div>
              <div>Block: #1234567 · Timestamp: 19:42</div>
            </div>
          </div>

          {/* With ZapSplit */}
          <div
            style={{
              background: "var(--color-surface)",
              border: "1px solid oklch(72% 0.22 145 / 0.3)",
              borderRadius: "var(--radius-lg)",
              padding: "1.5rem",
            }}
          >
            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-accent)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "1rem" }}>
              ✓ With ZapSplit
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--color-muted)", lineHeight: 1.8 }}>
              <div>Tongo transfer: note_0x8f2a...</div>
              <div style={{ color: "var(--color-accent)" }}>Amount: [encrypted] ← private</div>
              <div style={{ color: "var(--color-accent)" }}>Recipient: [encrypted] ← private</div>
              <div>ZK proof: valid ✓</div>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .privacy-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  )
}
