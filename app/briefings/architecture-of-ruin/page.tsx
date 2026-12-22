import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import { LivingDocumentBadge } from "@/components/living-document-badge"
import { BriefingRail } from "@/components/briefing-rail"
import Link from "next/link"
import { ArchitectureOfRuinContent } from "./architecture-of-ruin-content"

export const metadata = {
  alternates: { canonical: "/briefings/architecture-of-ruin" },
  title: "The Architecture of Ruin | Juchegang",
  description:
    "What happens when you invite a superpower's weapons onto your soil to fight your neighbor. Six countries found out. Five of them are still paying.",
  openGraph: {
    title: "The Architecture of Ruin",
    description:
      "750 US military sites. 80 countries. $55 billion annually. Six case studies in what hosting really costs.",
    images: [
      {
        url: "/gallery/paektu-hero-1.webp",
        width: 1200,
        height: 630,
        alt: "Heaven Lake at Mount Paektu at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image" as const,
    title: "The Architecture of Ruin",
    images: ["/images/paektu-sunset.jpg"],
  },
}

export default function ArchitectureOfRuinPage() {
  return (
    <main className="min-h-[100dvh] bg-river-depths text-cream">
      <JucheHeader />

      {/* Classification Header */}
      <section className="border-b border-river-current pt-20 sm:pt-24">
        <div className="max-w-[1200px] mx-auto px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-sovereign-gold text-xs font-semibold tracking-[0.2em] uppercase">
              Strategic Assessment
            </p>
            <p className="text-cream-muted text-xs tracking-widest uppercase mt-1">
              Clearance: Level_01 // Ref: HOST-750
            </p>
            <div className="mt-2">
              <LivingDocumentBadge lastVerified="Mar 24, 2026" version="2.0" reportSlug="architecture-of-ruin" />
            </div>
          </div>
          <Link
            href="/briefings"
            className="text-sovereign-gold text-sm hover:underline underline-offset-4 transition-colors"
          >
            &larr; Back to Briefings
          </Link>
        </div>
      </section>

      <ArchitectureOfRuinContent />

      <BriefingRail />
      <JucheFooter />
    </main>
  )
}
