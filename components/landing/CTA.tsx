"use client"

import { usePrivy } from "@privy-io/react-auth"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Zap, ArrowRight } from "lucide-react"

export function CTA() {
  const { login, authenticated } = usePrivy()
  const router = useRouter()

  return (
    <section style={{ padding: "var(--space-section) 1.5rem" }}>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          maxWidth: "860px",
          margin: "0 auto",
          background: "var(--color-surface)",
          border: "1px solid oklch(72% 0.22 145 / 0.25)",
          borderRadius: "var(--radius-xl)",
          padding: "4rem 3rem",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Glow */}
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse 60% 50% at 50% 100%, oklch(72% 0.22 145 / 0.08) 0%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.4rem 1rem",
              borderRadius: "999px",
              border: "1px solid oklch(72% 0.22 145 / 0.3)",
              background: "oklch(72% 0.22 145 / 0.08)",
              color: "var(--color-accent)",
              fontSize: "var(--text-sm)",
              fontWeight: 500,
              marginBottom: "1.5rem",
            }}
          >
            <Zap size={13} /> Free during beta
          </div>

          <h2 style={{ fontSize: "var(--text-3xl)", marginBottom: "1rem", lineHeight: 1.1 }}>
            Ready to split{" "}
            <span className="font-serif" style={{ fontStyle: "italic", color: "var(--color-accent)" }}>
              smarter?
            </span>
          </h2>
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-lg)", marginBottom: "2.5rem", maxWidth: "480px", margin: "0 auto 2.5rem", lineHeight: 1.6 }}>
            No wallet. No gas. No one sees your finances.
            Your friends can claim in 10 seconds with just an email.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
            <button
              onClick={() => authenticated ? router.push("/dashboard") : login()}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.875rem 2rem",
                borderRadius: "999px",
                background: "var(--color-accent)",
                color: "oklch(10% 0.005 260)",
                fontWeight: 700,
                fontSize: "var(--text-base)",
                border: "none",
                cursor: "pointer",
                transition: "opacity 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Get started free <ArrowRight size={16} />
            </button>
          </div>

          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-xs)", marginTop: "1.25rem" }}>
            Testnet beta · Powered by Starknet · No credit card required
          </p>
        </div>
      </motion.div>
    </section>
  )
}
