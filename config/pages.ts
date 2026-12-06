// Page-level copy that is not in the other config files. Edit text here, not in components.
// *Starred* text renders in light italic in the animated headlines.
export const pages = {
  services: {
    hero: {
      eyebrow: "Our services",
      title: "Heating, cooling and air quality, under one roof.",
      titleLines: ["Heating, cooling", "and *air quality,*", "under one roof."],
      body: "Eight core services, each handled with the same careful approach.",
      image: "acRepair",
    },
  },
  projects: {
    hero: {
      eyebrow: "Projects & feedback",
      title: "A look at the work we do.",
      titleLines: ["A look at", "*the work* we do."],
      body: "Illustrative projects, before and after comparisons and sample feedback, all clearly marked as demo content.",
      image: "project1",
    },
    gallery: {
      eyebrow: "Project showcase",
      title: "Illustrative work across *every service*",
    },
    beforeAfter: {
      eyebrow: "Before & after",
      title: "Compare the *results*",
      hint: "Drag the handle or use the arrow keys.",
    },
    feedback: { eyebrow: "Customer feedback", title: "Sample *feedback*" },
  },
  contact: {
    hero: {
      eyebrow: "Contact",
      title: "Request service or ask a question.",
      titleLines: ["Request service", "or *ask a question.*"],
      body: "Tell us what's going on and we'll help you with the next step.",
      image: "indoor",
    },
    formTitle: "Request service",
  },
  about: {
    who: "Who we are",
    values: { eyebrow: "Values", title: "What guides our *work*" },
    process: { eyebrow: "Process" },
    team: { eyebrow: "Team" },
    expect: { eyebrow: "Expectations" },
  },
};
