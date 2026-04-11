"use client"

export const dynamic = "force-dynamic"

import { useParams, useSearchParams } from "next/navigation"
import { groupStore } from "@/lib/groups/store"
import { formatAmount } from "@/lib/groups/calc"
import { decodeClaimPayload, type ClaimPayload } from "@/lib/crypto/claimToken"
import { usePrivy, useWallets } from "@privy-io/react-auth"
import { motion } from "framer-motion"
import { Zap, Lock, TrendingUp, CheckCircle2 } from "lucide-react"
import { useState, useEffect, useRef, useMemo } from "react"
import { toast } from "sonner"

export default function ClaimPage() {
  const { token } = useParams<{ token: string }>()
  const searchParams = useSearchParams()
  const { login, authenticated, user } = usePrivy()
  const { wallets } = useWallets()
  const walletReady = !authenticated || wallets.length > 0

  // Primary: decode payload from URL (works on any device)
  // Fallback: look up in localStorage (works for the payer on their own device)
  const urlPayload = useMemo<ClaimPayload | null>(() => {
    const d = searchParams.get("d")
    return d ? decodeClaimPayload(d) : null
  }, [searchParams])

  const localData = groupStore.findByClaim(token)

  const claimData = urlPayload
    ? {
        group: {
          id: urlPayload.groupId,
          name: urlPayload.groupName,
          emoji: urlPayload.groupEmoji,
          currency: urlPayload.currency,
          memberHandles: [urlPayload.memberHandle],
          createdBy: "",
          expenses: [],
          createdAt: "",
        },
        expense: {
          id: urlPayload.expenseId,
          groupId: urlPayload.groupId,
          description: urlPayload.description,
          totalAmount: urlPayload.amount,
          token: urlPayload.currency as "USDC" | "STRK",
          paidBy: "",
          splits: [],
          status: "pending" as const,
          createdAt: "",
          txHashes: [],
        },
        split: {
          memberHandle: urlPayload.memberHandle,
          amount: urlPayload.amount,
          claimToken: urlPayload.token,
          claimStatus: localData?.split.claimStatus ?? ("pending" as const),
          accruedYield: "0",
        },
      }
    : localData

  const alreadyClaimedInStore =
    claimData?.split.claimStatus === "claimed" ||
    (typeof window !== "undefined" &&
      (JSON.parse(localStorage.getItem("zapsplit_claimed") ?? "[]") as string[]).includes(token))

  const [claimed, setClaimed] = useState(alreadyClaimedInStore)
  const [isClaiming, setIsClaiming] = useState(false)
  const [yield_, setYield] = useState(0)
  const yieldRef = useRef<ReturnType<typeof setInterval> | null>(null)

  // Yield ticker — simulated for MVP
  useEffect(() => {
    if (!claimData || claimData.split.claimStatus === "claimed") return
    const apr = 0.042
    const amount = parseFloat(claimData.split.amount)
    const ratePerMs = (amount * apr) / (365 * 24 * 60 * 60 * 1000)
    const start = Date.now()

    yieldRef.current = setInterval(() => {
      setYield((Date.now() - start) * ratePerMs)
    }, 100)

    return () => {
      if (yieldRef.current) clearInterval(yieldRef.current)
    }
  }, [claimData])

  async function handleClaim() {
    if (!authenticated) {
      login()
      return
    }

    if (!claimData) return

    // Verify the authenticated user matches the intended recipient
    const claimerEmail =
      user?.email?.address ?? user?.google?.email ?? null

    if (!claimerEmail) {
      toast.error("Could not verify your identity. Please try again.")
      return
    }

    if (claimerEmail.toLowerCase() !== claimData.split.memberHandle.toLowerCase()) {
      toast.error("This claim link is not for your account.")
      return
    }

    setIsClaiming(true)
    try {
      // MVP: mark as claimed in local store
      // Production: call starkzap.confidential.claim() here
      await new Promise((r) => setTimeout(r, 2000)) // simulate tx

      // Update payer's localStorage if data is available there
      // For URL-payload claims, store in a claimed-tokens set so re-visits show correct state
      if (localData) {
        groupStore.updateSplit(localData.group.id, localData.expense.id, token, {
          claimStatus: "claimed",
        })
      } else {
        // Mark token as claimed in a lightweight cross-device set
        const claimed = JSON.parse(localStorage.getItem("zapsplit_claimed") ?? "[]") as string[]
        if (!claimed.includes(token)) {
          localStorage.setItem("zapsplit_claimed", JSON.stringify([...claimed, token]))
        }
      }

      setClaimed(true)
      toast.success("Claim recorded!", {
        description: "Real settlement fires when Tongo mainnet launches.",
      })
    } catch {
      toast.error("Claim failed. Please try again.")
    } finally {
      setIsClaiming(false)
    }
  }

  // Show a friendly loading state while the embedded wallet is being created after login
  if (authenticated && !walletReady) {
    return (
      <div style={{ display: "grid", placeItems: "center", minHeight: "100dvh", padding: "2rem" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "2.5rem", marginBottom: "1.25rem" }}>⚡</div>
          <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "0.5rem" }}>Setting up your wallet</h2>
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", marginBottom: "1.5rem" }}>
            This only takes a moment the first time…
          </p>
          <div
            style={{
              width: "200px",
              height: "4px",
              background: "var(--color-border)",
              borderRadius: "999px",
              margin: "0 auto",
              overflow: "hidden",
            }}
          >
            <div
              className="wallet-progress-bar"
              style={{
                height: "100%",
                background: "var(--color-accent)",
                borderRadius: "999px",
                animation: "wallet-progress 8s ease-in-out infinite",
              }}
            />
          </div>
          <style>{`
            @keyframes wallet-progress {
              0%   { width: 5%; }
              60%  { width: 85%; }
              90%  { width: 92%; }
              100% { width: 92%; }
            }
          `}</style>
        </div>
      </div>
    )
  }

  if (!claimData) {
    return (
      <div style={{ display: "grid", placeItems: "center", minHeight: "100dvh", padding: "2rem" }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
          <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "0.5rem" }}>Link not found</h1>
          <p style={{ color: "var(--color-muted)" }}>This claim link may have expired or already been used.</p>
        </div>
      </div>
    )
  }

  const { expense, split, group } = claimData
  const amount = parseFloat(split.amount)
  const alreadyClaimed = claimed

  return (
    <div
      style={{
        display: "grid",
        placeItems: "center",
        minHeight: "100dvh",
        padding: "2rem 1.5rem",
        background: "var(--color-bg)",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ maxWidth: "440px", width: "100%", textAlign: "center" }}
      >
        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--color-accent)" }}>
            <Zap size={18} />
            <span style={{ fontWeight: 700, letterSpacing: "-0.01em" }}>ZapSplit</span>
          </div>
        </div>

        {alreadyClaimed ? (
          <ClaimedState amount={amount} currency={group.currency} />
        ) : (
          <PendingState
            expense={expense}
            split={split}
            group={group}
            amount={amount}
            yield_={yield_}
            isClaiming={isClaiming}
            authenticated={authenticated}
            walletReady={walletReady}
            onClaim={handleClaim}
          />
        )}
      </motion.div>
    </div>
  )
}

