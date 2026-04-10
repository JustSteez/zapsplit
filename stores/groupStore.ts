import { create } from "zustand"
import type { Group } from "@/lib/groups/schema"

interface GroupDraftState {
  name: string
  emoji: string
  members: string[]
  currency: "USDC" | "STRK"
  setName: (name: string) => void
  setEmoji: (emoji: string) => void
  setMembers: (members: string[]) => void
  setCurrency: (c: "USDC" | "STRK") => void
  reset: () => void
}

export const useGroupDraftStore = create<GroupDraftState>((set) => ({
  name: "",
  emoji: "🍽️",
  members: [],
  currency: "USDC",
  setName: (name) => set({ name }),
  setEmoji: (emoji) => set({ emoji }),
  setMembers: (members) => set({ members }),
  setCurrency: (currency) => set({ currency }),
  reset: () => set({ name: "", emoji: "🍽️", members: [], currency: "USDC" }),
}))
