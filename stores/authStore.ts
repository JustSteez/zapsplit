import { create } from "zustand"

interface AuthState {
  walletAddress: string | null
  tongoPrivateKey: string | null
  isConnected: boolean
  setWallet: (address: string) => void
  setTongoKey: (key: string) => void
  disconnect: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  walletAddress: null,
  tongoPrivateKey: null,
  isConnected: false,

  setWallet: (address) =>
    set({ walletAddress: address, isConnected: true }),

  setTongoKey: (key) =>
    set({ tongoPrivateKey: key }),

  disconnect: () =>
    set({ walletAddress: null, tongoPrivateKey: null, isConnected: false }),
}))
