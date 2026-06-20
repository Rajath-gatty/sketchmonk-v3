import { buildPortfolioMarkdown } from "../content/ai-resources";

export function GET() {
  return new Response(buildPortfolioMarkdown(), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
    },
  });
}

