import type { HoursConfig } from "../src/types";

export const hours: HoursConfig = {
  note: "Sample hours for demonstration. Replace with the client's real schedule.",
  rows: [
    { days: "Monday to Friday", hours: "7:00 am to 6:00 pm" },
    { days: "Saturday", hours: "8:00 am to 2:00 pm" },
    { days: "Sunday", hours: "Emergency calls only" },
  ],
  emergency: {
    headline: "No heat or no cooling? Call us any time.",
    body: "Emergency dispatch is shown here as sample content. A real client should confirm response times before publishing any promise.",
  },
};
