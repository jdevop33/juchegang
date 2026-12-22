import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import { CorrectionsContent } from "./corrections-content"

export const metadata = {
  alternates: { canonical: "/corrections" },
  title: "Corrections & Updates | Juchegang",
  description:
    "Living document corrections log. We research, verify, and publish corrections publicly. Transparency is credibility.",
  openGraph: {
    title: "Corrections & Updates",
    description:
      "Living document corrections log. Transparency is credibility.",
  },
}

export default function CorrectionsPage() {
  return (
    <main className="min-h-[100dvh] bg-river-depths text-cream">
      <JucheHeader />
      <CorrectionsContent />
      <JucheFooter />
    </main>
  )
}
