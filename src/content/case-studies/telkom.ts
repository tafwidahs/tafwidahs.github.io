import type { CaseHub } from "./types";

const telkom: CaseHub = {
  kind: "hub",
  slug: "telkom",
  metaTitle: "Work at Telkom Indonesia, including E-Vent",
  eyebrow: "Telkom Indonesia · 2020 – 2021",
  title: "Work at Telkom Indonesia",
  lede: "Product Owner for AI and data products across teams of more than 30 people, while introducing Scrum that cut our delivery cycle from three months to one.",
  cards: [
    {
      eyebrow: "AI API · Case study",
      title: "Picaso eKYC",
      text: "Face liveness and ID extraction as an API; passed Telkom's four go-to-market reviews.",
      slug: "picaso-ekyc",
    },
    {
      eyebrow: "AI product · Case study",
      title: "OCR Total Solution",
      text: "Screened two hiring campaigns of hundreds of thousands of applicants each.",
      slug: "ocr-total-solution",
    },
    {
      eyebrow: "Data product · Case study",
      title: "Corpu Dacs",
      text: "Learning dashboards that cut CorpU's planning time by about 75%.",
      slug: "corpu-dacs",
    },
  ],
  earlier: {
    eyebrow: "Earlier work",
    id: "e-vent",
    title: "E-Vent",
    text: "An assessment platform for Telkom's idea competitions, where about 2,000 ideas are submitted each year. Built as a side project alongside our main jobs.",
    meta: "Product Owner and Scrum Master · remote team of 10 · web and mobile",
    points: [
      "**Problem.** Organisers ran each stage by hand: copying ideas into survey forms for judges, collecting scores from different files, and changing formulas for every stage's leaderboard.",
      "**Key decision.** With everyone working on it beside a full-time job, I split the web and mobile apps by purpose so each could ship on time without losing its value.",
      "**Outcome.** Phase 1 launched in the first month and phase 2 in the second. Stakeholders paused the project after launch.",
    ],
  },
  next: { label: "Next", title: "LMesh Platform", slug: "lmesh-platform", direction: "next" },
};

export default telkom;
