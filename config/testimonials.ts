import type { TestimonialConfig } from "../src/types";

export const testimonialsDisclosure =
  "Sample feedback written for this demonstration. These are not real customer reviews.";

export const testimonials: TestimonialConfig[] = [
  { id: "t1", quote: "The technician explained what was wrong, what our options were, and never rushed us.", label: "Sample customer A", context: "AC repair (sample)" },
  { id: "t2", quote: "Scheduling was simple and the crew left the work area cleaner than they found it.", label: "Sample customer B", context: "Furnace installation (sample)" },
  { id: "t3", quote: "We called on a freezing evening and got clear next steps right away.", label: "Sample customer C", context: "Emergency heating (sample)" },
  { id: "t4", quote: "Our maintenance visit was thorough, and the report was easy to understand.", label: "Sample customer D", context: "Maintenance (sample)" },
];
