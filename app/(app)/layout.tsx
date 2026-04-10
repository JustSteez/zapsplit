"use client"

import { usePrivy } from "@privy-io/react-auth"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { Zap, LayoutDashboard, Vault, LogOut } from "lucide-react"
import Link from "next/link"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { authenticated, ready, logout } = usePrivy()
  const router = useRouter()

  useEffect(() => {
    if (ready && !authenticated) {
      router.replace("/")
    }
  }, [ready, authenticated, router])

  if (!ready || !authenticated) {
    return (
      <div style={{ display: "grid", placeItems: "center", minHeight: "100dvh" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-accent)" }}>
          <Zap size={18} className="animate-spin-slow" />
          <span style={{ color: "var(--color-muted)" }}>Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100dvh" }}>
      {/* Top bar */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid var(--color-border)",
          background: "oklch(10% 0.005 260 / 0.9)",
          backdropFilter: "blur(12px)",
          padding: "0 1.5rem",
          height: "56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link
          href="/dashboard"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            color: "var(--color-accent)",
            textDecoration: "none",
            fontWeight: 700,
          }}
        >
          <Zap size={16} />
          ZapSplit
        </Link>

        <nav style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
          <NavLink href="/dashboard" icon={<LayoutDashboard size={15} />} label="Groups" />
          <NavLink href="/vault" icon={<Vault size={15} />} label="Vault" />
          <button
            onClick={() => logout().then(() => router.push("/"))}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.35rem",
              padding: "0.4rem 0.75rem",
              borderRadius: "var(--radius-sm)",
              border: "none",
              background: "transparent",
              color: "var(--color-muted)",
              cursor: "pointer",
              fontSize: "var(--text-sm)",
              transition: "color 0.15s",
            }}
          >
            <LogOut size={15} />
          </button>
        </nav>
      </header>

      {/* Page content */}
      <main style={{ flex: 1, padding: "2rem 1.5rem", maxWidth: "900px", margin: "0 auto", width: "100%" }}>
        {children}
      </main>
    </div>
  )
}

function NavLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      href={href}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "0.35rem",
        padding: "0.4rem 0.75rem",
        borderRadius: "var(--radius-sm)",
        color: "var(--color-muted)",
        textDecoration: "none",
        fontSize: "var(--text-sm)",
        transition: "color 0.15s",
      }}
    >
      {icon}
      <span>{label}</span>
    </Link>
  )
}
