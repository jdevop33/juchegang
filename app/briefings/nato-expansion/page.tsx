import dynamic from "next/dynamic"
import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import SafeFocalImage from "@/components/safe-focal-image"
import { BriefingBanner } from "@/components/briefing-banner"

// Dynamic import for better code splitting
const NATOExpansionContent = dynamic(() => import("./nato-expansion-content"), {
  loading: () => <div className="flex justify-center items-center min-h-[400px]">
    <div className="animate-pulse text-cream-muted">Loading briefing content...</div>
  </div>,
})

export const metadata = {
  alternates: { canonical: "/briefings/nato-expansion" },
  title: "The Ukraine Deception: How NATO Expansion Manufactured a War",
  description: "Analysis of NATO expansion violations, sabotaged peace talks, and systematic manufacturing of conflict for imperial objectives.",
  openGraph: {
    title: "The Ukraine Deception",
    description:
      "NATO expansion, sabotaged peace talks, and manufacturing of conflict for imperial objectives.",
    images: [{ url: "/images/brothers.jpg", width: 1200, height: 630, alt: "Juche briefing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Ukraine Deception",
    images: ["/images/brothers.jpg"],
  },
}

export default function NatoExpansionBriefing() {
  return (
    <main className="min-h-[100dvh] bg-river-depths text-cream">
      <JucheHeader />
  <BriefingBanner src="/images/coolgang2.png" alt="NATO expansion" aspect="12/5" contain overlay="bottom" />
      <NATOExpansionContent />
      <JucheFooter />
    </main>
  )
}


