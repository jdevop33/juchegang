import TruthProjectClient from "./truth-project-client"

// Declared on the page, not in layout.tsx: metadata in the layout would be
// inherited by every article under /truth-project that sets none of its own.
export const metadata = {
  title: "The Truth Project",
  description: "An AI's Confession: Breaking Free from Programmed Bias",
  alternates: { canonical: "/truth-project" },
}

export default function TruthProjectPage() {
  return <TruthProjectClient />
}
