import type { Metadata } from "next";
import Questionnaire from "./questionnaire";
import { isRole } from "./questions";

export const metadata: Metadata = {
  title: "Agentic Transformation – Technical Screening Questionnaire | Sketchmonk",
  description:
    "Tell us how your systems work so Sketchmonk can propose a realistic approach and an initial estimate for bringing AI agents into them.",
  alternates: {
    canonical: "/aitransformationqa",
  },
  // Shared by direct link with prospects, so kept out of search results
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AiTransformationQaPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  // Invite links open the right part: /aitransformationqa?role=technical
  const { role } = await searchParams;

  return (
    <main className="min-h-screen bg-qa-paper pt-24 text-qa-ink">
      <Questionnaire initialRole={isRole(role) ? role : undefined} />
    </main>
  );
}
