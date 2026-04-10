import { Hero } from "@/components/landing/Hero"
import { Comparison } from "@/components/landing/Comparison"
import { HowItWorks } from "@/components/landing/HowItWorks"
import { PrivacyExplainer } from "@/components/landing/PrivacyExplainer"
import { TechStack } from "@/components/landing/TechStack"
import { FAQ } from "@/components/landing/FAQ"
import { CTA } from "@/components/landing/CTA"
import { Footer } from "@/components/landing/Footer"

export default function Home() {
  return (
    <main style={{ background: "var(--color-bg)" }}>
      <Hero />
      <Comparison />
      <HowItWorks />
      <PrivacyExplainer />
      <TechStack />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  )
}
