import type { Split } from "./schema"
import { nanoid } from "nanoid"

export function splitEqual(
  totalAmount: number,
  members: string[],
  paidBy: string
): Split[] {
  const perPerson = totalAmount / members.length
  return members
    .filter((m) => m !== paidBy)
    .map((member) => ({
      memberHandle: member,
      amount: perPerson.toFixed(2),
      claimToken: nanoid(16),
      claimStatus: "pending" as const,
      accruedYield: "0",
    }))
}

export function splitCustom(
  amounts: Record<string, number>,
  paidBy: string
): Split[] {
  return Object.entries(amounts)
    .filter(([member]) => member !== paidBy)
    .map(([member, amount]) => ({
      memberHandle: member,
      amount: amount.toFixed(2),
      claimToken: nanoid(16),
      claimStatus: "pending" as const,
      accruedYield: "0",
    }))
}

export function computeBalances(
  memberHandles: string[],
  expenses: Array<{ paidBy: string; splits: Split[] }>
): Record<string, number> {
  const balances: Record<string, number> = {}
  for (const h of memberHandles) balances[h] = 0

  for (const expense of expenses) {
    for (const split of expense.splits) {
      const amount = parseFloat(split.amount)
      balances[expense.paidBy] = (balances[expense.paidBy] ?? 0) + amount
      balances[split.memberHandle] = (balances[split.memberHandle] ?? 0) - amount
    }
  }

  return balances
}

export function formatAmount(amount: string | number, token = "USDC"): string {
  const n = typeof amount === "string" ? parseFloat(amount) : amount
  if (token === "USDC") return `$${n.toFixed(2)}`
  return `${n.toFixed(4)} STRK`
}
