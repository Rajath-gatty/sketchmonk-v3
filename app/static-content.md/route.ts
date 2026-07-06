import { solutions } from "../content/solutions";

const projectPositioning = "Loved by Users. Backed by Technology.";

function buildStaticContentMarkdown() {
  return `# Sketchmonk Static Content

## Project Positioning

${projectPositioning}

## Service Summaries

${solutions
  .map(
    (solution) => `### ${solution.title}

${solution.summary}
`,
  )
  .join("\n")}
`;
}

export function GET() {
  return new Response(buildStaticContentMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

