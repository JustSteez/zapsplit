"use client"

export const dynamic = "force-dynamic"

import { usePrivy } from "@privy-io/react-auth"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { groupStore } from "@/lib/groups/store"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, X, ArrowRight, ArrowLeft } from "lucide-react"
import { toast } from "sonner"

const EMOJIS = ["🍽️", "🏖️", "🎉", "🏠", "✈️", "🎵", "⚽", "🍕", "🎭", "🛒"]

export default function NewGroupPage() {
  const { user } = usePrivy()
  const router = useRouter()

  const [step, setStep] = useState(0)
  const [name, setName] = useState("")
  const [emoji, setEmoji] = useState("🍽️")
  const [newMember, setNewMember] = useState("")
  const [members, setMembers] = useState<string[]>([])
  const [currency, setCurrency] = useState<"USDC" | "STRK">("USDC")

  const myHandle = user?.email?.address ?? user?.google?.email ?? "you"

  function addMember() {
    const handle = newMember.trim().toLowerCase()
    if (!handle || members.includes(handle) || handle === myHandle) return
    setMembers([...members, handle])
    setNewMember("")
  }

  function removeMember(handle: string) {
    setMembers(members.filter((m) => m !== handle))
  }

  function create() {
    const allMembers = [myHandle, ...members]
    const group = groupStore.create({
      name,
      emoji,
      createdBy: myHandle,
      memberHandles: allMembers,
      currency,
    })
    toast.success("Group created!")
    router.push(`/group/${group.id}`)
  }

  const steps = [
    { title: "Name your group", subtitle: "What are you splitting?" },
    { title: "Add members", subtitle: "Who's in the group?" },
    { title: "Choose currency", subtitle: "USDC for stable, STRK for yield" },
  ]

  return (
    <div style={{ maxWidth: "520px", margin: "0 auto" }}>
      {/* Step indicator */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2.5rem" }}>
        {steps.map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              height: "3px",
              borderRadius: "99px",
              background: i <= step ? "var(--color-accent)" : "var(--color-border)",
              transition: "background 0.3s",
            }}
          />
        ))}
      </div>

      <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "0.5rem" }}>{steps[step].title}</h1>
      <p style={{ color: "var(--color-muted)", marginBottom: "2rem", fontSize: "var(--text-sm)" }}>
        {steps[step].subtitle}
      </p>

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Emoji picker */}
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
              {EMOJIS.map((e) => (
                <button
                  key={e}
                  onClick={() => setEmoji(e)}
                  style={{
                    width: "2.75rem",
                    height: "2.75rem",
                    borderRadius: "var(--radius-md)",
                    border: emoji === e ? "2px solid var(--color-accent)" : "1px solid var(--color-border)",
                    background: emoji === e ? "oklch(72% 0.22 145 / 0.1)" : "var(--color-surface)",
                    cursor: "pointer",
                    fontSize: "1.4rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "all 0.15s",
                  }}
                >
                  {e}
                </button>
              ))}
            </div>

            {/* Name input */}
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && name.trim() && setStep(1)}
              placeholder="e.g. Tokyo trip"
              style={{
                width: "100%",
                padding: "0.875rem 1rem",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--color-border)",
                background: "var(--color-surface)",
                color: "var(--color-text)",
                fontSize: "var(--text-lg)",
                outline: "none",
                transition: "border-color 0.15s",
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
              onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
            />
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Your handle */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.75rem 1rem",
                borderRadius: "var(--radius-md)",
                background: "oklch(72% 0.22 145 / 0.08)",
                border: "1px solid oklch(72% 0.22 145 / 0.2)",
                marginBottom: "1rem",
                fontSize: "var(--text-sm)",
              }}
            >
              <span style={{ fontSize: "1rem" }}>👤</span>
              <span style={{ flex: 1 }}>{myHandle}</span>
              <span style={{ color: "var(--color-accent)", fontSize: "var(--text-xs)" }}>You</span>
            </div>

            {/* Member input */}
            <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
              <input
                autoFocus
                value={newMember}
                onChange={(e) => setNewMember(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addMember()}
                placeholder="friend@email.com"
                style={{
                  flex: 1,
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-surface)",
                  color: "var(--color-text)",
                  fontSize: "var(--text-base)",
                  outline: "none",
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = "var(--color-accent)")}
                onBlur={(e) => (e.currentTarget.style.borderColor = "var(--color-border)")}
              />
              <button
                onClick={addMember}
                style={{
                  padding: "0.75rem 1rem",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-border)",
                  background: "var(--color-surface-2)",
                  color: "var(--color-text)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Members list */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {members.map((m) => (
                <div
                  key={m}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.625rem 1rem",
                    borderRadius: "var(--radius-md)",
                    background: "var(--color-surface)",
                    border: "1px solid var(--color-border)",
                    fontSize: "var(--text-sm)",
                  }}
                >
                  <span style={{ flex: 1 }}>{m}</span>
                  <button
                    onClick={() => removeMember(m)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "var(--color-muted)", display: "flex" }}
                  >
                    <X size={14} />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {([
                {
                  id: "USDC",
                  label: "USDC",
                  desc: "Stable value, pegged to $1. Best for everyday splits.",
                  icon: "💵",
                },
                {
                  id: "STRK",
                  label: "STRK",
                  desc: "Earns 4–6% APR while unclaimed. Best for larger amounts.",
                  icon: "⚡",
                },
              ] as const).map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCurrency(c.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    padding: "1.25rem",
                    borderRadius: "var(--radius-lg)",
                    border: currency === c.id ? "2px solid var(--color-accent)" : "1px solid var(--color-border)",
                    background: currency === c.id ? "oklch(72% 0.22 145 / 0.08)" : "var(--color-surface)",
                    cursor: "pointer",
                    textAlign: "left",
                    color: "var(--color-text)",
                    transition: "all 0.15s",
                  }}
                >
                  <span style={{ fontSize: "2rem" }}>{c.icon}</span>
                  <div>
                    <div style={{ fontWeight: 600, marginBottom: "0.25rem" }}>{c.label}</div>
                    <div style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>{c.desc}</div>
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "2.5rem" }}>
        {step > 0 ? (
          <button
            onClick={() => setStep(step - 1)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.25rem",
              borderRadius: "999px",
              border: "1px solid var(--color-border)",
              background: "transparent",
              color: "var(--color-muted)",
              cursor: "pointer",
              fontSize: "var(--text-sm)",
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>
        ) : (
          <div />
        )}

        {step < 2 ? (
          <button
            onClick={() => setStep(step + 1)}
            disabled={step === 0 && !name.trim()}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "999px",
              background: "var(--color-accent)",
              color: "oklch(10% 0.005 260)",
              border: "none",
              cursor: step === 0 && !name.trim() ? "not-allowed" : "pointer",
              opacity: step === 0 && !name.trim() ? 0.5 : 1,
              fontWeight: 600,
              fontSize: "var(--text-sm)",
              transition: "opacity 0.15s",
            }}
          >
            Continue <ArrowRight size={15} />
          </button>
        ) : (
          <button
            onClick={create}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
              borderRadius: "999px",
              background: "var(--color-accent)",
              color: "oklch(10% 0.005 260)",
              border: "none",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "var(--text-sm)",
            }}
          >
            Create group <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  )
}
