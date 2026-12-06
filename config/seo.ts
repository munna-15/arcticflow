import type { SeoConfig } from "../src/types";

export const seo: SeoConfig = {
  titleTemplate: "%s | ArcticFlow Heating & Cooling",
  defaultTitle: "ArcticFlow Heating & Cooling | HVAC Repair, Installation & Maintenance",
  defaultDescription:
    "Heating and cooling repair, installation, maintenance and indoor air quality for American homes. Demo website by StackEthic.",
  locale: "en_US",
  twitterCard: "summary_large_image",
  ogImage: "hero",
  pages: {
    home: {
      path: "/",
      title: "HVAC Repair, Installation & Maintenance",
      description:
        "Reliable AC repair, furnace installation, heat pump service and maintenance for your home. Request service online or call. Demo website by StackEthic.",
    },
    services: {
      path: "/services/",
      title: "HVAC Services",
      description:
        "AC repair and installation, heating repair, furnaces, heat pumps, maintenance, indoor air quality and emergency HVAC service.",
      image: "acRepair",
    },
    about: {
      path: "/about/",
      title: "About Us",
      description:
        "Meet the ArcticFlow approach to home comfort: clear communication, careful workmanship and honest recommendations.",
      image: "team",
    },
    projects: {
      path: "/projects/",
      title: "Projects & Customer Feedback",
      description:
        "Illustrative HVAC projects, before and after comparisons and sample customer feedback from the ArcticFlow demo site.",
      image: "project1",
    },
    contact: {
      path: "/contact/",
      title: "Request Service & Contact",
      description:
        "Request HVAC service, ask a question or find our hours and service area. Demonstration form, no data is sent.",
      image: "indoor",
    },
  },
};
