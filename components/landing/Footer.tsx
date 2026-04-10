"use client"

import { Zap, X, MessageCircle, Code2 } from "lucide-react"
import Link from "next/link"

const LINKS = {
  product: [
    { label: "How it works", href: "/#how-it-works" },
    { label: "Privacy", href: "/#privacy" },
    { label: "Vault & Yield", href: "/vault" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Terms of Use", href: "/terms-of-use" },
  ],
  tech: [
    { label: "Starknet", href: "https://starknet.io", external: true },
    { label: "Starkzap SDK", href: "https://starkzap.io", external: true },
    { label: "Privy", href: "https://privy.io", external: true },
    { label: "AVNU", href: "https://avnu.fi", external: true },
    { label: "Tongo", href: "https://tongo.fi", external: true },
  ],
}

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--color-border)",
        background: "var(--color-surface)",
        marginTop: "4rem",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "3rem 1.5rem 2rem" }}>
        {/* Top row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr 1fr",
            gap: "2.5rem",
            marginBottom: "3rem",
          }}
          className="footer-grid"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--color-accent)", marginBottom: "1rem" }}>
              <Zap size={18} />
              <span style={{ fontWeight: 700, fontSize: "var(--text-lg)", letterSpacing: "-0.02em" }}>ZapSplit</span>
            </div>
            <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", lineHeight: 1.7, maxWidth: "260px", marginBottom: "1.5rem" }}>
              Split bills privately in Bitcoin. Zero-knowledge privacy, no gas fees,
              and your money earns yield while friends delay.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <SocialLink href="https://x.com" icon={<X size={15} />} label="Twitter" />
              <SocialLink href="https://github.com" icon={<Code2 size={15} />} label="GitHub" />
              <SocialLink href="https://discord.gg" icon={<MessageCircle size={15} />} label="Discord" />
            </div>
          </div>

          {/* Product */}
          <div>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-muted)", marginBottom: "1rem" }}>
              Product
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {LINKS.product.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-muted)", marginBottom: "1rem" }}>
              Legal
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {LINKS.legal.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-text)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Built with */}
          <div>
            <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--color-muted)", marginBottom: "1rem" }}>
              Built with
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {LINKS.tech.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer"
                    style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-accent)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-muted)")}
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--color-border)",
            paddingTop: "1.5rem",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-xs)" }}>
            © {new Date().getFullYear()} ZapSplit. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
              Powered by{" "}
              <a href="https://starknet.io" target="_blank" rel="noopener noreferrer"
                style={{ color: "var(--color-accent)", textDecoration: "none" }}>
                Starknet
              </a>
            </span>
            <span
              style={{
                fontSize: "var(--text-xs)",
                padding: "0.2rem 0.6rem",
                borderRadius: "999px",
                border: "1px solid oklch(72% 0.22 145 / 0.3)",
                color: "var(--color-accent)",
              }}
            >
              Testnet Beta
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  )
}

function SocialLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={{
        width: "2rem",
        height: "2rem",
        borderRadius: "var(--radius-sm)",
        border: "1px solid var(--color-border)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "var(--color-muted)",
        transition: "all 0.15s",
        textDecoration: "none",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "var(--color-accent)"
        e.currentTarget.style.color = "var(--color-accent)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "var(--color-border)"
        e.currentTarget.style.color = "var(--color-muted)"
      }}
    >
      {icon}
    </a>
  )
}
