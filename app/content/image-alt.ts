// Alt text for content images, keyed by path. The same file is often reused
// across cards (home, solutions, industries, projects), so it is described
// once here. Describe what the image shows, not the card it sits in.
const imageAltText: Record<string, string> = {
  // Homepage domains and capability slides
  "/media/home/ai.png":
    "AI automation workflow with a start step, five action steps and an end step",
  "/media/home/cyber-security.png":
    "Threat intelligence dashboard mapping malicious IP indicators across a globe",
  "/media/home/defence.png":
    "Aerial thermal view of people moving through forest at night",
  "/media/home/robot.png": "Robotic arms working on an automated production line",
  "/media/home/security.png":
    "Security operators monitoring CCTV feeds on a control room video wall",

  // Industry and product photography
  "/media/industries/manufacturing.png":
    "Operator with a tablet directing autonomous mobile robots carrying pallets in a warehouse",
  "/media/project-consumer-platform-photo.png":
    "Fitness app shown on a phone, tablet and second tablet on a desk",
  "/media/project-defence-operations.png":
    "Defence operations room with maps and surveillance dashboards on multiple screens",
  "/media/project-enterprise-platform-photo.png":
    "Enterprise analytics dashboards across a wall of monitors",
  "/media/project-fintech-console-photo.png":
    "FinTech dashboard with charts and a secure wallet screen on a monitor, laptop and phone",
  "/media/project-healthcare-workflow-photo.png":
    "Patient record and video consultation screens on a monitor and tablet in a clinic",
  "/media/project-robotics-telemetry-photo.png":
    "Robotics telemetry dashboards on wall screens above a mobile robot",

  // Case studies and supporting projects
  "/media/projects/drdo.png":
    "Defence officer working at a command console with maps and surveillance feeds",
  "/media/projects/drdo2.jpg":
    "Thermal tactical display tracking vehicles and personnel during a field exercise",
  "/media/projects/security-orchestrations-tool.png":
    "Cleanstart security orchestration playbook linking case data, IP enrichment and a blacklist action",
  "/media/products/hero-bg.avif":
    "Security case management board with open, in-progress and pending cases on a laptop",
  "/media/projects/analyz-micro.avif":
    "Security case management board with open, in-progress and pending cases on a laptop",
  "/media/projects/fortai.jpg":
    "Security guard at a gate photographing an arriving car with a phone",
  "/media/services/ai-automation/ai-hero.jpg":
    "Security guard at a gate photographing an arriving car with a phone",
  "/media/projects/eventus.jpeg":
    "Eventus security alerts dashboard with alert counts, alerts by product and log trends",
  "/media/projects/threatx.jpg":
    "ThreatX threat intelligence dashboard mapping malicious IP indicators across a globe",
  "/media/products/analyze.jpeg":
    "Malware analysis dashboard with verdict overview and MITRE ATT&CK tactics",
  "/media/products/garagzy.jpeg":
    "Garagzy workshop overview dashboard with revenue, jobs and inventory alerts",
  "/media/projects/garagzy.jpeg":
    "Garagzy workshop overview dashboard with revenue, jobs and inventory alerts",
  "/media/projects/sportsdesk.jpg":
    "Sportdesk website showing admin dashboard, booking, course, student and facility management features",
  "/media/products/lear.jpeg":
    "Inventory system layers: mobile app, RFID scanner, inventory tracking and car plant",
  "/media/projects/lear.jpeg":
    "Inventory system layers: mobile app, RFID scanner, inventory tracking and car plant",
  "/media/projects/anscer-robotics.jpg":
    "ANSCER Robotics product line-up of PSR, AR and AGV series robots",
  "/media/projects/panda-terminal.webp":
    "Panda Terminal trading screen with a candlestick chart and transactions table",
  "/media/projects/ezkart.webp":
    "EzKart shopping app on a phone and laptop with grocery categories around a search bar",
  "/media/projects/dex.webp":
    "Decentralized exchange swap screen with a BUSD to USDC price chart",
  "/media/projects/cultsport.jpg":
    "Cultsport campaign page reading Sweat with the best trainers",

  // Solutions
  "/media/services/ai-automation/ai-robo.png":
    "Quadruped robot inspecting a car on an automated assembly line",
  "/media/services/business-solutions/business-chart.png":
    "Two colleagues reviewing an annual report dashboard on a monitor",
  "/media/services/cyber-security/hero-bg.avif":
    "Security case management board with open, in-progress and pending cases on a laptop",
  "/media/services/cyber-security/cyber-service-new.png":
    "Glowing shield with a keyhole over streams of binary code",
  "/media/services/ecommerce-solutions/e-commerce.png":
    "Shopper browsing clothing on an interactive in-store display",
  "/media/services/ed-tech/ed-tech.png":
    "Tutor and student working through a lesson on a tablet",
  "/media/services/saas-products/saas-01.png":
    "Product team discussing code around a developer's workstation",
  "/media/solutions/commerce-system.webp":
    "Warehouse worker scanning stock with a handheld scanner and tablet",
  "/media/solutions/defensive-modernization.png":
    "Scattered legacy blocks reassembling into a connected modern system",
  "/media/solutions/healthcare.webp":
    "Doctor showing a patient health data on a tablet",
  "/media/solutions/training-and-learning.webp":
    "Trainer guiding a colleague through an assembly line simulation course",
};

/** Alt text for an image, or `fallback` for images not described above. */
export function imageAlt(src: string, fallback: string) {
  return imageAltText[src] ?? fallback;
}
