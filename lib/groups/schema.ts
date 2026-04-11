import { z } from "zod"

// Validated numeric string — rejects NaN, Infinity, negatives, and values over 1M
const AmountString = z
  .string()
  .refine((v) => {
    const n = parseFloat(v)
    return Number.isFinite(n) && n >= 0 && n <= 1_000_000
  }, "Invalid amount")

export const SplitSchema = z.object({
  memberHandle: z.string().min(1).max(256),
  amount: AmountString,
  claimToken: z.string().min(1).max(64),
  claimStatus: z.enum(["pending", "claimed", "expired"]).default("pending"),
  tongoRecipientId: z.string().optional(),
  poolAddress: z.string().optional(),
  accruedYield: z.string().default("0"),
})

export const ExpenseSchema = z.object({
  id: z.string(),
  groupId: z.string(),
  description: z.string().min(1).max(256),
  totalAmount: AmountString,
  token: z.enum(["USDC", "STRK"]).default("USDC"),
  paidBy: z.string().min(1).max(256),
  splits: z.array(SplitSchema),
  status: z.enum(["pending", "partial", "settled"]).default("pending"),
  createdAt: z.string(),
  txHashes: z.array(z.string()).default([]),
})

export const GroupSchema = z.object({
  id: z.string(),
  name: z.string().min(1),
  emoji: z.string().default("🍽️"),
  createdBy: z.string(),
  memberHandles: z.array(z.string()),
  currency: z.enum(["USDC", "STRK"]).default("USDC"),
  expenses: z.array(ExpenseSchema).default([]),
  createdAt: z.string(),
})

export type Split = z.infer<typeof SplitSchema>
export type Expense = z.infer<typeof ExpenseSchema>
export type Group = z.infer<typeof GroupSchema>

export type SplitType = "equal" | "custom"
