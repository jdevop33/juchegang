import { JucheHeader } from "@/components/juche-header"
import { JucheFooter } from "@/components/juche-footer"
import BriefingsContent from "./briefings-content"

export const metadata = {
  title: "Briefings",
  description: "Primary-source briefings and research notes.",
  alternates: { canonical: "/briefings" },
}

export default function BriefingsIndexPage() {
  return (
    <main id="main-content" className="min-h-[100dvh] bg-river-depths text-cream selection:bg-sovereign-gold/30">
      <JucheHeader />
      <BriefingsContent />
      <JucheFooter />
    </main>
  )
}


