"use client"

export const dynamic = "force-dynamic"

import { useParams, useRouter } from "next/navigation"
import { groupStore } from "@/lib/groups/store"
import { splitEqual, splitCustom, formatAmount } from "@/lib/groups/calc"
import { generateClaimToken, claimUrl, type ClaimPayload } from "@/lib/crypto/claimToken"
import { usePrivy } from "@privy-io/react-auth"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Zap, Lock } from "lucide-react"
import { toast } from "sonner"
import type { Group } from "@/lib/groups/schema"

export default function NewExpensePage() {
  const { id } = useParams<{ id: string }>()
  const { user } = usePrivy()
  const router = useRouter()

  const [group, setGroup] = useState<Group | null>(null)
  const [description, setDescription] = useState("")
  const [amount, setAmount] = useState("")
  const [splitType, setSplitType] = useState<"equal" | "custom">("equal")
  const [customAmounts, setCustomAmounts] = useState<Record<string, string>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const myHandle = user?.email?.address ?? user?.google?.email ?? "you"

  useEffect(() => {
    const g = groupStore.getById(id)
    if (!g) router.replace("/dashboard")
    else setGroup(g)
  }, [id, router])

  if (!group) return null

  const otherMembers = group.memberHandles.filter((m) => m !== myHandle)
  const total = parseFloat(amount) || 0
  const perPerson = total / group.memberHandles.length

  function submit() {
    if (!description.trim() || !amount || isNaN(parseFloat(amount))) {
      toast.error("Please fill in all fields")
      return
    }

    setIsSubmitting(true)

    try {
    let splits =
      splitType === "equal"
        ? splitEqual(total, group!.memberHandles, myHandle)
        : splitCustom(
            Object.fromEntries(
              Object.entries(customAmounts).map(([k, v]) => [k, parseFloat(v) || 0])
            ),
            myHandle
          )

    // Generate claim tokens
    splits = splits.map((s) => ({ ...s, claimToken: generateClaimToken() }))

    const expense = groupStore.addExpense(id, {
      groupId: id,
      description: description.trim(),
      totalAmount: amount,
      token: group!.currency,
      paidBy: myHandle,
      splits,
      status: "pending",
      txHashes: [],
    })

    // Send email to each recipient (fire-and-forget, non-blocking)
    const payerName = myHandle.split("@")[0]
    const formattedAmount = `${parseFloat(amount).toFixed(2)}`
    for (const split of splits) {
      const payload: ClaimPayload = {
        token: split.claimToken,
        groupId: id,
        groupName: group!.name,
        groupEmoji: group!.emoji,
        currency: group!.currency,
        expenseId: expense.id,
        description: description.trim(),
        amount: split.amount,
        memberHandle: split.memberHandle,
      }
      fetch("/api/send-claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: split.memberHandle,
          claimUrl: claimUrl(split.claimToken, payload),
          payerName,
          description: description.trim(),
          amount: formattedAmount,
          currency: group!.currency,
          groupName: group!.name,
          groupEmoji: group!.emoji,
        }),
      }).catch(() => {
        // Email failure is non-critical — links still work
      })
    }

    toast.success("Expense added! Claim links sent by email.", {
      description: "Each person will receive an email with their private claim link.",
      duration: 5000,
    })

    router.push(`/group/${id}`)
    } catch (err) {
      console.error("Failed to create expense:", err)
      toast.error("Failed to create expense. Please try again.")
      setIsSubmitting(false)
    }
  }

  return (
    <div style={{ maxWidth: "520px", margin: "0 auto" }}>
      {/* Back */}
      <button
        onClick={() => router.back()}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          color: "var(--color-muted)",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "var(--text-sm)",
          marginBottom: "1.5rem",
          padding: 0,
        }}
      >
        <ArrowLeft size={15} /> Back
      </button>

      <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "0.5rem" }}>Add expense</h1>
      <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", marginBottom: "2rem" }}>
        {group.emoji} {group.name}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        {/* Description */}
        <Field label="What was it for?">
          <input
            autoFocus
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Dinner at Nobu"
            style={inputStyle}
            onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
            onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
          />
        </Field>

        {/* Amount */}
        <Field label={`Total amount (${group.currency})`}>
          <div style={{ position: "relative" }}>
            <span
              style={{
                position: "absolute",
                left: "1rem",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--color-muted)",
                fontFamily: "var(--font-serif)",
                fontStyle: "italic",
                fontSize: "1.1rem",
              }}
            >
              {group.currency === "USDC" ? "$" : "⚡"}
            </span>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              style={{ ...inputStyle, paddingLeft: "2.25rem", fontSize: "var(--text-xl)" }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
            />
          </div>
        </Field>

        {/* Split type */}
        <Field label="How to split?">
          <div style={{ display: "flex", gap: "0.5rem" }}>
            {(["equal", "custom"] as const).map((t) => (
              <button
                key={t}
                onClick={() => setSplitType(t)}
                style={{
                  flex: 1,
                  padding: "0.625rem",
                  borderRadius: "var(--radius-md)",
                  border: splitType === t ? "2px solid var(--color-accent)" : "1px solid var(--color-border)",
                  background: splitType === t ? "oklch(72% 0.22 145 / 0.08)" : "var(--color-surface)",
                  color: splitType === t ? "var(--color-accent)" : "var(--color-muted)",
                  cursor: "pointer",
                  fontWeight: splitType === t ? 600 : 400,
                  fontSize: "var(--text-sm)",
                  textTransform: "capitalize",
                  transition: "all 0.15s",
                }}
              >
                {t} split
              </button>
            ))}
          </div>
        </Field>

        {/* Split preview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={splitType}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            style={{
              background: "var(--color-surface)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-lg)",
              padding: "1rem",
            }}
          >
            <div style={{ fontSize: "var(--text-xs)", color: "var(--color-muted)", marginBottom: "0.75rem", display: "flex", alignItems: "center", gap: "0.4rem" }}>
              <Lock size={11} />
              All payments will be ZK-private on Starknet
            </div>

            {/* You (payer) */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0.5rem 0",
                borderBottom: "1px solid var(--color-border)",
                marginBottom: "0.5rem",
              }}
            >
              <span style={{ fontSize: "var(--text-sm)", color: "var(--color-accent)" }}>You (paid)</span>
              <span className="amount" style={{ fontSize: "var(--text-base)", color: "var(--color-accent)" }}>
                {formatAmount(total, group.currency)}
              </span>
            </div>

            {/* Others */}
            {otherMembers.map((member) => (
              <div
                key={member}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.5rem 0",
                }}
              >
                <span style={{ fontSize: "var(--text-sm)", color: "var(--color-muted)" }}>
                  {member.split("@")[0]}
                </span>
                {splitType === "equal" ? (
                  <span className="amount" style={{ fontSize: "var(--text-base)" }}>
                    {formatAmount(perPerson, group.currency)}
                  </span>
                ) : (
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={customAmounts[member] ?? ""}
                    onChange={(e) => setCustomAmounts({ ...customAmounts, [member]: e.target.value })}
                    placeholder="0.00"
                    style={{
                      width: "100px",
                      padding: "0.375rem 0.625rem",
                      borderRadius: "var(--radius-sm)",
                      border: "1px solid var(--color-border)",
                      background: "var(--color-surface-2)",
                      color: "var(--color-text)",
                      fontSize: "var(--text-sm)",
                      textAlign: "right",
                    }}
                  />
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Submit */}
        <button
          onClick={submit}
          disabled={isSubmitting}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
            padding: "1rem",
            borderRadius: "999px",
            background: "var(--color-accent)",
            color: "oklch(10% 0.005 260)",
            border: "none",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            opacity: isSubmitting ? 0.7 : 1,
            fontWeight: 700,
            fontSize: "var(--text-base)",
            transition: "opacity 0.15s",
          }}
        >
          <Zap size={16} />
          {isSubmitting ? "Creating..." : "Add expense + generate links"}
        </button>
      </div>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "0.875rem 1rem",
  borderRadius: "var(--radius-md)",
  border: "1px solid var(--color-border)",
  background: "var(--color-surface)",
  color: "var(--color-text)",
  fontSize: "var(--text-base)",
  outline: "none",
  transition: "border-color 0.15s",
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label style={{ display: "block", fontSize: "var(--text-sm)", color: "var(--color-muted)", marginBottom: "0.5rem", fontWeight: 500 }}>
        {label}
      </label>
      {children}
    </div>
  )
}
