import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import { BriefingBanner } from "@/components/briefing-banner"
import InternationalIdeologiesContent from "./international-ideologies-content"

export const metadata = {
  alternates: { canonical: "/briefings/international-ideologies" },
  title: "International Ideologies: Plain-Language Guide",
  description:
    "A clear, accessible overview of how ideological belief systems shape world politics, based on peer‑reviewed scholarship.",
  openGraph: {
    title: "International Ideologies: Plain-Language Guide",
    description:
      "How belief systems shape world politics — explained simply, with sources.",
    images: [{ url: "/images/brothers.jpg", width: 1200, height: 630, alt: "Juche briefing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "International Ideologies: Plain-Language Guide",
    images: ["/images/brothers.jpg"],
  },
}

export default function InternationalIdeologiesPage() {
  return (
    <main className="min-h-[100dvh]" style={{ backgroundColor: '#0d1b2a', color: '#f0ebe3' }}>
      <JucheHeader />
      <BriefingBanner src="/images/coolgang2.png" alt="International ideologies" aspect="12/5" contain overlay="bottom" />
      <InternationalIdeologiesContent />
      <JucheFooter />
    </main>
  )
}


