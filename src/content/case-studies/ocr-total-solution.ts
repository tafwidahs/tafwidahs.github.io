import type { CaseStudy } from "./types";

const ocrTotalSolution: CaseStudy = {
  kind: "case",
  slug: "ocr-total-solution",
  metaTitle: "OCR Total Solution case study",
  eyebrow: "Case study · Telkom Indonesia · AI product",
  title: "OCR Total Solution",
  lede: "An OCR API that started in Finance and grew into an end-to-end screening platform for Telkom's hiring, reading the ID card, diploma and transcript of every applicant.",
  facts: [
    { label: "My role", value: "Product Owner" },
    { label: "Team", value: "7 people, incl. a UI designer" },
    { label: "Timeline", value: "2020 – 2021" },
    { label: "Users", value: "Finance, then the recruitment team" },
  ],
  stats: [
    { value: "2 campaigns", text: "of Telkom's hiring screened, each with hundreds of thousands of applicants" },
    { value: "3 documents", text: "read per applicant: ID card (KTP), diploma and transcript" },
    { value: "80% accuracy", text: "extracting data from those real applicant documents" },
  ],
  sections: [
    {
      eyebrow: "01 · Context and problem",
      heading: "Screening hundreds of thousands of applicants by hand",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            { type: "p", text: "Every applicant to a Telkom hiring campaign uploads their ID card, diploma and transcript. Recruiters had to check each candidate against the job's criteria, verify every document by eye, and report progress to their managers. At this volume the work was slow, exhausting and prone to human error." },
            {
              type: "boxes",
              items: [
                "**No way to filter** candidates who didn't meet the criteria.",
                "**Every document checked by eye,** candidate by candidate.",
                "**Reports waited on IT** to export the raw data from their backlog.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · What I owned",
      heading: "The product from discovery to user testing",
      blocks: [
        { type: "p", narrow: true, text: "I proposed taking the Product Owner role and my manager gave me the mandate; final sign-off sat with him." },
        {
          type: "grid",
          min: 240,
          gap: 24,
          children: [
            { type: "p", text: "**Discovery.** Interviewed recruiters and the screening team and synthesised what they needed." },
            { type: "p", text: "**Design.** Created the user flows and low-fidelity prototypes, then worked with the UI designer on the final screens." },
            { type: "p", text: "**Validation.** Ran user testing, from writing the questions to turning feedback into changes." },
            { type: "p", text: "**Method.** Ran the work with Lean Startup to ideate and validate quickly." },
          ],
        },
      ],
    },
    {
      eyebrow: "03 · Key decisions",
      heading: "Three calls that shaped the product",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "Start as an API, grow into a platform",
              body: [
                "The first version was an OCR API that the Finance team used to verify billing documents. Once it had proved itself there, we built it into a full screening platform for the recruitment team.",
                "**Why:** the API proved the OCR worked on real documents before we invested in a whole platform around it.",
              ],
            },
            {
              title: "Let recruiters set the screening rules",
              body: [
                "Recruiters set each position's requirements themselves (university, major, GPA range, age limits), and the platform filters candidates and verifies their documents automatically.",
                "**Why:** criteria change with every position. If recruiters can change them, screening and reporting no longer wait on IT.",
              ],
            },
            {
              title: "Test against the goal, not opinions",
              body: [
                "With Lean Startup we built, tested with users and adjusted in short loops. I set the user-testing criteria from the product goal (less time and complexity to find the best candidates), so feedback pointed at what mattered.",
                "**Why:** unfocused testing produces a list of preferences; goal-based testing produces decisions.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "04 · The solution",
      heading: "Screening and reporting in one place",
      blocks: [
        {
          type: "grid",
          min: 380,
          gap: 24,
          children: [
            {
              type: "figure",
              src: "/cases/ocr-screening.webp",
              width: 768,
              height: 538,
              alt: "Screening screen: a list of candidates with their document status, and a dialog to set requirements such as university, major, GPA and age",
              caption: "**Auto screening.** Recruiters set the requirements; each candidate's documents are checked by OCR. Personal data blurred.",
            },
            {
              type: "figure",
              src: "/cases/ocr-analytics.webp",
              width: 811,
              height: 410,
              alt: "Analytics dashboard with applicant demographics and shortlisted versus rejected candidates",
              caption: "**Analytics.** Demographics and shortlisted vs. rejected by quarter, without asking IT for an export.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · Outcome",
      heading: "Used for two of Telkom's hiring campaigns",
      blocks: [
        { type: "p", narrow: true, text: "The platform screened two of Telkom's internal hiring campaigns, each with hundreds of thousands of applicants and three documents per applicant, reading them with 80% accuracy. Before that, the API version was already in use by the Finance team for billing documents." },
      ],
    },
    {
      eyebrow: "06 · Reflection",
      heading: "What I'd do differently",
      blocks: [
        {
          type: "grid",
          min: 300,
          gap: 24,
          children: [
            { type: "p", text: "**Measure accuracy per document.** One 80% figure hides the difference between a clean ID card and a scanned diploma. I would track each document type separately." },
            { type: "p", text: "**Design for the misses.** At 80% accuracy, one document in five needs a person. A confidence score and a review queue decide whether recruiters trust the tool." },
            { type: "p", text: "**Measure the time saved.** We know the volume the platform handled, but not how many recruiter hours it saved. I would record that before and after the first campaign." },
          ],
        },
      ],
    },
  ],
  next: { label: "Next", title: "Corpu Dacs", slug: "corpu-dacs", direction: "next" },
};

export default ocrTotalSolution;
