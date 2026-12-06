import type { ProjectConfig } from "../src/types";

export const projectsDisclosure =
  "All projects shown here are illustrative demo content. They are not completed client work.";

export const projectCategories = ["All", "Cooling", "Heating", "Heat pumps", "Air quality", "Emergency"];

export const projects: ProjectConfig[] = [
  { id: "p1", title: "Central AC replacement", category: "Cooling", location: "Sample suburb", description: "Replacement of an aging central air conditioner with a correctly sized system.", image: "project1", before: "beforeA", after: "afterA", scope: ["Remove old condenser", "Install new condenser and coil", "Test and commission"] },
  { id: "p2", title: "Furnace upgrade", category: "Heating", location: "Sample neighborhood", description: "Furnace replacement with improved venting and a tidy utility area.", image: "project2", before: "beforeB", after: "afterB", scope: ["Remove old furnace", "Install new furnace", "Venting and airflow check"] },
  { id: "p3", title: "Heat pump installation", category: "Heat pumps", location: "Sample townhome", description: "Heat pump system providing heating and cooling in one unit.", image: "project3", scope: ["Outdoor unit install", "Line set and electrical", "Startup in both modes"] },
  { id: "p4", title: "Whole-home air purification", category: "Air quality", location: "Sample home", description: "Filtration upgrade added to an existing system.", image: "project4", scope: ["Duct inspection", "Purifier install", "Airflow verification"] },
  { id: "p5", title: "Zoned comfort upgrade", category: "Cooling", location: "Sample two-story home", description: "New thermostats and zoning to even out comfort between floors.", image: "project5", scope: ["Zoning panel", "Thermostat install", "Balance and test"] },
  { id: "p6", title: "Evening emergency AC repair", category: "Emergency", location: "Sample address", description: "Urgent cooling repair completed on a hot evening.", image: "project6", scope: ["Phone triage", "On-site diagnosis", "Repair and test"] },
];
