import { pageMetadata } from "../content/metadata";
import Questionnaire from "./questionnaire";

export const metadata = pageMetadata({
  path: "/defensivemodernisationqa",
  title: "Defensive Modernisation Screening Questionnaire | Sketchmonk",
  description:
    "Tell us what you run, where it is exposed and how safely it can be changed, so Sketchmonk can scope a Defensive Modernisation Sprint and an initial estimate.",
});

export default function DefensiveModernisationQaPage() {
  return (
    <main className="min-h-screen bg-qa-paper pt-24 text-qa-ink">
      <Questionnaire />
    </main>
  );
}
