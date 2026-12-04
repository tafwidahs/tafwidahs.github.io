import type { CaseStudy } from "./types";

const corpuDacs: CaseStudy = {
  kind: "case",
  slug: "corpu-dacs",
  metaTitle: "Corpu Dacs case study",
  eyebrow: "Case study · Telkom Indonesia · Data product",
  title: "Corpu Dacs",
  lede: "Dashboards that turned Telkom's learning system into answers: how training is performing, where employees' skills gaps are, and which courses would close them.",
  facts: [
    { label: "My role", value: "Product Owner and project lead" },
    { label: "Team", value: "6 interns, led and mentored by me" },
    { label: "Timeline", value: "2020 – 2021" },
    { label: "Users", value: "Telkom Corporate University (CorpU)" },
  ],
  stats: [
    { value: "~75% faster", text: "learning-plan design, according to the CorpU team in user interviews" },
    { value: "6 interns", text: "taken from concept to launch, my first product as lead" },
    { value: "3 dashboards", text: "performance, employee skills and course recommendations" },
  ],
  sections: [
    {
      eyebrow: "01 · Context and problem",
      heading: "The data was in the learning system, but the answers weren't",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            { type: "p", text: "Telkom Corporate University (CorpU) runs learning and development for Telkom Indonesia on a learning management system called Cognitium. Getting insight out of it was hard, so the team designing learning plans spent its time gathering and validating data instead of planning." },
            {
              type: "boxes",
              items: [
                "**Performance reports** for management meant finding and validating data scattered online and offline.",
                "**Skills gaps** could only be found through direct interviews with employees.",
                "**Course recommendations** had no data to start from.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · What I owned",
      heading: "The product, the data and the team",
      blocks: [
        {
          type: "grid",
          min: 240,
          gap: 24,
          children: [
            { type: "p", text: "**Research.** Interviewed CorpU's users and defined which problems to solve first." },
            { type: "p", text: "**Data.** Defined, designed and wrote the queries behind every chart on every dashboard." },
            { type: "p", text: "**Design.** Created the user flows and prototyped the dashboards in Figma." },
            { type: "p", text: "**People.** Led 6 interns from concept to launch and kept stakeholders aligned on progress." },
          ],
        },
      ],
    },
    {
      eyebrow: "03 · Key decisions",
      heading: "Three calls on scope and on leading a new team",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "Solve the highest-impact problems first",
              body: [
                "I prioritised the problems by how much they would change CorpU's day-to-day work, weighed against the time, people and skills we had.",
                "**Result:** three focused dashboards (performance, employee skills and course recommendations), each answering one of CorpU's recurring questions.",
              ],
            },
            {
              title: "Lead with goals, not micromanagement",
              body: [
                "I broke the project into small tasks so each intern focused on one thing at a time, gave each task a clear goal, and offered guidance when they asked for it.",
                "**Why:** interns learn faster with ownership, and I kept time for the data and stakeholder work only I could do.",
              ],
            },
            {
              title: "Plan for the team we had",
              body: [
                "I set and communicated a timeline that a team of interns could meet without being overwhelmed, while still giving stakeholders regular, visible progress.",
                "**Why:** a plan the team can't keep fails both the team and the stakeholders.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "04 · The solution",
      heading: "Three dashboards, one filter model",
      blocks: [
        {
          type: "grid",
          min: 380,
          gap: 24,
          children: [
            {
              type: "figure",
              src: "/cases/corpu-dacs-performance.webp",
              width: 974,
              height: 582,
              alt: "Performance dashboard with training scores, training by category and planned versus realised training",
              caption: "**Performance dashboard.** Planned vs. realised training and feedback on trainers and organisers.",
            },
            {
              type: "stack",
              gap: 12,
              children: [
                {
                  type: "cards",
                  min: 600,
                  items: [
                    { title: "Performance", text: "Planned vs. realised training; feedback for trainers and organisers." },
                    { title: "Employee skills", text: "How skills are distributed across the company." },
                    { title: "Course recommendations", text: "The top 5 related skills and top 5 recommended courses for a need." },
                  ],
                },
                { type: "p", size: "sm", text: "Every view filters by year, directorate and business unit." },
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · Outcome",
      heading: "Planning time went to planning",
      blocks: [
        { type: "p", narrow: true, text: "In interviews after launch, the CorpU team reported that designing learning plans took about 75% less time, because the reporting and skills data they used to gather by hand was now in one place." },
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
            { type: "p", text: "**Measure, don't only ask.** The 75% came from user interviews. I would time a planning cycle before and after launch so the result rests on data as well as users' word." },
            { type: "p", text: "**Share what I knew sooner.** I wrote all the queries myself. Pairing the interns on them would have spread the knowledge and removed me as the bottleneck." },
            { type: "p", text: "**Check usage after launch.** Tracking how often each dashboard was opened in its first month would show whether the impact lasted." },
          ],
        },
      ],
    },
  ],
  next: { label: "Next", title: "All Telkom work", slug: "telkom", direction: "next" },
};

export default corpuDacs;
