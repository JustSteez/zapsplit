"use client"

export const dynamic = "force-dynamic"

import { usePrivy } from "@privy-io/react-auth"
import { groupStore } from "@/lib/groups/store"
import { formatAmount } from "@/lib/groups/calc"
import { motion } from "framer-motion"
import { TrendingUp, Vault, Zap, Clock } from "lucide-react"
import { useEffect, useState } from "react"
import type { Split, Expense, Group } from "@/lib/groups/schema"

interface PendingItem {
  group: Group
  expense: Expense
  split: Split
}

export default function VaultPage() {
  const { user } = usePrivy()
  const [pendingItems, setPendingItems] = useState<PendingItem[]>([])
  const [totalUnclaimed, setTotalUnclaimed] = useState(0)
  const [totalYield, setTotalYield] = useState(0)

  const myHandle = user?.email?.address ?? user?.google?.email ?? "you"

  useEffect(() => {
    const groups = groupStore.getAll()
    const items: PendingItem[] = []
    let unclaimed = 0

    for (const group of groups) {
      for (const expense of group.expenses) {
        if (expense.paidBy !== myHandle) continue
        for (const split of expense.splits) {
          if (split.claimStatus === "pending") {
            items.push({ group, expense, split })
            unclaimed += parseFloat(split.amount)
          }
        }
      }
    }

    setPendingItems(items)
    setTotalUnclaimed(unclaimed)
    // Starknet mainnet native staking: ~4.5% APR (live rate varies)
    setTotalYield(unclaimed * 0.045 * (30 / 365))
  }, [myHandle])

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "0.5rem" }}>Vault</h1>
        <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
          Unclaimed funds earning yield on Starknet
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem", marginBottom: "2.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0 }}
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-muted)", fontSize: "var(--text-xs)", marginBottom: "0.75rem" }}>
            <Vault size={13} /> Total unclaimed
          </div>
          <div className="amount" style={{ fontSize: "var(--text-2xl)" }}>
            ${totalUnclaimed.toFixed(2)}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 }}
          style={{
            background: "var(--color-surface)",
            border: "1px solid oklch(72% 0.22 145 / 0.3)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-accent)", fontSize: "var(--text-xs)", marginBottom: "0.75rem" }}>
            <TrendingUp size={13} /> Est. yield earned (30d)
          </div>
          <div className="amount" style={{ fontSize: "var(--text-2xl)", color: "var(--color-accent)" }}>
            +${totalYield.toFixed(4)}
          </div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginTop: "0.25rem" }}>
            ~4.5% APR via Starknet mainnet staking
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12 }}
          style={{
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-lg)",
            padding: "1.5rem",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", color: "var(--color-muted)", fontSize: "var(--text-xs)", marginBottom: "0.75rem" }}>
            <Clock size={13} /> Pending claims
          </div>
          <div className="amount" style={{ fontSize: "var(--text-2xl)" }}>
            {pendingItems.length}
          </div>
        </motion.div>
      </div>

      {/* Pending list */}
      {pendingItems.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            border: "1px dashed var(--color-border)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <Zap size={32} style={{ color: "var(--color-muted)", margin: "0 auto 1rem" }} />
          <p style={{ color: "var(--color-muted)" }}>No unclaimed funds. You&apos;re all settled up!</p>
        </div>
      ) : (
        <div>
          <h2 style={{ fontSize: "var(--text-lg)", marginBottom: "1rem" }}>Unclaimed splits</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
            {pendingItems.map(({ group, expense, split }, i) => (
              <motion.div
                key={split.claimToken}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "1rem",
                  padding: "1rem 1.25rem",
                  background: "var(--color-surface)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-lg)",
                }}
              >
                <span style={{ fontSize: "1.5rem" }}>{group.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 500, fontSize: "var(--text-sm)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {expense.description}
                  </div>
                  <div style={{ color: "var(--color-muted)", fontSize: "var(--text-xs)" }}>
                    Owed by {split.memberHandle.split("@")[0]}
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div className="amount" style={{ fontSize: "var(--text-lg)", color: "var(--color-accent)" }}>
                    {formatAmount(split.amount, group.currency)}
                  </div>
                  <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                    earning yield
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
