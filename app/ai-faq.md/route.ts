import { buildFaqMarkdown } from "../content/ai-resources";

export function GET() {
  return new Response(buildFaqMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

