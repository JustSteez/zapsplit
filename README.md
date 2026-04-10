# ⚡ ZapSplit

> **Split bills privately in Bitcoin. No wallets. No gas fees. Yield while you wait.**

Built for the [Starkzap Developer Bounty](https://thewp1.xyz/DeveloperBounty) — powered by [Starknet](https://starknet.io) + [Starkzap SDK v2](https://starkzap.io).

---

## What It Does

ZapSplit is a group expense splitter that makes every split **private, gasless, and yield-bearing**:

| Feature | How |
|---|---|
| **No wallet needed** | Privy social login — email or Google, Starknet account auto-created |
| **Gasless** | AVNU Paymaster sponsors all transactions |
| **ZK-private payments** | Tongo/STRK20 confidential transfers — amounts encrypted on-chain |
| **Yield while waiting** | Unclaimed STRK auto-stakes at 4–6% APR |
| **One-tap claim** | Recipients get a magic link, claim in under 10 seconds |

---

## Starkzap SDK Modules Used

- **Wallets** — Privy social login → Starknet embedded wallet
- **Paymaster** — AVNU gasless for all transactions
- **Confidential Payments** — Tongo ZK-private transfers (STRK20)
- **Staking** — Auto-stake unclaimed funds to earn yield

---

## Tech Stack

- **Next.js 15** (App Router, TypeScript)
- **Starkzap SDK v2** — core Web3 layer
- **Privy** — auth + embedded wallets
- **Framer Motion** — animations
- **Tailwind CSS v4** + CSS custom properties — dark luxury design
- **Zustand** + **TanStack Query** — state management
- **Sonner** — toasts

---

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/yourusername/zapsplit
cd zapsplit
npm install

# 2. Configure environment
cp .env.example .env.local
# Fill in your Privy App ID, AVNU API key, and Tongo contract address

# 3. Run dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Environment Variables

See [`.env.example`](.env.example) for all required variables.

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_PRIVY_APP_ID` | Privy app ID (from dashboard.privy.io) |
| `PRIVY_APP_SECRET` | Privy server secret |
| `AVNU_API_KEY` | AVNU Paymaster key (gasless txs) |
| `NEXT_PUBLIC_STARKNET_NETWORK` | `sepolia` or `mainnet` |
| `NEXT_PUBLIC_TONGO_CONTRACT` | Tongo contract on Starknet |

---

## User Flow

```
1. Sign in with email (10 seconds, no wallet install)
       ↓
2. Create a group → Add an expense → Set the split
       ↓
3. Share private claim links with each person
       ↓
4. Friend opens link → Signs in → Taps "Claim"
       ↓
5. ZK-private transfer on Starknet — amount hidden on-chain
       ↓
6. Unclaimed funds earn staking yield in the meantime
```

---

## Architecture

```
app/
├── (app)/            # Auth-gated app shell
│   ├── dashboard/    # Group list
│   ├── group/[id]/   # Group detail + expense cards
│   │   └── expense/new/  # Add expense flow
│   └── vault/        # Unclaimed funds + yield
├── claim/[token]/    # Public claim page (recipients land here)
└── api/paymaster/    # AVNU key proxy (keeps key server-side)

lib/
├── starkzap/         # SDK wrappers (wallet, confidential, staking)
├── groups/           # Schema, store, split math
└── crypto/           # Claim token generation
```

---

## Deploy to Vercel

Set all environment variables in the Vercel dashboard, then:

```bash
npx vercel --prod
```

---

## Built With on Starknet

This project uses Starknet's unique primitives:
- **Account Abstraction** — gasless UX via session keys
- **STRK20** — confidential ERC-20 standard with ZK privacy
- **Native staking** — STRK staking built into the protocol
