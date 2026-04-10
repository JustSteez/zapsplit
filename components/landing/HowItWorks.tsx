"use client"

import { motion } from "framer-motion"
import { Mail, Zap, Lock, TrendingUp } from "lucide-react"

const STEPS = [
  {
    icon: Mail,
    step: "01",
    title: "Sign in with email",
    body: "No wallet download. No seed phrase. Just your email or Google account — Starknet account created automatically.",
  },
  {
    icon: Zap,
    step: "02",
    title: "Add an expense",
    body: "Name it, set the amount, choose who owes what. Equal split or custom — your call.",
  },
  {
    icon: Lock,
    step: "03",
    title: "Send private payment links",
    body: "Each person gets a unique link. Payments are ZK-private on-chain — no one can trace who paid whom.",
  },
  {
    icon: TrendingUp,
    step: "04",
    title: "Funds earn yield while waiting",
    body: "Unclaimed STRK auto-stakes at 4–6% APR. The longer your friend delays, the more you earn.",
  },
]

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      style={{
        padding: "var(--space-section) 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: "center", marginBottom: "4rem" }}
      >
        <p style={{ color: "var(--color-accent)", fontWeight: 500, marginBottom: "0.75rem", fontSize: "var(--text-sm)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
          How it works
        </p>
        <h2 style={{ fontSize: "var(--text-3xl)" }}>
          Dinner to done in{" "}
          <span className="font-serif" style={{ fontStyle: "italic" }}>
            four steps
          </span>
        </h2>
      </motion.div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {STEPS.map((s, i) => (
          <motion.div
            key={s.step}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: i * 0.08 }}
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              padding: "2rem",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Step number — large background text */}
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: "-0.5rem",
                right: "1rem",
                fontSize: "6rem",
                fontWeight: 900,
                color: "oklch(25% 0.010 260 / 0.4)",
                lineHeight: 1,
                fontFamily: "var(--font-geist-sans)",
                userSelect: "none",
              }}
            >
              {s.step}
            </div>

            <div
              style={{
                width: "2.5rem",
                height: "2.5rem",
                borderRadius: "var(--radius-md)",
                background: "oklch(72% 0.22 145 / 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "1.25rem",
                color: "var(--color-accent)",
              }}
            >
              <s.icon size={18} />
            </div>

            <h3 style={{ fontSize: "var(--text-lg)", marginBottom: "0.75rem", position: "relative" }}>
              {s.title}
            </h3>
            <p style={{ color: "var(--color-muted)", lineHeight: 1.6, fontSize: "var(--text-sm)", position: "relative" }}>
              {s.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
