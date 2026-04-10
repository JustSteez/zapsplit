import { Footer } from "@/components/landing/Footer"
import { Zap } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Privacy Policy — ZapSplit",
  description: "How ZapSplit collects, uses, and protects your data.",
}

export default function PrivacyPage() {
  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100dvh" }}>
      {/* Nav */}
      <header style={{ borderBottom: "1px solid var(--color-border)", padding: "1rem 1.5rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", display: "flex", alignItems: "center", gap: "0.4rem" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--color-accent)", textDecoration: "none", fontWeight: 700 }}>
            <Zap size={16} /> ZapSplit
          </Link>
        </div>
      </header>

      <main style={{ maxWidth: "860px", margin: "0 auto", padding: "4rem 1.5rem" }}>
        <div style={{ marginBottom: "3rem" }}>
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", marginBottom: "0.5rem" }}>Last updated: April 10, 2026</p>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "1rem" }}>Privacy Policy</h1>
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-base)", lineHeight: 1.7 }}>
            ZapSplit ("we", "us", "our") is committed to protecting your privacy. This policy explains what data we collect,
            why we collect it, how we use it, and what rights you have over it. By using ZapSplit, you agree to this policy.
          </p>
        </div>

        <LegalSection title="1. Who We Are">
          <p>ZapSplit is a decentralized bill-splitting application built on Starknet. We provide tools for splitting shared expenses privately using zero-knowledge proof technology. We are not a financial institution, bank, or payment processor. We do not hold or custody your funds.</p>
        </LegalSection>

        <LegalSection title="2. Information We Collect">
          <h4>2.1 Information You Provide</h4>
          <ul>
            <li><strong>Email address</strong> — used for authentication via Privy. We do not store your email on our servers; it is processed by Privy (see Section 5).</li>
            <li><strong>Group names and expense descriptions</strong> — stored locally in your browser (localStorage) during the beta. Not transmitted to our servers.</li>
            <li><strong>Member handles (emails)</strong> — you enter these to identify group members. Stored locally in your browser.</li>
          </ul>

          <h4>2.2 Information Collected Automatically</h4>
          <ul>
            <li><strong>Starknet wallet address</strong> — derived from your Privy embedded wallet. Visible on the public blockchain for any transactions you make.</li>
            <li><strong>Transaction hashes</strong> — public blockchain records of on-chain activity. We do not control what is visible on Starknet.</li>
            <li><strong>Basic usage analytics</strong> — page views and interaction events via Vercel Analytics. No personally identifiable information is attached.</li>
          </ul>

          <h4>2.3 What We Do NOT Collect</h4>
          <ul>
            <li>Your private keys or seed phrases (managed entirely by Privy)</li>
            <li>Your transaction amounts (encrypted on-chain via Tongo ZK proofs)</li>
            <li>Payment history beyond what you store locally</li>
            <li>Biometric data, government IDs, or financial records</li>
          </ul>
        </LegalSection>

        <LegalSection title="3. How We Use Your Information">
          <ul>
            <li><strong>To provide the service</strong> — routing claim links, displaying group data, and facilitating on-chain transactions.</li>
            <li><strong>To improve the product</strong> — aggregated usage analytics help us identify bugs and improve UX. No individual data is analysed.</li>
            <li><strong>To communicate with you</strong> — if you contact us directly, we may respond using the email you provide.</li>
            <li><strong>To comply with law</strong> — we will disclose information if required by a valid legal process, to the extent we hold it.</li>
          </ul>
          <p>We do not sell, rent, or trade your personal information to third parties. Ever.</p>
        </LegalSection>

        <LegalSection title="4. On-Chain Data and Blockchain Privacy">
          <p>Starknet is a public blockchain. Any transaction you submit is permanently and publicly recorded. ZapSplit mitigates this through Tongo confidential transfers — your payment amounts and counterparties are ZK-encrypted on-chain. However:</p>
          <ul>
            <li>The existence of a transaction (that something happened) is public</li>
            <li>Your Starknet wallet address may be visible in transaction metadata</li>
            <li>On-chain data is immutable — we cannot delete it</li>
          </ul>
          <p>We strongly recommend you understand the public nature of blockchain before using ZapSplit for sensitive transactions.</p>
        </LegalSection>

        <LegalSection title="5. Third-Party Services">
          <ul>
            <li><strong>Privy</strong> — handles authentication and embedded wallet key management. See <a href="https://privy.io/privacy" target="_blank" rel="noopener noreferrer" style={{ color: "var(--color-accent)" }}>Privy's Privacy Policy</a>.</li>
            <li><strong>AVNU</strong> — processes gasless transaction sponsorship. Sees transaction calldata, not your identity.</li>
            <li><strong>Starknet RPC providers (Cartridge)</strong> — serve blockchain data. They see your wallet address and queries.</li>
            <li><strong>Vercel</strong> — hosts the application. May process IP addresses and request metadata per their policy.</li>
          </ul>
        </LegalSection>

        <LegalSection title="6. Data Retention">
          <p>During beta, all group and expense data is stored in your browser's localStorage. Clearing your browser data deletes it. We do not maintain server-side records of your groups or expenses. On-chain data is permanent.</p>
        </LegalSection>

        <LegalSection title="7. Your Rights">
          <ul>
            <li><strong>Access</strong> — you can view all your data by inspecting your browser's localStorage.</li>
            <li><strong>Deletion</strong> — clear your browser's localStorage to delete all off-chain ZapSplit data. On-chain data cannot be deleted.</li>
            <li><strong>Portability</strong> — your data is stored as plain JSON in localStorage and can be exported at any time.</li>
            <li><strong>GDPR / CCPA</strong> — if you are a resident of the EU or California, you have additional rights. Contact us at privacy@zapsplit.app.</li>
          </ul>
        </LegalSection>

        <LegalSection title="8. Security">
          <p>We take security seriously. Private keys are never accessible to ZapSplit — they are managed exclusively by Privy's secure enclave infrastructure. The AVNU API key used for gasless transactions is stored server-side and never exposed to the client. All connections use HTTPS/TLS. We recommend using a unique email for your ZapSplit account and enabling 2FA on your email provider.</p>
        </LegalSection>

        <LegalSection title="9. Children's Privacy">
          <p>ZapSplit is not intended for users under 18 years of age. We do not knowingly collect personal information from minors. If you believe a minor has provided us with personal information, contact us immediately at privacy@zapsplit.app.</p>
        </LegalSection>

        <LegalSection title="10. Changes to This Policy">
          <p>We may update this Privacy Policy from time to time. We will notify users of material changes by updating the "Last updated" date at the top of this page. Continued use of ZapSplit after changes constitutes acceptance of the updated policy.</p>
        </LegalSection>

        <LegalSection title="11. Contact">
          <p>Questions or concerns about this policy? Reach us at:</p>
          <ul>
            <li>Email: <a href="mailto:privacy@zapsplit.app" style={{ color: "var(--color-accent)" }}>privacy@zapsplit.app</a></li>
            <li>Twitter/X: <a href="https://x.com" style={{ color: "var(--color-accent)" }}>@zapsplit</a></li>
          </ul>
        </LegalSection>
      </main>

      <Footer />
    </div>
  )
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: "2.5rem" }}>
      <h2 style={{ fontSize: "var(--text-xl)", marginBottom: "1rem", paddingBottom: "0.5rem", borderBottom: "1px solid var(--color-border)" }}>
        {title}
      </h2>
      <div style={{
        color: "var(--color-muted)",
        fontSize: "var(--text-base)",
        lineHeight: 1.8,
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}>
        {children}
      </div>
      <style>{`
        section h4 { color: var(--color-text); font-size: var(--text-base); margin: 1rem 0 0.5rem; }
        section ul { padding-left: 1.5rem; display: flex; flex-direction: column; gap: 0.4rem; }
        section li { line-height: 1.65; }
        section a { color: var(--color-accent); }
        section p { margin: 0; }
      `}</style>
    </section>
  )
}
