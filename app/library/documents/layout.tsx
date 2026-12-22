export const metadata = {
  // Written out in full: the "— Juche GanG" suffix from the root layout's
  // title template does not reach routes below app/library/layout.tsx.
  title: "Documents & Reports: Library — Juche GanG",
  description:
    "Reports, essays and fact-checks from the Juche GanG library. Read them online or download and share.",
  alternates: { canonical: "/library/documents" },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
