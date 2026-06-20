import { buildStaticContentMarkdown } from "../content/ai-resources";

export function GET() {
  return new Response(buildStaticContentMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

