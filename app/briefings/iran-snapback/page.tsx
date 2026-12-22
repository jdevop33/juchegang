import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import IranSnapbackContent from "./iran-snapback-content"
import { BriefingBanner } from "@/components/briefing-banner"
import "./styles.css"

export const metadata = {
  alternates: { canonical: "/briefings/iran-snapback" },
  title: "Europe's Last Stand: The Iran Sanctions Showdown",
  description: "How Europe's desperate attempt to enforce Iran sanctions exposes the collapse of Western financial power and the rise of a new world order.",
  openGraph: {
    title: "Europe's Last Stand: The Iran Sanctions Showdown",
    description:
      "How Europe's desperate attempt to enforce Iran sanctions exposes the collapse of Western financial power and the rise of a new world order.",
    images: [{ url: "/images/brothers.jpg", width: 1200, height: 630, alt: "Juche briefing" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Europe's Last Stand: The Iran Sanctions Showdown",
    images: ["/images/brothers.jpg"],
  },
}

export default function IranSnapbackBriefing() {
  return (
    <main className="min-h-[100dvh] bg-river-depths text-cream">
      <JucheHeader />
  <BriefingBanner src="/images/briefing3banner.png" alt="Iran sanctions showdown" aspect="12/5" contain overlay="bottom" priority />
      {/* The banner image carries the title visually; this gives the page the
          one text heading that screen readers and search engines look for. */}
      <h1 className="sr-only">Europe&apos;s Last Stand: The Iran Sanctions Showdown</h1>
      <IranSnapbackContent />
      <JucheFooter />
    </main>
  )
}