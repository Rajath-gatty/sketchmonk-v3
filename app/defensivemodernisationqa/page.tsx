import type { Metadata } from "next";
import Questionnaire from "./questionnaire";

export const metadata: Metadata = {
  title: "Defensive Modernisation Sprint – Technical Screening Questionnaire | Sketchmonk",
  description:
    "Tell us what you run, where it is exposed and how safely it can be changed, so Sketchmonk can scope a Defensive Modernisation Sprint and an initial estimate.",
  alternates: {
    canonical: "/defensivemodernisationqa",
  },
  // Shared by direct link with prospects, so kept out of search results
  robots: {
    index: false,
    follow: false,
  },
};

export default function DefensiveModernisationQaPage() {
  return (
    <main className="min-h-screen bg-qa-paper pt-24 text-qa-ink">
      <Questionnaire />
    </main>
  );
}
