import type { Metadata } from "next"
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
})

export const metadata: Metadata = {
  title: "ZapSplit — Split bills privately in Bitcoin",
  description:
    "Split expenses with friends using Bitcoin. Zero-knowledge privacy, gasless transactions, yield while you wait. Powered by Starknet.",
  openGraph: {
    title: "ZapSplit",
    description: "Split bills privately in Bitcoin. No wallets needed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ZapSplit — Private Bitcoin Bill Splitting",
    description: "Split bills in BTC. Private on-chain. Yield while you wait.",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
        style={{
          fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
          background: "var(--color-bg)",
          color: "var(--color-text)",
        }}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
