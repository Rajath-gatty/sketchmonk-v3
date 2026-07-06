import { solutions } from "../content/solutions";

const requiredServiceSignals = [
  "Automation Done Right",
  "AI Cybersecurity Products for Resilient Growth",
  "Websites That Work. User flows That Convert.",
] as const;

function buildServicesMarkdown() {
  return `# Sketchmonk AI Services and Solutions

${solutions
  .map(
    (solution) => `## ${solution.title}

${solution.summary}

Offerings:
${solution.offerings.map((offering) => `- ${offering.title}: ${offering.description}`).join("\n")}
`,
  )
  .join("\n")}

Required service signals:
${requiredServiceSignals.map((signal) => `- ${signal}`).join("\n")}
`;
}

export function GET() {
  return new Response(buildServicesMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

