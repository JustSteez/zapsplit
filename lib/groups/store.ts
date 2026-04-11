import type { Group, Expense, Split } from "./schema"
import { GroupSchema } from "./schema"
import { nanoid } from "nanoid"
import { z } from "zod"

const KEY = "zapsplit_groups"

function load(): Group[] {
  if (typeof window === "undefined") return []
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "[]")
    if (!Array.isArray(raw)) return []
    // Validate each group individually — a bad entry is skipped, not the whole store
    return raw
      .map((item) => GroupSchema.safeParse(item))
      .filter((r) => r.success)
      .map((r) => (r as { success: true; data: Group }).data)
  } catch {
    return []
  }
}

function save(groups: Group[]) {
  localStorage.setItem(KEY, JSON.stringify(groups))
}

export const groupStore = {
  getAll(): Group[] {
    return load()
  },

  getById(id: string): Group | undefined {
    return load().find((g) => g.id === id)
  },

  create(data: Omit<Group, "id" | "createdAt" | "expenses">): Group {
    const groups = load()
    const group: Group = {
      ...data,
      id: nanoid(),
      createdAt: new Date().toISOString(),
      expenses: [],
    }
    groups.push(group)
    save(groups)
    return group
  },

  addExpense(groupId: string, expense: Omit<Expense, "id" | "createdAt">): Expense {
    const groups = load()
    const group = groups.find((g) => g.id === groupId)
    if (!group) throw new Error("Group not found")

    const newExpense: Expense = {
      ...expense,
      id: nanoid(),
      createdAt: new Date().toISOString(),
    }
    group.expenses.push(newExpense)
    save(groups)
    return newExpense
  },

  updateSplit(groupId: string, expenseId: string, claimToken: string, updates: Partial<Split>) {
    const groups = load()
    const group = groups.find((g) => g.id === groupId)
    if (!group) return

    const expense = group.expenses.find((e) => e.id === expenseId)
    if (!expense) return

    const splitIdx = expense.splits.findIndex((s) => s.claimToken === claimToken)
    if (splitIdx === -1) return

    // Immutable update — never mutate stored objects in place
    expense.splits = [
      ...expense.splits.slice(0, splitIdx),
      { ...expense.splits[splitIdx], ...updates },
      ...expense.splits.slice(splitIdx + 1),
    ]
    save(groups)
  },

  findByClaim(claimToken: string): { group: Group; expense: Expense; split: Split } | null {
    const groups = load()
    for (const group of groups) {
      for (const expense of group.expenses) {
        const split = expense.splits.find((s) => s.claimToken === claimToken)
        if (split) return { group, expense, split }
      }
    }
    return null
  },
}
