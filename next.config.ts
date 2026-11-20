import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      // The AI transformation questionnaire posts up to 10 MB of attachments
      // (see ATTACHMENTS in app/aitransformationqa/questions.ts).
      bodySizeLimit: "12mb",
    },
  },
};

export default nextConfig;
