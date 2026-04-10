# ZapSplit

> **Split bills privately in Bitcoin. No wallet. No gas fees. Yield while you wait.**

Live demo: **[zapsplit-eta.vercel.app](https://zapsplit-eta.vercel.app)**

Built for the [Starkzap Developer Bounty](https://thewp1.xyz/DeveloperBounty) — powered by [Starknet](https://starknet.io) + [Starkzap SDK v2](https://starkzap.io).

---

## Overview

ZapSplit is a group expense splitter that brings **privacy, zero gas fees, and passive yield** to everyday bill splitting — powered by Starknet's unique primitives.

| Feature | How it works |
|---|---|
| **No wallet needed** | Privy social login (email/Google) — Starknet wallet auto-created in the background |
| **Gasless** | AVNU Paymaster sponsors every transaction — users pay nothing |
| **ZK-private payments** | Tongo/STRK20 confidential transfers — payment amounts are encrypted on-chain |
| **Yield while waiting** | Unclaimed funds auto-stake at 4–6% APR via Starknet native staking |
| **One-tap claim** | Recipients get a magic link, connect, and claim in under 10 seconds |

---

## Starkzap SDK v2 — Modules Used

ZapSplit uses all four core modules of the Starkzap SDK:

| Module | Usage |
|---|---|
| **Wallets** | Privy social login → Starknet embedded wallet creation |
| **Paymaster** | AVNU-powered gas sponsorship for all user transactions |
| **Confidential Payments** | Tongo ZK-private STRK20 transfers (amounts hidden on-chain) |
| **Staking** | Auto-stake unclaimed escrow funds to earn native STRK yield |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router, TypeScript, Turbopack) |
| Web3 | Starkzap SDK v2 + Starknet.js |
| Auth & Wallets | Privy (email/social → embedded Starknet wallet) |
| Gas Sponsorship | AVNU Paymaster |
| Privacy | Tongo / STRK20 confidential transfers |
| Staking | Starknet native delegation pools |
| State | Zustand + localStorage (MVP, no backend) |
| Animations | Framer Motion |
| Styling | CSS custom properties (oklch palette, dark luxury) |

---

## User Flow

```
1. Sign in with email or Google (10 seconds, no extension/wallet install)
         ↓
2. Create a group → Name it, add members
         ↓
3. Add an expense → Set amount, description, split (equal or custom)
         ↓
4. ZapSplit generates a private claim link for each person
         ↓
5. Share links via chat / copy-paste
         ↓
6. Friend opens link → Logs in → Taps "Claim"
         ↓
7. Tongo ZK-private transfer executes on Starknet — amount encrypted on-chain
         ↓
8. Unclaimed funds earn ~4.2% APR staking yield in the meantime
```

---

## Architecture

```
zapsplit/
├── app/
│   ├── (app)/                    # Auth-gated shell
│   │   ├── layout.tsx            # Header + Privy auth gate
│   │   ├── dashboard/page.tsx    # Group list + balances
│   │   ├── group/
│   │   │   ├── new/page.tsx      # 3-step group wizard
│   │   │   └── [id]/
│   │   │       ├── page.tsx      # Group detail + expense cards
│   │   │       └── expense/new/page.tsx  # Add expense + split picker
│   │   └── vault/page.tsx        # Unclaimed funds + live yield
│   ├── claim/[token]/page.tsx    # Public claim page (no auth required to view)
│   ├── api/paymaster/route.ts    # AVNU key proxy (secret stays server-side)
│   ├── privacy/page.tsx          # Privacy Policy
│   ├── terms/page.tsx            # Terms & Conditions
│   └── terms-of-use/page.tsx    # Terms of Use
│
├── components/
│   ├── landing/                  # Landing page sections
│   │   ├── Hero.tsx
│   │   ├── Comparison.tsx        # ZapSplit vs Venmo/PayPal table
│   │   ├── HowItWorks.tsx
│   │   ├── PrivacyExplainer.tsx
│   │   ├── TechStack.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   └── providers.tsx             # Privy + client-side provider tree
│
├── lib/
│   ├── starkzap/
│   │   ├── client.ts             # Singleton StarkZap instance
│   │   ├── wallets.ts            # Wallet creation + address helpers
│   │   ├── confidential.ts       # Tongo ZK transfer wrappers
│   │   └── staking.ts            # Stake / unstake / yield helpers
│   ├── groups/
│   │   ├── schema.ts             # Zod types: Group, Expense, Split
│   │   ├── store.ts              # localStorage CRUD
│   │   └── calc.ts               # Balance math
│   └── crypto/
│       └── claimToken.ts         # HMAC-based claim token gen/verify
│
└── stores/
    ├── authStore.ts              # Privy wallet address + login state
    └── groupStore.ts             # Active group state
```

---

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/juststeez/zapsplit
cd zapsplit
npm install

# 2. Configure environment
cp .env.example .env.local
# Edit .env.local — see table below
```

**Required env vars:**

| Variable | Where to get it | Notes |
|---|---|---|
| `NEXT_PUBLIC_PRIVY_APP_ID` | [dashboard.privy.io](https://dashboard.privy.io) | Public — safe in frontend |
| `PRIVY_APP_SECRET` | dashboard.privy.io → App Settings | Server-only, never expose |
| `NEXT_PUBLIC_STARKNET_NETWORK` | — | `sepolia` for testnet, `mainnet` for prod |
| `NEXT_PUBLIC_TONGO_CONTRACT` | [tongo.fi](https://tongo.fi) | STRK20 contract address on Starknet |
| `AVNU_API_KEY` | [avnu.fi](https://avnu.fi) | Optional on Sepolia testnet |
| `NEXT_PUBLIC_APP_URL` | — | Your deployment URL |

```bash
# 3. Run dev server
npm run dev
# → http://localhost:3000
```

---

## Deploy to Vercel

```bash
npm install -g vercel
vercel login
vercel --prod
```

Then add all env vars in the [Vercel dashboard](https://vercel.com) under **Settings → Environment Variables**, and add your Vercel domain to the allowed origins list in the [Privy dashboard](https://dashboard.privy.io).

---

## Testnet Beta

ZapSplit currently runs on **Starknet Sepolia testnet**. All transactions use testnet STRK/USDC which have no monetary value. Mainnet launch will be announced separately.

Get testnet STRK from the [Starknet faucet](https://starknet-faucet.vercel.app).

---

## Privacy Model

ZapSplit is designed around financial privacy:

- **Payment amounts** are ZK-encrypted on-chain via Tongo confidential transfers — nobody can see how much you sent
- **Group data** (names, expenses) is stored only in your browser's localStorage — never on our servers
- **Wallet keys** are managed by Privy's secure enclave — ZapSplit never touches your private key
- **What is public**: that a transaction occurred, and your Starknet wallet address

---

## Legal

- [Privacy Policy](https://zapsplit-eta.vercel.app/privacy)
- [Terms & Conditions](https://zapsplit-eta.vercel.app/terms)
- [Terms of Use](https://zapsplit-eta.vercel.app/terms-of-use)

---

## Contributing

Issues and PRs welcome. For security vulnerabilities, email security@zapsplit.app — do not open a public issue.

---

## License

MIT