function PendingState({
  expense,
  split,
  group,
  amount,
  yield_,
  isClaiming,
  authenticated,
  walletReady,
  onClaim,
}: {
  expense: any
  split: any
  group: any
  amount: number
  yield_: number
  isClaiming: boolean
  authenticated: boolean
  walletReady: boolean
  onClaim: () => void
}) {
  return (
    <>
      {/* Amount card */}
      <div
        className="animate-pulse-glow"
        style={{
          background: "var(--color-surface)",
          border: "1px solid oklch(72% 0.22 145 / 0.3)",
          borderRadius: "var(--radius-xl)",
          padding: "2.5rem 2rem",
          marginBottom: "1.5rem",
        }}
      >
        <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", marginBottom: "0.75rem" }}>
          Someone is requesting
        </p>
        <div
          className="amount"
          style={{ fontSize: "clamp(3rem, 8vw, 5rem)", marginBottom: "0.25rem" }}
        >
          {formatAmount(amount, group.currency)}
        </div>
        <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
          for &ldquo;{expense.description}&rdquo;
        </p>

        {/* Yield ticker */}
        {yield_ > 0.00001 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: "1.5rem",
              padding: "0.75rem 1rem",
              borderRadius: "var(--radius-md)",
              background: "oklch(72% 0.22 145 / 0.08)",
              border: "1px solid oklch(72% 0.22 145 / 0.2)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }}>
              <TrendingUp size={14} style={{ color: "var(--color-accent)" }} />
              <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                Earning yield while you decide:
              </span>
            </div>
            <div style={{ color: "var(--color-accent)", fontWeight: 600, marginTop: "0.25rem", fontFamily: "var(--font-mono)", fontSize: "var(--text-sm)" }}>
              +{yield_.toFixed(8)} {group.currency}
            </div>
          </motion.div>
        )}
      </div>

      {/* Privacy note */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.75rem 1rem",
          borderRadius: "var(--radius-md)",
          border: "1px solid var(--color-border)",
          marginBottom: "1.5rem",
          fontSize: "var(--text-xs)",
          color: "var(--color-muted)",
        }}
      >
        <Lock size={12} style={{ color: "var(--color-accent)", flexShrink: 0 }} />
        Payment is ZK-private · No one can see the amount on-chain
      </div>

      {/* CTA */}
      <button
        onClick={onClaim}
        disabled={isClaiming || !walletReady}
        style={{
          width: "100%",
          padding: "1rem",
          borderRadius: "999px",
          background: "var(--color-accent)",
          color: "oklch(10% 0.005 260)",
          border: "none",
          cursor: (isClaiming || !walletReady) ? "not-allowed" : "pointer",
          opacity: (isClaiming || !walletReady) ? 0.7 : 1,
          fontWeight: 700,
          fontSize: "var(--text-lg)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
          transition: "opacity 0.15s",
        }}
      >
        {isClaiming ? (
          <>
            <Zap size={18} className="animate-spin-slow" />
            Claiming...
          </>
        ) : (
          <>
            <Zap size={18} />
            {authenticated ? `Claim ${formatAmount(amount, group.currency)}` : "Sign in to claim"}
          </>
        )}
      </button>

      <p style={{ color: "var(--color-muted)", fontSize: "var(--text-xs)", marginTop: "1rem" }}>
        No wallet needed · Sign in with email in 10 seconds
      </p>
    </>
  )
}

