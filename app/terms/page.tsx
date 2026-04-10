import { Footer } from "@/components/landing/Footer"
import { Zap } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Terms & Conditions — ZapSplit",
  description: "ZapSplit terms and conditions of service.",
}

export default function TermsPage() {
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
          <h1 style={{ fontSize: "var(--text-3xl)", marginBottom: "1rem" }}>Terms & Conditions</h1>
          <p style={{ color: "var(--color-muted)", lineHeight: 1.7 }}>
            Please read these Terms and Conditions carefully before using ZapSplit. By accessing or using our service, you agree to be bound by these terms. If you do not agree, do not use ZapSplit.
          </p>
        </div>

        <LegalSection title="1. Acceptance of Terms">
          <p>By creating an account, connecting a wallet, or using any feature of ZapSplit, you agree to these Terms and Conditions, our Privacy Policy, and our Terms of Use. These agreements constitute a legally binding contract between you and ZapSplit.</p>
          <p>We reserve the right to modify these terms at any time. Changes take effect immediately upon posting. Your continued use of the platform constitutes acceptance.</p>
        </LegalSection>

        <LegalSection title="2. Description of Service">
          <p>ZapSplit is a decentralized bill-splitting application that enables users to:</p>
          <ul>
            <li>Create groups and track shared expenses</li>
            <li>Send and receive payment claim links</li>
            <li>Execute private on-chain transfers using Tongo/STRK20 on Starknet</li>
            <li>Earn yield on unclaimed funds via Starknet staking</li>
          </ul>
          <p>ZapSplit is currently in <strong>mainnet beta</strong>. Features may change, be discontinued, or behave unexpectedly. Do not use ZapSplit with funds you cannot afford to lose during this period.</p>
        </LegalSection>

        <LegalSection title="3. Eligibility">
          <ul>
            <li>You must be at least 18 years old to use ZapSplit.</li>
            <li>You must not be a resident of a jurisdiction where use of cryptocurrency services is prohibited.</li>
            <li>You must not be on any government sanctions list (OFAC, EU, UN, etc.).</li>
            <li>You must have the legal capacity to enter into binding agreements in your jurisdiction.</li>
          </ul>
          <p>By using ZapSplit, you represent and warrant that you meet all of the above eligibility requirements.</p>
        </LegalSection>

        <LegalSection title="4. User Accounts and Wallets">
          <p>ZapSplit uses Privy to manage authentication and embedded Starknet wallets. By creating an account:</p>
          <ul>
            <li>You agree to Privy's terms of service and privacy policy</li>
            <li>You understand your private key is managed by Privy's secure enclave — ZapSplit never has access to it</li>
            <li>You are solely responsible for maintaining access to your login credentials (email, Google account, etc.)</li>
            <li>You accept that if you lose access to your authentication method, ZapSplit cannot recover your wallet</li>
          </ul>
        </LegalSection>

        <LegalSection title="5. Financial Risks">
          <p>Cryptocurrency and blockchain-based services carry significant risks. You acknowledge and accept that:</p>
          <ul>
            <li><strong>Volatility:</strong> STRK, ETH, and other tokens may change in value rapidly.</li>
            <li><strong>Smart contract risk:</strong> Bugs in Tongo, Starknet contracts, or Starkzap SDK could result in loss of funds.</li>
            <li><strong>Staking risk:</strong> Staking rewards are not guaranteed. Validators may be slashed or fail.</li>
            <li><strong>Real funds:</strong> Transactions occur on Starknet mainnet and involve real STRK/USDC with real monetary value. Only use funds you can afford to lose.</li>
            <li><strong>No insurance:</strong> Funds on ZapSplit are not insured by any government agency (FDIC, SIPC, etc.).</li>
            <li><strong>Irreversibility:</strong> Blockchain transactions are irreversible. ZapSplit cannot undo or reverse confirmed transactions.</li>
          </ul>
        </LegalSection>

        <LegalSection title="6. Prohibited Activities">
          <p>You agree not to use ZapSplit to:</p>
          <ul>
            <li>Launder money or engage in any form of financial crime</li>
            <li>Evade taxes or circumvent AML/KYC regulations</li>
            <li>Fund illegal activities or terrorism</li>
            <li>Harass, defraud, or deceive other users</li>
            <li>Exploit bugs or vulnerabilities in the platform (report them to us instead)</li>
            <li>Conduct automated or bot-driven transactions without our consent</li>
            <li>Resell or commercialize ZapSplit services without written permission</li>
          </ul>
          <p>Violation of these prohibitions may result in immediate account termination and reporting to relevant authorities.</p>
        </LegalSection>

        <LegalSection title="7. Intellectual Property">
          <p>ZapSplit and its original content, features, and functionality are owned by ZapSplit and protected by international copyright, trademark, and other intellectual property laws. You may not copy, reproduce, distribute, or create derivative works of our platform without express written permission.</p>
          <p>The ZapSplit name, logo, and brand are trademarks of ZapSplit. Use of our trademarks without prior written consent is prohibited.</p>
        </LegalSection>

        <LegalSection title="8. Third-Party Services">
          <p>ZapSplit integrates with third-party services including Privy, AVNU, Tongo, and Starknet infrastructure providers. We are not responsible for the availability, security, or terms of these services. Your use of third-party services is governed by their respective terms and policies.</p>
        </LegalSection>

        <LegalSection title="9. Limitation of Liability">
          <p>To the maximum extent permitted by applicable law, ZapSplit and its founders, developers, and contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:</p>
          <ul>
            <li>Loss of funds due to smart contract bugs or exploits</li>
            <li>Loss of funds due to incorrect claim link sharing</li>
            <li>Service downtime or unavailability</li>
            <li>Third-party service failures (Privy, AVNU, Starknet RPC outages)</li>
            <li>Any loss resulting from your failure to secure your authentication credentials</li>
          </ul>
          <p>ZapSplit's total liability to you for any cause shall not exceed $100 USD or the equivalent value in STRK.</p>
        </LegalSection>

        <LegalSection title="10. Disclaimer of Warranties">
          <p>ZapSplit is provided "as is" and "as available" without any warranties of any kind, express or implied, including but not limited to warranties of merchantability, fitness for a particular purpose, or non-infringement. We do not warrant that the service will be uninterrupted, error-free, or secure.</p>
        </LegalSection>

        <LegalSection title="11. Governing Law">
          <p>These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which ZapSplit is incorporated, without regard to conflict of law provisions. Any disputes shall be resolved through binding arbitration rather than in court, except where prohibited by law.</p>
        </LegalSection>

        <LegalSection title="12. Termination">
          <p>We reserve the right to terminate or suspend your access to ZapSplit at any time, without notice, for conduct that we determine violates these Terms or is otherwise harmful to ZapSplit, other users, or third parties.</p>
        </LegalSection>

        <LegalSection title="13. Contact">
          <ul>
            <li>Email: <a href="mailto:legal@zapsplit.app" style={{ color: "var(--color-accent)" }}>legal@zapsplit.app</a></li>
            <li>For privacy issues: <a href="mailto:privacy@zapsplit.app" style={{ color: "var(--color-accent)" }}>privacy@zapsplit.app</a></li>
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
      `}</style>
    </section>
  )
}
