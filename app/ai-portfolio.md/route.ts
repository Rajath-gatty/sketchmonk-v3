import { projects, supportingProjects } from "../content/projects";

const requiredPortfolioSignals = [
  "Security Orchestrations Tool",
  "DEX",
  "Cultsport Campaign Website",
  "Financial Management Solution",
] as const;

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function projectHeading(project: { client: string; title: string }) {
  if (project.client === "Cultsport" && project.title === "Campaign website") {
    return "Cultsport Campaign Website";
  }

  return `${project.client}: ${project.title}`;
}

function buildPortfolioMarkdown() {
  const featuredProjects = projects
    .map(
      (project) => `## ${projectHeading(project)}

Sector: ${project.sector}

${project.summary}
`,
    )
    .join("\n");

  const additionalProjects = supportingProjects
    .map(
      (project) => `## ${project.client}: ${titleCase(project.title)}

Sector: ${project.sector}

${project.description}
`,
    )
    .join("\n");

  return `# Sketchmonk AI Portfolio

${featuredProjects}
${additionalProjects}

Required portfolio signals:
${requiredPortfolioSignals.map((signal) => `- ${signal}`).join("\n")}
`;
}

export function GET() {
  return new Response(buildPortfolioMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

