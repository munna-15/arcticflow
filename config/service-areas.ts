import type { ServiceAreaConfig } from "../src/types";

export const serviceAreas: ServiceAreaConfig = {
  intro:
    "We serve homeowners across the region below. Not sure whether your address is covered? Send us a request and we will confirm.",
  note: "Sample service area for demonstration only.",
  regions: [
    {
      state: "Texas",
      stateCode: "TX",
      cities: ["Dallas", "Plano", "Irving", "Frisco", "Garland", "Richardson"],
      coverage: "Primary coverage",
    },
    {
      state: "Texas",
      stateCode: "TX",
      cities: ["Fort Worth", "Arlington", "Grapevine", "Southlake"],
      coverage: "Extended coverage",
    },
  ],
};
