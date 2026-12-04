import type { CaseStudy } from "./types";

const partnerData: CaseStudy = {
  kind: "case",
  slug: "partner-data",
  metaTitle: "Partner data at Bank Jago case study",
  eyebrow: "Case study · Bank Jago · Partner data",
  title: "Data behind Jago's partnerships",
  lede: "Bank Jago grows through partners such as GoTo. Every campaign, payout and report depends on data being right, and on being able to explain it when a customer asks.",
  facts: [
    { label: "My role", value: "Data Product Owner" },
    { label: "Partners", value: "GoTo, asset managers, brokerages" },
    { label: "Timeline", value: "2022 – 2023" },
    { label: "Worked with", value: "Finance, Business, Product, Data, Customer Service" },
  ],
  stats: [
    { value: "12 months", text: "of monthly cashback payouts without issues" },
    { value: "Every amount", text: "traceable, so customer service could explain any complaint" },
    { value: "25 records", text: "the size of the sample audit that won the cross-team audit's approval" },
  ],
  sections: [
    {
      eyebrow: "01 · Deep dive",
      heading: "Jago × GoTo cashback: making every payout explainable",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            { type: "p", text: "Jago and GoTo ran a joint cashback campaign. The business team defined the formula and who was eligible; the data team calculated each customer's cashback every month. A wrong calculation would cost real money, and a payout nobody could explain would turn into complaints and lost trust." },
            { type: "p", text: "I proposed an audit before each payout, involving Finance, Business and Product. The proposal was rejected." },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · Key decisions",
      heading: "How the audit was adopted",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "Shrink the ask to 25 records",
              body: [
                "Instead of a full audit, I proposed a sample of 25 records, small enough that saying yes cost almost nothing.",
                "**Why:** a small, concrete trial is easier to approve than a new process, and it shows the value for itself.",
              ],
            },
            {
              title: "Let the leads present it",
              body: [
                "I won over the Product Lead first, then a Business Lead, and asked them to present the idea to the wider group with me.",
                "**Why:** the same proposal lands differently when the people it affects are the ones backing it. The audit was adopted.",
              ],
            },
            {
              title: "Design for the customer's question",
              body: [
                "I designed the audit flow so each amount could be traced back to why the customer received it. Before launch we tested and corrected the calculation in rounds, and I set up a channel between stakeholders and engineers for audits and customer questions.",
                "**Why:** customers don't complain that a formula is wrong; they ask why they got this amount. The answer has to be ready.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "03 · Outcome",
      heading: "A year of payouts, and every complaint answered",
      blocks: [
        { type: "p", narrow: true, text: "Cashback was paid monthly for a year without issues. The pre-launch testing caught problems before they reached customers. When customers did complain about their cashback, the team could trace exactly why they received that amount, and customer service used that to give them a clear answer." },
      ],
    },
    {
      eyebrow: "04 · Other partner work",
      heading: "The same discipline across other initiatives",
      blocks: [
        {
          type: "cards",
          min: 320,
          items: [
            {
              title: "GoTo IPO promotion",
              text: "Captured every customer who bought GoTo IPO shares through a Jago investor account (RDN), showed it in a dashboard, and tracked who was eligible for the promotion as a funnel through each eligibility stage. Daily reports went to the partner over SFTP.",
            },
            {
              title: "Data-sharing pipelines",
              text: "Managed the pipelines that share data with GoTo, asset managers, brokerages and vendors, keeping each one accurate, secure and compliant with financial regulation.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · Reflection",
      heading: "What I'd do differently",
      blocks: [
        {
          type: "grid",
          min: 300,
          gap: 24,
          children: [
            { type: "p", text: "**Bring the risk with the proposal.** My first audit proposal was rejected, and it took a smaller ask and two allies to get it through. Next time I would open with one concrete example of what a wrong payout costs." },
            { type: "p", text: "**Make traceability the default.** Being able to explain every amount turned out to be the real value. I would build it into every partner data product from the start." },
            { type: "p", text: "**Measure what the process enables.** Tracking complaints and how fast each was answered would have shown the audit's value in numbers." },
          ],
        },
      ],
    },
  ],
  next: { label: "Next case study", title: "Picaso eKYC", slug: "picaso-ekyc", direction: "next" },
};

export default partnerData;
