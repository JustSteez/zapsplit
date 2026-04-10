"use client"

export const dynamic = "force-dynamic"

import { usePrivy } from "@privy-io/react-auth"
import { groupStore } from "@/lib/groups/store"
import { formatAmount, computeBalances } from "@/lib/groups/calc"
import { motion } from "framer-motion"
import { Plus, Users, ChevronRight, Zap } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import type { Group } from "@/lib/groups/schema"

export default function DashboardPage() {
  const { user } = usePrivy()
  const [groups, setGroups] = useState<Group[]>([])

  useEffect(() => {
    setGroups(groupStore.getAll())
  }, [])

  const userHandle = user?.email?.address ?? user?.google?.email ?? "you"

  return (
    <div>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
        <div>
          <h1 style={{ fontSize: "var(--text-2xl)", marginBottom: "0.25rem" }}>Your groups</h1>
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)" }}>
            {userHandle}
          </p>
        </div>
        <Link
          href="/group/new"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0.625rem 1.25rem",
            borderRadius: "999px",
            background: "var(--color-accent)",
            color: "oklch(10% 0.005 260)",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "var(--text-sm)",
          }}
        >
          <Plus size={15} />
          New group
        </Link>
      </div>

      {/* Groups list */}
      {groups.length === 0 ? (
        <EmptyState />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {groups.map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <GroupCard group={group} userHandle={userHandle} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

function GroupCard({ group, userHandle }: { group: Group; userHandle: string }) {
  const balances = computeBalances(group.memberHandles, group.expenses)
  const myBalance = balances[userHandle] ?? 0
  const settled = group.expenses.every((e) => e.status === "settled")
  const pendingCount = group.expenses.filter((e) => e.status !== "settled").length

  return (
    <Link
      href={`/group/${group.id}`}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: "1.25rem",
        background: "var(--color-surface)",
        border: "1px solid var(--color-border)",
        borderRadius: "var(--radius-lg)",
        textDecoration: "none",
        color: "inherit",
        transition: "border-color 0.15s",
      }}
    >
      <div
        style={{
          width: "2.75rem",
          height: "2.75rem",
          borderRadius: "var(--radius-md)",
          background: "var(--color-surface-2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.4rem",
          flexShrink: 0,
        }}
      >
        {group.emoji}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontWeight: 600, fontSize: "var(--text-base)", marginBottom: "0.2rem", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {group.name}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", color: "var(--color-muted)", fontSize: "var(--text-xs)" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <Users size={11} />
            {group.memberHandles.length}
          </span>
          {pendingCount > 0 && (
            <span style={{ color: "var(--color-warning)" }}>
              {pendingCount} pending
            </span>
          )}
          {settled && group.expenses.length > 0 && (
            <span style={{ color: "var(--color-accent)" }}>All settled ✓</span>
          )}
        </div>
      </div>

      <div style={{ textAlign: "right", flexShrink: 0 }}>
        {myBalance !== 0 && (
          <div
            className="amount"
            style={{
              fontSize: "var(--text-lg)",
              color: myBalance > 0 ? "var(--color-accent)" : "var(--color-danger)",
            }}
          >
            {myBalance > 0 ? "+" : ""}
            {formatAmount(Math.abs(myBalance), group.currency)}
          </div>
        )}
        <ChevronRight size={16} style={{ color: "var(--color-muted)", marginTop: "0.2rem" }} />
      </div>
    </Link>
  )
}

function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        textAlign: "center",
        padding: "5rem 2rem",
        border: "1px dashed var(--color-border)",
        borderRadius: "var(--radius-xl)",
      }}
    >
      <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🍽️</div>
      <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "0.5rem" }}>No groups yet</h2>
      <p style={{ color: "var(--color-muted)", marginBottom: "2rem", fontSize: "var(--text-sm)" }}>
        Create your first group to start splitting bills privately.
      </p>
      <Link
        href="/group/new"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.75rem 1.5rem",
          borderRadius: "999px",
          background: "var(--color-accent)",
          color: "oklch(10% 0.005 260)",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: "var(--text-sm)",
        }}
      >
        <Plus size={15} />
        Create a group
      </Link>
    </motion.div>
  )
}
