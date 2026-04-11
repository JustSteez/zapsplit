"use client"

export const dynamic = "force-dynamic"

import { useParams, useRouter } from "next/navigation"
import { groupStore } from "@/lib/groups/store"
import { computeBalances, formatAmount } from "@/lib/groups/calc"
import { claimUrl, type ClaimPayload } from "@/lib/crypto/claimToken"
import { usePrivy } from "@privy-io/react-auth"
import { motion } from "framer-motion"
import { Plus, Copy, Check, Share2, Lock, TrendingUp, Clock } from "lucide-react"
import Link from "next/link"
import { useState, useEffect } from "react"
import { toast } from "sonner"
import type { Group, Expense } from "@/lib/groups/schema"

export default function GroupPage() {
  const { id } = useParams<{ id: string }>()
  const { user } = usePrivy()
  const router = useRouter()
  const [group, setGroup] = useState<Group | null>(null)
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  const myHandle = user?.email?.address ?? user?.google?.email ?? "you"

  useEffect(() => {
    const g = groupStore.getById(id)
    if (!g) router.replace("/dashboard")
    else setGroup(g)
  }, [id, router])

  if (!group) return null

  const balances = computeBalances(group.memberHandles, group.expenses)

  function buildPayload(token: string, expense: Expense, memberHandle: string): ClaimPayload {
    const split = expense.splits.find((s) => s.claimToken === token)
    return {
      token,
      groupId: group!.id,
      groupName: group!.name,
      groupEmoji: group!.emoji,
      currency: group!.currency,
      expenseId: expense.id,
      description: expense.description,
      amount: split?.amount ?? "0",
      memberHandle,
    }
  }

  async function copyClaimLink(token: string, expense: Expense, memberHandle: string) {
    const payload = buildPayload(token, expense, memberHandle)
    await navigator.clipboard.writeText(claimUrl(token, payload))
    setCopiedToken(token)
    toast.success("Claim link copied!")
    setTimeout(() => setCopiedToken(null), 2000)
  }

  async function shareClaimLink(token: string, expense: Expense, memberHandle: string) {
    const payload = buildPayload(token, expense, memberHandle)
    const url = claimUrl(token, payload)
    const amount = formatAmount(payload.amount, group!.currency)
    const text = `You owe me ${amount} for "${expense.description}" · Claim it privately on ZapSplit ⚡`
    if (navigator.share) {
      await navigator.share({ title: "ZapSplit claim", text, url })
    } else {
      await navigator.clipboard.writeText(`${text}\n${url}`)
      toast.success("Link copied!")
    }
  }

  return (
    <div>
      {/* Group header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ marginBottom: "2rem" }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
          <span style={{ fontSize: "2.5rem" }}>{group.emoji}</span>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: "var(--text-2xl)" }}>{group.name}</h1>
            <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
              {group.memberHandles.length} members · {group.currency}
            </p>
          </div>
          <Link
            href={`/group/${id}/expense/new`}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "0.625rem 1.25rem",
              borderRadius: "999px",
              background: "var(--color-accent)",
              color: "oklch(10% 0.005 260)",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "var(--text-sm)",
            }}
          >
            <Plus size={14} /> Add expense
          </Link>
        </div>

        {/* Balance strip */}
        <div
          style={{
            display: "flex",
            gap: "0.75rem",
            flexWrap: "wrap",
            padding: "1rem",
            borderRadius: "var(--radius-md)",
            background: "var(--color-surface)",
            border: "1px solid var(--color-border)",
          }}
        >
          {group.memberHandles.map((handle) => {
            const bal = balances[handle] ?? 0
            const isMe = handle === myHandle
            return (
              <div key={handle} style={{ display: "flex", flexDirection: "column", gap: "0.2rem" }}>
                <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
                  {isMe ? "You" : handle.split("@")[0]}
                </span>
                <span
                  className="amount"
                  style={{
                    fontSize: "var(--text-lg)",
                    color: bal > 0 ? "var(--color-accent)" : bal < 0 ? "var(--color-danger)" : "var(--color-muted)",
                  }}
                >
                  {bal > 0 ? "+" : ""}{formatAmount(Math.abs(bal), group.currency)}
                </span>
              </div>
            )
          })}
        </div>
      </motion.div>

      {/* Expenses */}
      {group.expenses.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            border: "1px dashed var(--color-border)",
            borderRadius: "var(--radius-xl)",
          }}
        >
          <p style={{ color: "var(--color-muted)", marginBottom: "1rem" }}>No expenses yet</p>
          <Link
            href={`/group/${id}/expense/new`}
            style={{ color: "var(--color-accent)", textDecoration: "none", fontWeight: 500 }}
          >
            Add the first one →
          </Link>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {group.expenses.map((expense, i) => (
            <motion.div
              key={expense.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
            >
              <ExpenseCard
                expense={expense}
                currency={group.currency}
                myHandle={myHandle}
                copiedToken={copiedToken}
                onCopy={(token, memberHandle) => copyClaimLink(token, expense, memberHandle)}
                onShare={(token, memberHandle) => shareClaimLink(token, expense, memberHandle)}
              />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

function ExpenseCard({
  expense,
  currency,
  myHandle,
  copiedToken,
  onCopy,
  onShare,
}: {
  expense: Expense
  currency: string
  myHandle: string
  copiedToken: string | null
  onCopy: (token: string, memberHandle: string) => void
  onShare: (token: string, memberHandle: string) => void
}) {
  const isPayer = expense.paidBy === myHandle
  const mySplit = expense.splits.find((s) => s.memberHandle === myHandle)

  const statusIcon: Record<string, React.ReactNode> = {
    pending: <Clock size={13} style={{ color: "var(--color-warning)" }} />,
    partial: <TrendingUp size={13} style={{ color: "var(--color-accent)" }} />,
    settled: <Check size={13} style={{ color: "var(--color-accent)" }} />,
  }

  return (
    <div
      style={{
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        padding: "1.25rem",
      }}
    >
      {/* Expense header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
        <div>
          <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>{expense.description}</div>
          <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)" }}>
            Paid by {expense.paidBy === myHandle ? "you" : expense.paidBy.split("@")[0]}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div className="amount" style={{ fontSize: "var(--text-xl)" }}>
            {formatAmount(expense.totalAmount, currency)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.3rem", justifyContent: "flex-end", marginTop: "0.2rem" }}>
            {statusIcon[expense.status]}
            <span style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", textTransform: "capitalize" }}>
              {expense.status}
            </span>
          </div>
        </div>
      </div>

      {/* Splits — show claim links if payer */}
      {isPayer && expense.splits.length > 0 && (
        <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          {expense.splits.map((split) => (
            <div
              key={split.claimToken}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.625rem 0.875rem",
                borderRadius: "var(--radius-md)",
                background: "var(--color-surface-2)",
              }}
            >
              <Lock size={12} style={{ color: "var(--color-accent)", flexShrink: 0 }} />
              <span style={{ flex: 1, fontSize: "var(--text-sm)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {split.memberHandle.split("@")[0]} · {formatAmount(split.amount, currency)}
              </span>
              <StatusBadge status={split.claimStatus} />
              {split.claimStatus === "pending" && (
                <>
                  <button
                    onClick={() => onShare(split.claimToken, split.memberHandle)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-muted)", display: "flex", padding: "0.25rem" }}
                    title="Share"
                  >
                    <Share2 size={14} />
                  </button>
                  <button
                    onClick={() => onCopy(split.claimToken, split.memberHandle)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: copiedToken === split.claimToken ? "var(--color-accent)" : "var(--color-muted)", display: "flex", padding: "0.25rem" }}
                    title="Copy link"
                  >
                    {copiedToken === split.claimToken ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      )}

      {/* My split — show claim link to myself if I owe */}
      {mySplit && mySplit.claimStatus === "pending" && (
        <div style={{ borderTop: "1px solid var(--color-border)", paddingTop: "1rem", marginTop: "0.5rem" }}>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginBottom: "0.5rem" }}>
            You owe {formatAmount(mySplit.amount, currency)} — claim link for you:
          </p>
          <button
            onClick={() => onCopy(mySplit.claimToken, mySplit.memberHandle)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.5rem 1rem",
              borderRadius: "var(--radius-sm)",
              border: "1px solid var(--color-border)",
              background: "var(--color-surface-2)",
              color: "var(--color-text)",
              cursor: "pointer",
              fontSize: "var(--text-sm)",
            }}
          >
            <Copy size={13} /> Copy your claim link
          </button>
        </div>
      )}
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    pending: "var(--color-warning)",
    claimed: "var(--color-accent)",
    expired: "var(--color-danger)",
  }
  return (
    <span
      style={{
        fontSize: "var(--text-xs)",
        color: colors[status] ?? "var(--color-muted)",
        padding: "0.1rem 0.4rem",
        borderRadius: "999px",
        border: `1px solid ${colors[status] ?? "var(--color-border)"}40`,
        textTransform: "capitalize",
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  )
}
