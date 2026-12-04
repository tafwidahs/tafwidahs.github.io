import type { CaseStudy } from "./types";

const lmeshPlatform: CaseStudy = {
  kind: "case",
  slug: "lmesh-platform",
  metaTitle: "LMesh Platform case study",
  eyebrow: "Case study · LMesh B.V. · 2026",
  title: "LMesh Platform",
  lede: "One home for every client project, from the first requirement to delivery, built for a 20-person team running about 10 client projects across 3 countries.",
  facts: [
    { label: "My role", value: "General Manager · product owner of the platform" },
    { label: "Team", value: "3 interns" },
    { label: "Timeline", value: "2026 · 3-week POC build" },
    { label: "Product", value: "Internal web app · Microsoft sign-in · 10 epics" },
  ],
  stats: [
    { value: "5", text: "root causes traced from client-found bugs, late deploys and overtime" },
    { value: "> 1 week", text: "a client question could stay open before. The questions workflow makes that wait visible" },
    { value: "3 weeks", text: "from PRD to working POC, built by 3 interns" },
  ],
  sections: [
    {
      eyebrow: "01 · Context and problem",
      heading: "The PM was the only person who knew where everything was",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            {
              type: "p",
              text: "Project information lived in Jira, Confluence, Teams chats, Outlook emails and personal files. Every client question went through the PM and came back the same way, so engineers waited, and detail got lost on the way. The results were major bugs reaching the client, late deploys, skipped features, sprint carryover and overtime. I traced those symptoms to five causes before writing a single requirement.",
            },
            {
              type: "boxes",
              ordered: true,
              items: [
                "**Client communication runs through one person.** Engineers are blocked while they wait.",
                "**Client changes aren't controlled.** Feedback is forgotten; changes land unsized on planned work.",
                "**Work enters the sprint unready.** Tickets without descriptions; estimates not made by the builders.",
                "**Deadlines aren't binding.** The client review date is hidden, so internal review and testing get squeezed.",
                "**Coordination depends on a few people.** The only cross-project view was the PM's handwritten daily note.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · Goal and how we'll measure it",
      heading: "Give every project one page, and make the important dates impossible to miss",
      blocks: [
        {
          type: "cards",
          min: 240,
          items: [
            { title: "Client question response time", text: "Raised → answered. Today: can exceed a week." },
            { title: "Adoption", text: "Share of active projects run in the platform, and of PMs and leads using it weekly." },
            { title: "Roadmap coverage", text: "Projects with every sprint, review date and client commitment recorded." },
            { title: "Time to find information", text: "Surveyed before the POC and after the trial." },
          ],
        },
      ],
    },
    {
      eyebrow: "03 · What I owned",
      heading: "From diagnosis to tested release",
      blocks: [
        {
          type: "grid",
          min: 240,
          gap: 24,
          children: [
            { type: "p", text: "**Discovery.** Gathered requirements from management and the delivery team, and ran the delivery analysis that produced the five problem groups." },
            { type: "p", text: "**Definition.** Wrote the PRDs (POC and next version): 10 epics, user stories, acceptance criteria and a 15-action permission matrix." },
            { type: "p", text: "**Planning.** Set the roadmap, scored features by value and effort, and broke scope into per-sprint deliverables." },
            { type: "p", text: "**Quality.** Tested end-to-end and checked each feature against its acceptance criteria before release." },
          ],
        },
      ],
    },
    {
      eyebrow: "04 · Key decisions",
      heading: "Four calls that shaped the product",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "Sit beside Jira, don't replace it",
              body: [
                "**Options:** replace Jira and Confluence, sync with them, or link to them. **Chose:** Jira and Bitbucket keep tickets and code; the platform stores only the name and link of each document, where it already lives.",
                "**Why:** no migration for 20 people and a small build. **Trade-off:** links can go stale, and there's no search across documents.",
              ],
            },
            {
              title: "Make the ignored deadline automatic",
              body: [
                "Internal review was skipped because nobody could see the client review date. Now the deployment date is set automatically **2 working days before every sprint review**, and one roadmap shows every project's reviews, deployments and commitments.",
                "**Also cut:** a separate Calendar page and cross-project notes pages from the first draft. The Overview roadmap and tab badges do that job with less to build.",
              ],
            },
            {
              title: "People set project health; the system only hints",
              body: [
                "**Options:** a computed On track / At risk / Late status, or a manual one. **Chose:** the PL or PM sets it with a reason; signals like \"deployment due today\" or \"last review notes not confirmed\" appear as hints.",
                "**Why:** with thin early data, an automatic status that's wrong once stops being trusted. **Trade-off:** it depends on leads' discipline; automatic health is planned once data builds up.",
              ],
            },
            {
              title: "Ship the POC without notifications or a client portal",
              body: [
                "The POC proves one thing: will people keep project information in one place? Notifications, the client portal and an AI summary waited.",
                "For the next version I scored each feature on value and effort and ordered the build so **data comes before the features that use it**: action items and feedback first, then reminders, then the client portal that shows that data to the client.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · The solution",
      heading: "Three screens that answer three questions",
      blocks: [
        {
          type: "stack",
          gap: 32,
          children: [
            {
              type: "figure",
              src: "/cases/lmesh-overview.webp",
              width: 2592,
              height: 2340,
              alt: "Overview page: at-a-glance counts, upcoming deadlines in four cards, and a roadmap calendar with one bar per project",
              caption: "**\"What's happening across LMesh?\"** Due today, due this week and projects at risk; the next 14 days of deadlines by type; and every project on one roadmap, with markers for reviews, deployments, commitments and meetings.",
            },
            {
              type: "grid",
              min: 380,
              gap: 24,
              children: [
                {
                  type: "figure",
                  src: "/cases/lmesh-project-summary.webp",
                  width: 2592,
                  height: 1910,
                  alt: "Project page summary tab with stage stepper, current sprint, project time, next deadline and open questions",
                  caption: "**\"Are we OK, and what's next?\"** One project page: status, health, stage, sprint progress and the next deadline always on top.",
                },
                {
                  type: "figure",
                  src: "/cases/lmesh-questions.webp",
                  width: 2592,
                  height: 1820,
                  alt: "Questions tab listing questions with status Open, Raised to client or Answered, and a detail panel",
                  caption: "**\"What's blocking engineers?\"** Questions move Open → Raised to client → Answered, with when and how each step happened, so waiting time can be measured.",
                },
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "06 · Impact",
      heading: "What shipped",
      blocks: [
        {
          type: "cards",
          min: 300,
          items: [
            {
              title: "Delivered in 3 weeks",
              text: "Three interns built the POC from the PRD: Microsoft sign-in with role-based access, the Overview with its cross-project roadmap and upcoming deadlines, the Projects list, a project page with seven tabs, and People, Leave and Policies.",
            },
            {
              title: "Next version specified",
              text: "I also wrote the PRD for the next release: action items, a feedback register, a client portal and notifications, ordered by value and effort. I left LMesh before the trial, so the metrics above were set up but not yet measured.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "07 · Reflection",
      heading: "What I'd do differently",
      blocks: [
        {
          type: "grid",
          min: 300,
          gap: 24,
          children: [
            { type: "p", text: "**Take the baseline before the build.** The survey of how long people take to find project information was planned for later. Running it before the POC would have given the trial something to compare against." },
            { type: "p", text: "**Settle permissions before stories.** Half of the first PRD's open questions were about who may do what. Agreeing the role matrix first would have saved review rounds." },
            { type: "p", text: "**Plan the trial with an owner besides me.** I left before the trial started. Naming the projects, the length and a trial owner in the PRD would have let it run without me." },
          ],
        },
      ],
    },
  ],
  next: { label: "Next case study", title: "HiMesh", slug: "himesh", direction: "next" },
};

export default lmeshPlatform;
