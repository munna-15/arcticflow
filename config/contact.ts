import type { ContactConfig } from "../src/types";

// 555-01xx numbers are reserved for fiction. Replace for a real client.
export const contact: ContactConfig = {
  phoneDisplay: "(555) 555-0142",
  phoneHref: "tel:+15555550142",
  email: "service@arcticflow-demo.example",
  address: {
    street: "100 Sample Street",
    city: "Demo City",
    region: "TX",
    postal: "00000",
  },
  emergencyLabel: "24/7 emergency line",
  emergencyNote: "Sample emergency line for demonstration purposes.",
  ctaLabels: {
    requestService: "Request Service",
    callNow: "Call now",
    exploreServices: "Explore Services",
    getEstimate: "Get an estimate",
  },
  formEndpoint: "",
  formDemoNotice:
    "This is a demonstration form. Nothing you enter here is sent or stored anywhere.",
};
