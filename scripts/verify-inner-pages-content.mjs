import { readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();

function read(path) {
  return readFileSync(join(root, path), "utf8");
}

function assertIncludes(path, expected) {
  const content = read(path);
  if (!content.includes(expected)) {
    throw new Error(`${path} must include: ${expected}`);
  }
}

function assertNotIncludes(path, unexpected) {
  const content = read(path);
  if (content.includes(unexpected)) {
    throw new Error(`${path} must not include: ${unexpected}`);
  }
}

const homepage = read("app/page.tsx");
if (!homepage.includes("HeroSection") || !homepage.includes("CapabilitiesSection")) {
  throw new Error("Homepage structure changed or could not be verified.");
}

assertIncludes("app/content/solutions.ts", 'slug: "ai-automation"');
assertIncludes("app/content/solutions.ts", "Automation Done Right");
assertIncludes("app/content/solutions.ts", 'slug: "cyber-security"');
assertIncludes("app/content/solutions.ts", "AI Cybersecurity Products for Resilient Growth");
assertIncludes("app/content/solutions.ts", 'slug: "business-solutions"');
assertIncludes("app/content/solutions.ts", "Solutions Tailored for Visionaries");
assertIncludes("app/content/solutions.ts", 'slug: "saas-products"');
assertIncludes("app/content/solutions.ts", "Build SaaS Products That Power the Future");
assertIncludes("app/content/solutions.ts", 'slug: "ed-tech"');
assertIncludes("app/content/solutions.ts", "AI-Powered Learning For a Smarter Future");
assertIncludes("app/content/solutions.ts", 'slug: "health-tech"');
assertIncludes("app/content/solutions.ts", "Building the Future of Healthcare");
assertIncludes("app/content/solutions.ts", 'slug: "ecommerce-solutions"');
assertIncludes("app/content/solutions.ts", "From Idea to Checkout, We Build It All");
assertIncludes("app/content/solutions.ts", 'slug: "bespoke-websites"');
assertIncludes("app/content/solutions.ts", "Websites That Work. User flows That Convert.");

assertIncludes("app/content/projects.ts", 'slug: "security-orchestrations-tool"');
assertIncludes("app/content/projects.ts", 'slug: "dex"');
assertIncludes("app/content/projects.ts", 'slug: "cultsport-campaign-website"');
assertIncludes("app/content/projects.ts", 'slug: "financial-management-solution"');
assertIncludes(
  "app/projects/sections/projects-hero-section.tsx",
  "The Work We Ship To Critical Missions",
);

assertIncludes("app/content/site.ts", "/solutions/ai-automation");
assertIncludes("app/content/site.ts", "/solutions/bespoke-websites");
assertIncludes("app/ai-services.md/route.ts", "solutions");
assertIncludes("app/ai-services.md/route.ts", "solution.title");
assertNotIncludes("app/ai-services.md/route.ts", "requiredServiceSignals");
assertNotIncludes("app/ai-services.md/route.ts", "Required service signals");
assertIncludes("app/ai-portfolio.md/route.ts", "projects");
assertIncludes("app/ai-portfolio.md/route.ts", "supportingProjects");
assertIncludes("app/ai-portfolio.md/route.ts", "projectDisplayName(project)");
assertIncludes("app/ai-portfolio.md/route.ts", "capitalizeWords(project.title)");
assertNotIncludes("app/ai-portfolio.md/route.ts", "requiredPortfolioSignals");
assertNotIncludes("app/ai-portfolio.md/route.ts", "Required portfolio signals");
assertIncludes("app/static-content.md/route.ts", "Loved by Users. Backed by Technology.");

assertNotIncludes("app/page.tsx", "Automation Done Right");

console.log("Inner-page content verification passed.");
