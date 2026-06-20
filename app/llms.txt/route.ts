import { buildLlmsText } from "../content/ai-resources";

export function GET() {
  return new Response(buildLlmsText(), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
    },
  });
}

