import type { ImageAsset } from "../src/types";

/**
 * Central image manifest. To use real photography:
 * 1. Put the file in public/images/ (webp/png/avif).
 * 2. Change `src`, keep `width`/`height` accurate, delete `placeholder: true`.
 * `brief` describes the ideal photo for each slot.
 */
export const images: Record<string, ImageAsset> = {
  hero: {
    src: "/images/hero-2.avif",
    width: 1920,
    height: 1080,
    alt: "Professional HVAC technician servicing an outdoor air conditioning unit at a modern residential home",
    brief:
      "Technician in uniform working on an outdoor AC condenser, natural daylight, residential background. 16:9.",
  },
  acRepair: {
    src: "/images/ac-repair.webp",
    width: 1200,
    height: 900,

    motif: "snowflake",
    tone: "blue",
    alt: "Technician testing an outdoor air conditioning unit with a gauge set",
    brief:
      "Close-up of technician diagnosing an outdoor AC unit with gauges. 4:3.",
  },
  acInstall: {
    src: "/images/ac-install.webp",
    width: 1200,
    height: 900,

    motif: "fan",
    tone: "navy",
    alt: "New residential air conditioner condenser installed beside a house",
    brief: "Newly installed residential condenser on a pad beside a home. 4:3.",
  },
  heatingRepair: {
    src: "/images/heating-repair.webp",
    width: 1200,
    height: 900,

    motif: "flame",
    tone: "warm",
    alt: "Technician inspecting the burner assembly of a gas furnace",
    brief: "Technician inspecting a furnace with panel removed. 4:3.",
  },
  furnace: {
    src: "/images/furnace.webp",
    width: 1200,
    height: 900,

    motif: "flame",
    tone: "navy",
    alt: "Residential furnace newly installed in a clean utility room",
    brief:
      "Clean, modern residential furnace installation in a utility room. 4:3.",
  },
  heatPump: {
    src: "/images/heat-pump.webp",
    width: 1200,
    height: 900,

    motif: "wind",
    tone: "blue",
    alt: "Heat pump outdoor unit being installed on a home exterior wall",
    brief:
      "Heat pump outdoor unit installation, line set and wall mount visible. 4:3.",
  },
  maintenance: {
    src: "/images/maintenance.webp",
    width: 1200,
    height: 900,

    motif: "clipboard",
    tone: "blue",
    alt: "Technician cleaning and inspecting an air conditioner during seasonal maintenance",
    brief:
      "Technician cleaning coil or replacing a filter during a tune-up. 4:3.",
  },
  iaq: {
    src: "/images/indoor-air-quality.webp",
    width: 1200,
    height: 900,

    motif: "leaf",
    tone: "blue",
    alt: "Whole-home air purifier and filter system installed on a return duct",
    brief: "Air purifier or media filter cabinet installed on ductwork. 4:3.",
  },
  emergency: {
    src: "/images/emergency.webp",
    width: 1600,
    height: 1000,

    motif: "alert",
    tone: "warm",
    alt: "Service van parked outside a home at dusk with a technician unloading equipment",
    brief:
      "Branded service van at dusk outside a home, technician unloading tools. 16:10.",
  },
  thermostat: {
    src: "/images/thermostat.webp",
    width: 1200,
    height: 900,

    motif: "thermostat",
    tone: "navy",
    alt: "Modern smart thermostat mounted on a living room wall",
    brief: "Modern wall thermostat in a bright interior. 4:3.",
  },
  indoor: {
    src: "/images/indoor-inspection.webp",
    width: 1200,
    height: 900,

    motif: "clipboard",
    tone: "navy",
    alt: "Technician inspecting an indoor air handler in a home",
    brief: "Technician inspecting an indoor air handler or coil. 4:3.",
  },
  team: {
    src: "/images/team.webp",
    width: 1600,
    height: 1000,

    motif: "shield",
    tone: "navy",
    alt: "HVAC service team standing together in front of a service vehicle",
    brief: "Team group photo in uniform in front of a service vehicle. 16:10.",
  },
  vehicle: {
    src: "/images/vehicle.webp",
    width: 1600,
    height: 1000,

    motif: "truck",
    tone: "blue",
    alt: "Branded HVAC service vehicle parked in a residential driveway",
    brief: "Branded service van in a residential driveway, daylight. 16:10.",
  },
  portrait1: {
    src: "/images/portrait-1.webp",
    width: 800,
    height: 1000,

    motif: "shield",
    tone: "navy",
    alt: "Portrait of a service manager (illustrative team member)",
    brief:
      "Friendly head-and-shoulders portrait, uniform, neutral background. 4:5.",
  },
  portrait2: {
    src: "/images/portrait-2.webp",
    width: 800,
    height: 1000,

    motif: "wrench",
    tone: "blue",
    alt: "Portrait of a lead technician (illustrative team member)",
    brief:
      "Friendly head-and-shoulders portrait, uniform, neutral background. 4:5.",
  },
  portrait3: {
    src: "/images/portrait-3.webp",
    width: 800,
    height: 1000,

    motif: "clipboard",
    tone: "warm",
    alt: "Portrait of an installation specialist (illustrative team member)",
    brief:
      "Friendly head-and-shoulders portrait, uniform, neutral background. 4:5.",
  },
  project1: {
    src: "/images/project-1.webp",
    width: 1200,
    height: 900,

    motif: "fan",
    tone: "blue",
    alt: "Illustrative project: replacement central air conditioner at a suburban home",
    brief: "Completed AC replacement, exterior. 4:3.",
  },
  project2: {
    src: "/images/project-2.webp",
    width: 1200,
    height: 900,

    motif: "flame",
    tone: "warm",
    alt: "Illustrative project: high-efficiency furnace upgrade",
    brief: "Completed furnace upgrade, interior. 4:3.",
  },
  project3: {
    src: "/images/project-3.webp",
    width: 1200,
    height: 900,

    motif: "wind",
    tone: "navy",
    alt: "Illustrative project: heat pump installation on a townhome",
    brief: "Completed heat pump installation. 4:3.",
  },
  project4: {
    src: "/images/project-4.webp",
    width: 1200,
    height: 900,

    motif: "leaf",
    tone: "blue",
    alt: "Illustrative project: whole-home air purification upgrade",
    brief: "Air purifier installed on duct. 4:3.",
  },
  project5: {
    src: "/images/project-5.webp",
    width: 1200,
    height: 900,

    motif: "thermostat",
    tone: "navy",
    alt: "Illustrative project: zoned comfort system with new thermostats",
    brief: "Thermostat and zoning panel. 4:3.",
  },
  project6: {
    src: "/images/project-6.webp",
    width: 1200,
    height: 900,

    motif: "snowflake",
    tone: "warm",
    alt: "Illustrative project: emergency AC repair on a hot day",
    brief: "Technician repairing AC at dusk. 4:3.",
  },
  beforeA: {
    src: "/images/before-a.webp",
    width: 1400,
    height: 933,

    motif: "fan",
    tone: "before",
    alt: "Old, weathered air conditioner condenser before replacement",
    brief:
      "Old, rusted outdoor unit BEFORE replacement. Same framing as afterA. 3:2.",
  },
  afterA: {
    src: "/images/after-a.webp",
    width: 1400,
    height: 933,

    motif: "fan",
    tone: "after",
    alt: "New, clean air conditioner condenser after replacement",
    brief: "New outdoor unit AFTER replacement. Same framing as beforeA. 3:2.",
  },
  beforeB: {
    src: "/images/before-b.webp",
    width: 1400,
    height: 933,

    motif: "flame",
    tone: "before",
    alt: "Aging furnace and cluttered utility area before upgrade",
    brief: "Old furnace BEFORE upgrade. Same framing as afterB. 3:2.",
  },
  afterB: {
    src: "/images/after-b.webp",
    width: 1400,
    height: 933,

    motif: "flame",
    tone: "after",
    alt: "New furnace in a tidy utility area after upgrade",
    brief: "New furnace AFTER upgrade. Same framing as beforeB. 3:2.",
  },
};

export type ImageKeys = keyof typeof images;
