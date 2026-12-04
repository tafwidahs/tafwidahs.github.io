import type { CaseStudy } from "./types";

const picasoEkyc: CaseStudy = {
  kind: "case",
  slug: "picaso-ekyc",
  metaTitle: "Picaso eKYC case study",
  eyebrow: "Case study · Telkom Indonesia · AI API product",
  title: "Picaso eKYC",
  lede: "Telkom's first production AI eKYC API: face liveness detection and ID card extraction behind a self-serve developer dashboard, built in three months on a single-server budget.",
  facts: [
    { label: "My role", value: "Product Owner and Scrum Master" },
    { label: "Team", value: "12 colleagues across ML, engineering and design" },
    { label: "Timeline", value: "3-month mandate · 2020 – 2021" },
    { label: "Product", value: "B2B API + developer dashboard" },
  ],
  stats: [
    { value: "4 reviews passed", text: "Telkom's product, business, legal and marketing assessments for go-to-market" },
    { value: "2 internal uses", text: "identity checks in Telkom's hiring, and member-only gate access" },
    { value: "3 → 1 month", text: "our product delivery cycle after I introduced Scrum" },
  ],
  sections: [
    {
      eyebrow: "01 · Context and problem",
      heading: "Manual identity checks were slow, costly and often wrong",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            { type: "p", text: "Management gave us three months to ship a B2B product, with budget for a single AWS server. We chose electronic know-your-customer (eKYC): research by MicroSave found that in Indonesia the national ID card (KTP) was the only accepted document, manual verification error rates ran at 30–60%, and manual checks added cost and time." },
            {
              type: "boxes",
              items: [
                "**Applicants** waited long and were often rejected, then had to start again.",
                "**Verifiers** struggled with blurry ID photos.",
                "**Liveness checks** relied on video calls that failed on bad connections.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · What I owned",
      heading: "Product direction and how the team worked",
      blocks: [
        { type: "p", narrow: true, text: "I proposed taking the Product Owner role and my manager gave me the mandate. I owned the roadmap and backlog; final sign-off sat with him." },
        {
          type: "grid",
          min: 240,
          gap: 24,
          children: [
            { type: "p", text: "**Team.** Assigned 12 colleagues to roles that suited them and broke the project into sprint-sized tasks." },
            { type: "p", text: "**Process.** Introduced Scrum and ran every sprint from planning to retrospective." },
            { type: "p", text: "**Product.** Led ideation and prototyping of the MVP and kept the product roadmap." },
            { type: "p", text: "**Culture.** Started bi-weekly internal sharing sessions so the team learned from each other." },
          ],
        },
      ],
    },
    {
      eyebrow: "03 · Key decisions",
      heading: "Three calls under a tight budget and deadline",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "Test the stack before committing to it",
              body: [
                "With no stack defined, I led research into open-source options. We built a proof of concept on RabbitMQ first; it didn't suit serving machine-learning models in production.",
                "**Chose:** Kafka Streams, with MinIO as the data lake and PostgreSQL for structured data, all open source, all on one server. I aligned the team on it before building further.",
              ],
            },
            {
              title: "Sell an API, not an app",
              body: [
                "Businesses already had their own onboarding flows. So the product is an API (liveness with emotion and pose detection, and KTP extraction of ID number and name) plus a dashboard where developers generate tokens and see usage and logs.",
                "**Why:** clients plug it into what they have, and the dashboard lets them start without our team's help.",
              ],
            },
            {
              title: "Change how the team works, not only what it builds",
              body: [
                "Development cycles were slow and collaboration was limited. I proposed Scrum to my manager and, once approved, ran it as Scrum Master alongside the Product Owner role.",
                "**Result:** our team's product delivery cycle went from about three months to one, with clearer goals and progress everyone could see.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "04 · The solution",
      heading: "An API with a self-serve dashboard",
      blocks: [
        {
          type: "grid",
          min: 380,
          gap: 24,
          children: [
            {
              type: "figure",
              src: "/cases/ekyc-landing.webp",
              width: 1242,
              height: 700,
              alt: "Picaso landing page offering a computer vision API",
              caption: "**Picaso product site.** Where businesses find the API, read the documentation and request a trial.",
            },
            {
              type: "figure",
              src: "/cases/ekyc-dashboard.webp",
              width: 775,
              height: 426,
              alt: "Developer dashboard with token management and API usage for OCR, face liveness and identity services",
              caption: "**Developer dashboard.** Tokens, usage and success rates per service. Figures shown are demo data.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · Outcome",
      heading: "Through Telkom's go-to-market reviews and into use",
      blocks: [
        { type: "p", narrow: true, text: "In a company Telkom's size, a product needs approval from product, business, legal and marketing before launch. Picaso eKYC passed all four. It was adopted internally for identity checks in Telkom's hiring and for member-only gate access, and it launched after I moved on to my next role." },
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
            { type: "p", text: "**Track product metrics from day one.** We proved the API worked, but I cannot point to accuracy or response-time numbers today. I would define and record them from the first sprint." },
            { type: "p", text: "**Find a first external customer during the reviews.** Approvals took time. Lining up a pilot client in parallel would have turned internal adoption into market proof sooner." },
            { type: "p", text: "**Timebox experiments with an exit rule.** The RabbitMQ test worked out, but writing \"two weeks, and we switch if X fails\" before starting keeps experiments from drifting." },
          ],
        },
      ],
    },
  ],
  next: { label: "Next case study", title: "OCR Total Solution", slug: "ocr-total-solution", direction: "next" },
};

export default picasoEkyc;
