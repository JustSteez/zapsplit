import { Footer } from "@/components/landing/Footer"
import { Zap } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Terms of Use — ZapSplit",
  description: "Acceptable use policy and guidelines for ZapSplit.",
}

export default function TermsOfUsePage() {
  return (
    <div style={{ background: "var(--color-bg)", minHeight: "100dvh" }}>
      <header style={{ borderBottom: "1px solid var(--color-border)", padding: "1rem 1.5rem" }}>
        <div style={{ maxWidth: "860px", margin: "0 auto" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.4rem", color: "var(--color-accent)", textDecoration: "none", fontWeight: 700, width: "fit-content" }}>
            <Zap size={16} /> ZapSplit
          </Link>
        </div>
      </header>

      <main style={{ maxWidth: "860px", margin: "0 auto", padding: "4rem 1.5rem" }}>
        <div style={{ marginBottom: "3rem" }}>
          <p style={{ color: "var(--color-muted)", fontSize: "var(--text-sm)", marginBottom: "0.5rem" }}>Last updated: April 10, 2026</p>
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "1rem" }}>Terms of Use</h1>
          <p style={{ color: "var(--color-muted)", lineHeight: 1.7 }}>
            This Terms of Use policy governs how you may access and interact with ZapSplit. It supplements our
            Terms & Conditions and Privacy Policy. Together, these three documents form the complete agreement
            between you and ZapSplit.
          </p>
        </div>

        <LegalSection title="1. Acceptable Use">
          <p>ZapSplit is designed for splitting shared, legitimate personal expenses between people who know and trust each other — dinner bills, travel costs, rent, event tickets, and similar. Examples of acceptable use:</p>
          <ul>
            <li>Splitting a restaurant bill among friends</li>
            <li>Sharing a vacation rental cost with family</li>
            <li>Dividing monthly household expenses with roommates</li>
            <li>Splitting a group gift purchase</li>
            <li>Shared subscription or service costs between colleagues</li>
          </ul>
        </LegalSection>

        <LegalSection title="2. Prohibited Uses">
          <p>The following uses are explicitly prohibited and will result in account termination:</p>

          <h4>2.1 Financial Crime</h4>
          <ul>
            <li>Using ZapSplit to layer, structure, or conceal proceeds of illegal activity</li>
            <li>Creating fake expenses to move funds between wallets</li>
            <li>Using ZapSplit to circumvent currency controls or sanctions</li>
            <li>Knowingly receiving or sending funds connected to criminal activity</li>
          </ul>

          <h4>2.2 Fraud and Deception</h4>
          <ul>
            <li>Creating false claim links to deceive other users</li>
            <li>Impersonating another person to gain access to their claim</li>
            <li>Sharing claim links publicly to defraud strangers</li>
            <li>Submitting inflated or fabricated expenses</li>
          </ul>

          <h4>2.3 Technical Abuse</h4>
          <ul>
            <li>Attempting to exploit smart contract vulnerabilities</li>
            <li>Reverse engineering or tampering with the ZapSplit frontend or API</li>
            <li>Automated scraping or bot activity without our consent</li>
            <li>Generating excessive API requests that degrade service for others</li>
            <li>Attempting to intercept or decrypt another user's confidential transfer</li>
          </ul>

          <h4>2.4 Illegal Content</h4>
          <ul>
            <li>Using expense descriptions or group names to transmit illegal, threatening, or harassing content</li>
            <li>Using the platform in any way that violates applicable local, national, or international law</li>
          </ul>
        </LegalSection>

        <LegalSection title="3. Claim Link Responsibility">
          <p>When you create an expense and generate claim links, you are solely responsible for:</p>
          <ul>
            <li><strong>Sharing links only with intended recipients.</strong> Claim links are permissionless — anyone who has the link can claim the funds.</li>
            <li><strong>Verifying recipient identity.</strong> ZapSplit does not verify that the person claiming a link is who you intended.</li>
            <li><strong>Revoking unused links.</strong> If a link is shared by mistake, reclaim the funds from your Vault immediately.</li>
          </ul>
          <p>ZapSplit is not liable for funds claimed by unintended recipients if you shared a link insecurely.</p>
        </LegalSection>

        <LegalSection title="4. Privacy Feature Usage">
          <p>ZapSplit's zero-knowledge privacy features (Tongo confidential transfers) are provided to protect legitimate financial privacy — not to facilitate illegal activity. Using privacy features to conceal proceeds of crime, evade law enforcement, or circumvent financial regulations is prohibited and may be reported to relevant authorities to the extent we are able.</p>
          <p>Privacy does not mean anonymity. Your Privy account is tied to your email address, and your Starknet wallet address is visible on-chain for any transaction you make.</p>
        </LegalSection>

        <LegalSection title="5. Yield and Staking">
          <p>Yield earned on unclaimed funds via Starknet staking is subject to the following conditions:</p>
          <ul>
            <li>Yield rates are variable and are not guaranteed by ZapSplit</li>
            <li>Staking is performed through Starknet's native delegation protocol — ZapSplit does not operate its own validators</li>
            <li>Unstaking may have a cooldown period depending on the pool; ZapSplit will display this clearly</li>
            <li>Yield is displayed in STRK. Fiat-equivalent value may fluctuate</li>
            <li>ZapSplit is not responsible for yield lost due to validator downtime or slashing</li>
          </ul>
        </LegalSection>

        <LegalSection title="6. Beta Disclaimer">
          <p>ZapSplit is currently in <strong>testnet beta</strong>. During this phase:</p>
          <ul>
            <li>All transactions occur on Starknet Sepolia testnet</li>
            <li>Testnet tokens (STRK, USDC) have no real monetary value</li>
            <li>The service may be interrupted, reset, or significantly changed without notice</li>
            <li>Data stored in your browser may be cleared during major updates</li>
            <li>We are not liable for any loss of testnet funds or data during the beta period</li>
          </ul>
          <p>We will announce the mainnet launch separately. Do not use ZapSplit for real-money transactions until mainnet is live and announced.</p>
        </LegalSection>

        <LegalSection title="7. Reporting Violations">
          <p>If you observe another user violating these Terms of Use, or if you discover a security vulnerability, please report it to us immediately:</p>
          <ul>
            <li>General violations: <a href="mailto:abuse@zapsplit.app" style={{ color: "var(--color-accent)" }}>abuse@zapsplit.app</a></li>
            <li>Security disclosures: <a href="mailto:security@zapsplit.app" style={{ color: "var(--color-accent)" }}>security@zapsplit.app</a></li>
          </ul>
          <p>We operate a responsible disclosure policy. Security researchers who report vulnerabilities in good faith will not face legal action and may be eligible for recognition or rewards.</p>
        </LegalSection>

        <LegalSection title="8. Changes to These Terms">
          <p>We may update these Terms of Use at any time. We will indicate the date of the most recent update at the top of this page. Significant changes will be announced via our social channels. Continued use of ZapSplit after changes are posted constitutes your agreement to the updated terms.</p>
        </LegalSection>

        <LegalSection title="9. Related Policies">
          <ul>
            <li><Link href="/privacy" style={{ color: "var(--color-accent)" }}>Privacy Policy</Link> — how we handle your data</li>
            <li><Link href="/terms" style={{ color: "var(--color-accent)" }}>Terms & Conditions</Link> — the full legal agreement</li>
          </ul>
        </LegalSection>

        <LegalSection title="10. Contact">
          <ul>
            <li>General: <a href="mailto:hello@zapsplit.app" style={{ color: "var(--color-accent)" }}>hello@zapsplit.app</a></li>
            <li>Legal: <a href="mailto:legal@zapsplit.app" style={{ color: "var(--color-accent)" }}>legal@zapsplit.app</a></li>
            <li>Security: <a href="mailto:security@zapsplit.app" style={{ color: "var(--color-accent)" }}>security@zapsplit.app</a></li>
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
      <div style={{ color: "var(--color-muted)", fontSize: "var(--text-base)", lineHeight: 1.8, display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {children}
      </div>
      <style>{`
        section h4 { color: var(--color-text); font-size: var(--text-base); margin: 1rem 0 0.5rem; }
        section ul { padding-left: 1.5rem; display: flex; flex-direction: column; gap: 0.4rem; }
        section li { line-height: 1.65; }
        section strong { color: var(--color-text); }
        section p { margin: 0; }
        section a { color: var(--color-accent); }
      `}</style>
    </section>
  )
}
