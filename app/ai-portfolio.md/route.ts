import { projects, supportingProjects } from "../content/projects";

function capitalizeWords(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function projectDisplayName(project: { client: string; title: string }) {
  if (project.client === "Cultsport" && project.title === "Campaign website") {
    return `${project.client} ${capitalizeWords(project.title)}`;
  }

  return `${project.client}: ${project.title}`;
}

function buildPortfolioMarkdown() {
  const featuredProjects = projects
    .map(
      (project) => `## ${projectDisplayName(project)}

Sector: ${project.sector}

${project.summary}
`,
    )
    .join("\n");

  const additionalProjects = supportingProjects
    .map(
      (project) => `## ${project.client}: ${project.title}

Sector: ${project.sector}

${project.description}
`,
    )
    .join("\n");

  return `# Sketchmonk AI Portfolio

${featuredProjects}
${additionalProjects}
`;
}

export function GET() {
  return new Response(buildPortfolioMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

