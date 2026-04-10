"use client"

import { usePrivy } from "@privy-io/react-auth"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import { Zap, Lock, TrendingUp, ArrowRight } from "lucide-react"

const DEMO_ITEMS = [
  { label: "Dinner split", amount: "$47.50", people: 4, status: "private" },
  { label: "Hotel booking", amount: "$120.00", people: 6, status: "claimed" },
  { label: "Festival tickets", amount: "$85.00", people: 3, status: "earning" },
]

export function Hero() {
  const { login, authenticated } = usePrivy()
  const router = useRouter()

  function handleCTA() {
    if (authenticated) {
      router.push("/dashboard")
    } else {
      login()
    }
  }

  return (
    <section
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "2rem 1.5rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(oklch(25% 0.010 260 / 0.4) 1px, transparent 1px), linear-gradient(90deg, oklch(25% 0.010 260 / 0.4) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Accent glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "radial-gradient(circle, oklch(72% 0.22 145 / 0.08) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "900px", width: "100%", position: "relative", zIndex: 1 }}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}
        >
          <span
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
            }}
          >
            <Zap size={13} />
            Powered by Starknet · Zero-knowledge privacy
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{
            fontSize: "var(--text-hero)",
            textAlign: "center",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            marginBottom: "1.5rem",
          }}
        >
          Split bills in{" "}
          <span
            className="font-serif"
            style={{
              fontStyle: "italic",
              color: "var(--color-accent)",
            }}
          >
            Bitcoin.
          </span>
          <br />
          Privately.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{
            textAlign: "center",
            fontSize: "var(--text-xl)",
            color: "var(--color-muted)",
            maxWidth: "560px",
            margin: "0 auto 2.5rem",
            lineHeight: 1.5,
          }}
        >
          No wallets. No gas fees. No one can see who owes what.
          Unclaimed funds earn yield while they wait.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap", marginBottom: "4rem" }}
        >
          <button
            onClick={handleCTA}
            className="animate-pulse-glow"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.875rem 2rem",
              borderRadius: "999px",
              background: "var(--color-accent)",
              color: "oklch(10% 0.005 260)",
              fontWeight: 600,
              fontSize: "var(--text-base)",
              border: "none",
              cursor: "pointer",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.88")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            Split your first bill <ArrowRight size={16} />
          </button>
          <a
            href="#how-it-works"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.875rem 2rem",
              borderRadius: "999px",
              border: "1px solid var(--color-border)",
              color: "var(--color-text)",
              fontWeight: 500,
              fontSize: "var(--text-base)",
              textDecoration: "none",
              transition: "border-color 0.15s",
            }}
          >
            See how it works
          </a>
        </motion.div>

        {/* Live demo cards */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1rem",
          }}
        >
          {DEMO_ITEMS.map((item, i) => (
            <DemoCard key={i} item={item} delay={i * 0.05} />
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "3rem",
            marginTop: "3rem",
            flexWrap: "wrap",
          }}
        >
          {[
            { label: "Transaction fees", value: "$0.00" },
            { label: "Avg yield earned", value: "~4.5% APR" },
            { label: "Setup time", value: "< 30 sec" },
          ].map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div
                className="amount"
                style={{ fontSize: "var(--text-2xl)", color: "var(--color-accent)" }}
              >
                {s.value}
              </div>
              <div style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)", marginTop: "0.25rem" }}>
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function DemoCard({ item, delay }: { item: (typeof DEMO_ITEMS)[0]; delay: number }) {
  const statusColors: Record<string, string> = {
    private: "var(--color-accent)",
    claimed: "var(--color-muted)",
    earning: "var(--color-warning)",
  }
  const statusLabels: Record<string, string> = {
    private: "🔒 Private",
    claimed: "✓ Claimed",
    earning: "⚡ Earning yield",
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.25rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div>
          <div style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)", marginBottom: "0.4rem" }}>
            {item.label}
          </div>
          <div className="amount" style={{ fontSize: "var(--text-2xl)" }}>
            {item.amount}
          </div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "0.25rem" }}>
            {item.people} people
          </div>
        </div>
        <span
          style={{
            fontSize: "var(--text-xs)",
            color: statusColors[item.status],
            padding: "0.25rem 0.5rem",
            borderRadius: "999px",
            border: `1px solid ${statusColors[item.status]}40`,
            background: `${statusColors[item.status]}10`,
            whiteSpace: "nowrap",
          }}
        >
          {statusLabels[item.status]}
        </span>
      </div>
    </motion.div>
  )
}
