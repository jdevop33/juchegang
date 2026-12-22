export const metadata = {
  // Written out in full: the "— Juche GanG" suffix from the root layout's
  // title template does not reach routes below app/library/layout.tsx.
  title: "Slide Decks: Library — Juche GanG",
  description:
    "Presentations from the Juche GanG library on geopolitics, economics and history. View them online or download and share.",
  alternates: { canonical: "/library/decks" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
