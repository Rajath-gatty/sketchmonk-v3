import { buildServicesMarkdown } from "../content/ai-resources";

export function GET() {
  return new Response(buildServicesMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

