import type { CaseStudy } from "./types";

const autoReconciliation: CaseStudy = {
  kind: "case",
  slug: "auto-reconciliation",
  metaTitle: "Auto-Reconciliation case study",
  eyebrow: "Case study · Bank Jago · Fintech data product",
  title: "Auto-Reconciliation",
  lede: "Reviving an abandoned project into a tool that matches Bank Jago's transactions against every external source, so the reconciliation team only handles the exceptions.",
  facts: [
    { label: "My role", value: "Data Product Owner" },
    { label: "Team", value: "3 data engineers" },
    { label: "Timeline", value: "2023 · 3 months" },
    { label: "Users", value: "Reconciliation team, Operations" },
  ],
  stats: [
    { value: "~10 hrs / week", text: "of manual work saved, per the reconciliation team lead" },
    { value: "7+ types", text: "of transactions, each with its own data source and matching rules" },
    { value: "2 phases", text: "ordered by transaction volume, delivering value from the first" },
  ],
  sections: [
    {
      eyebrow: "01 · Context and problem",
      heading: "Reconciliation was manual, daily, and the leftovers piled up",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            {
              type: "stack",
              gap: 16,
              children: [
                { type: "p", text: "A bank has to prove that every transaction in its own books matches what the outside world says happened. At Jago that meant the reconciliation team, every day, by hand:" },
                {
                  type: "steps",
                  items: [
                    "Collect external data from many sources: Bank Indonesia, emails from the GoPay team, Visa files from SFTP and more.",
                    "Pull the matching records from Jago's data warehouse.",
                    "Match them.",
                    "Carry everything unmatched to the next day, and try again.",
                  ],
                },
                { type: "p", text: "Each transaction type (GoPay, stock trading, RTGS, SKN, BI-FAST, local and international card networks) had its own source, format and rules." },
              ],
            },
            {
              type: "stack",
              gap: 10,
              card: true,
              children: [
                { type: "subhead", text: "The cases that made it hard" },
                {
                  type: "boxes",
                  items: [
                    "**Only in the external data.** The partner shows a transaction Jago has no record of.",
                    "**Only in Jago's data.** Jago recorded it; no external source confirms it.",
                    "**Still unmatched after 5 days.** Needs investigation, not another retry.",
                    "**Partly settled.** Only part of the amount has arrived.",
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · Starting point and goal",
      heading: "An abandoned project, and leadership wanting it fast",
      blocks: [
        { type: "p", narrow: true, text: "I inherited a reconciliation tool with little progress that had been set aside. Leadership wanted quick delivery. The goal was to automate matching so the team's time went to the real exceptions, not to re-checking the same records every day." },
      ],
    },
    {
      eyebrow: "03 · What I owned",
      heading: "From the reconciliation team's rules to a tested pipeline",
      blocks: [
        {
          type: "grid",
          min: 240,
          gap: 24,
          children: [
            { type: "p", text: "**Requirements.** Gathered them with the reconciliation team and verified how each case should be reconciled." },
            { type: "p", text: "**Matching logic.** Found the data and wrote the matching rules in the data's own terms, e.g. \"when trx_amount in the transaction table doesn't match the external amount...\", so engineers could build exactly that." },
            { type: "p", text: "**Testing and demo.** Tested the pipeline myself and demoed each phase to the reconciliation team." },
            { type: "p", text: "**Scope and timeline.** Negotiated what each phase would deliver and when." },
          ],
        },
      ],
    },
    {
      eyebrow: "04 · Key decisions",
      heading: "Three calls that got a stalled project moving",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "Assess before promising a date",
              body: [
                "Leadership wanted a quick delivery date for a project nobody fully understood any more. Instead of committing straight away, I asked for time to assess what existed and what each transaction type really needed.",
                "**Why:** a date set before the scope is known is a date that gets missed. The assessment became the basis for the plan below.",
              ],
            },
            {
              title: "Phase by volume, one group of types at a time",
              body: [
                "**Phase 1:** the highest-volume flows: BI-FAST, local card network and Visa. **Phase 2:** SKN, RTGS, GoPay and stock-related transactions.",
                "**Why:** the most volume means the most manual work removed first. **Trade-off:** the lower-volume types stayed manual for longer.",
              ],
            },
            {
              title: "Align the heads first, then ask for more time",
              body: [
                "The phased plan needed a later deadline than leadership wanted. I took it to the department heads and leads first, so that when it reached leadership it came with their support.",
                "**Result:** the extended deadline was approved, and the team could deliver properly instead of rushing.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · Impact",
      heading: "What changed",
      blocks: [
        {
          type: "cards",
          min: 300,
          items: [
            { title: "~10 hours a week saved", text: "The reconciliation team lead's estimate of manual work removed, reached by the second phase." },
            { title: "More accurate books", text: "Matching runs on rules, not on people re-checking records by hand every day." },
          ],
        },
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
            { type: "p", text: "**Measure the baseline before building.** The 10 hours is a credible estimate from the team lead. Logging the team's reconciliation time before phase 1 would make the result measured, not estimated." },
            { type: "p", text: "**Treat the exceptions as a product.** The unmatched cases are where the team's time goes. I would design how they are surfaced and worked from the start, not after matching is automated." },
            { type: "p", text: "**Write matching rules as test cases.** Each rule with sample records and the expected result becomes an acceptance test, and catches breaks when a partner changes its file format." },
          ],
        },
      ],
    },
  ],
  next: { label: "Next case study", title: "Partner data at Bank Jago", slug: "partner-data", direction: "next" },
};

export default autoReconciliation;