function ClaimedState({ amount, currency }: { amount: number; currency: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        style={{
          background: "var(--color-surface)",
          border: "1px solid oklch(72% 0.22 145 / 0.3)",
          borderRadius: "var(--radius-xl)",
          padding: "3rem 2rem",
          textAlign: "center",
        }}
      >
        <CheckCircle2 size={48} style={{ color: "var(--color-accent)", margin: "0 auto 1rem" }} />
        <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "0.5rem" }}>
          {formatAmount(amount, currency)} claim recorded!
        </h1>
        <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", marginBottom: "0.75rem" }}>
          Your claim has been registered. On mainnet launch, this triggers a ZK-private transfer on Starknet — the amount is encrypted so no one can see it on-chain.
        </p>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            padding: "0.375rem 0.75rem",
            borderRadius: "var(--radius-sm)",
            background: "oklch(72% 0.22 145 / 0.08)",
            border: "1px solid oklch(72% 0.22 145 / 0.2)",
            fontSize: "var(--text-xs)",
            color: "var(--color-muted)",
            marginBottom: "1.5rem",
          }}
        >
          🚀 Demo mode — real settlement ships with Tongo mainnet
        </div>
        <a
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            color: "var(--color-accent)",
            textDecoration: "none",
            fontSize: "var(--text-sm)",
            fontWeight: 500,
          }}
        >
          <Zap size={14} /> Start splitting with ZapSplit
        </a>
      </div>
    </motion.div>
  )
}
