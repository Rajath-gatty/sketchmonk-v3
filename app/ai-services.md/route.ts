import { solutions } from "../content/solutions";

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
`;
}

export function GET() {
  return new Response(buildServicesMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

