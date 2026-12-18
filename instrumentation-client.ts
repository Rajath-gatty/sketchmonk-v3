import Clarity from "@microsoft/clarity";

// Microsoft Clarity (session recordings and heatmaps). Runs once in the
// browser before the app becomes interactive. Skipped outside production
// builds so local development doesn't show up in the Clarity dashboard.
const CLARITY_PROJECT_ID = "v8fgafuyph";

if (process.env.NODE_ENV === "production") {
  try {
    Clarity.init(CLARITY_PROJECT_ID);
  } catch (error) {
    console.error("Clarity failed to initialise", error);
  }
}
