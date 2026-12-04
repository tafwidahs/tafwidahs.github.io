import type { CaseStudy } from "./types";

const himesh: CaseStudy = {
  kind: "case",
  slug: "himesh",
  metaTitle: "HiMesh case study",
  eyebrow: "Case study · LMesh B.V. · AI product · 2026",
  title: "HiMesh",
  lede: "An AI platform that turns a chat about a device into IoT hardware: a bill of materials, a checked schematic, a routed PCB, ESP32 firmware and a live digital twin.",
  facts: [
    { label: "My role", value: "General Manager · product, project and team lead" },
    { label: "Team", value: "2 ML engineers + 1 junior; 2 engineers at the end" },
    { label: "Timeline", value: "2026 · about 9 weeks, kickoff to delivery" },
    { label: "Stack", value: "LLM agents · KiCad · Zephyr on ESP32 · MQTT" },
  ],
  stats: [
    { value: "9 of 9", text: "epics delivered, from requirements chat to digital twin" },
    { value: "0 → 9 epics", text: "from no PRD and no IoT experience on the team to a full spec and delivery" },
    { value: "2 engineers", text: "for the last 2.5 weeks, with me as acting tech lead" },
  ],
  sections: [
    {
      eyebrow: "01 · Context and problem",
      heading: "Every step from idea to board needed a hardware engineer",
      blocks: [
        {
          type: "grid",
          min: 320,
          gap: 40,
          children: [
            {
              type: "p",
              text: "Someone who wants a greenhouse vent that opens when it gets humid knows what the device should do, but not which sensor, motor driver or power supply it needs. Today an engineer turns that into a spec, hunts parts at DigiKey and Pololu, reads every datasheet, draws the schematic and lays out the PCB in KiCad, and any change to the requirement sends the work back through those steps.",
            },
            {
              type: "boxes",
              ordered: true,
              items: [
                "**Requirements need translating.** Supply voltage and ambient range matter; the requester doesn't know that.",
                "**Choosing parts is datasheet work.** Voltage, interface, package, price, stock and lifecycle, for every part.",
                "**Schematic and layout are skilled work.** Every pin, ERC, routing and DRC.",
                "**Design choices aren't reused.** Why an engineer swapped a part stays in their head.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "02 · Goal",
      heading: "Let a non-technical user create an IoT design from requirements alone",
      blocks: [
        {
          type: "p",
          narrow: true,
          text: "The first goal is a person with no hardware background going from a conversation to board files. The second, later, is helping LMesh's own engineers deliver a mockup or a production-ready PCB from a customer's requirement.",
        },
        { type: "subhead", text: "What success meant" },
        {
          type: "bullets",
          items: [
            "The schematic follows industry-standard wiring.",
            "The PCB layout follows industry-standard design rules.",
            "Datasheet extraction captures all the important information for each component.",
            "The firmware works, follows the company's coding standard and is modular.",
            "Every part in the bill of materials is approved and available from a distributor.",
          ],
        },
      ],
    },
    {
      eyebrow: "03 · How it works",
      heading: "Engineers curate the parts; the user only chats",
      blocks: [
        {
          type: "figure",
          framed: true,
          src: "/cases/himesh-user-flow.webp",
          width: 1344,
          height: 1032,
          alt: "User flow: engineers add parts, review the datasheet extraction and approve them; users go from requirements chat to BoM, schematic, PCB layout and board files, using only approved parts",
        },
      ],
    },
    {
      eyebrow: "04 · What I owned",
      heading: "Product, project and team lead for a domain none of us knew",
      blocks: [
        {
          type: "p",
          narrow: true,
          text: "I joined with two machine-learning engineers and a junior who had been building from verbal direction for two months. There was no PRD, no technical documentation and no onboarding material, and none of us had built IoT hardware or firmware before. I covered product, project, team lead and UI/UX at once.",
        },
        {
          type: "grid",
          min: 240,
          gap: 24,
          children: [
            { type: "p", text: "**Learn and teach the domain.** Learned PCB design and Zephyr firmware from zero, and taught the engineers the hardware, the firmware and the approach we would take." },
            { type: "p", text: "**Define.** Turned conversations with the CEO, plus research with AI tools, into the PRD: 9 epics with user stories, acceptance criteria and test cases." },
            { type: "p", text: "**Plan.** Set the timeline, split delivery into weekly sprint goals, and agreed the technical and product approach with the tech lead." },
            { type: "p", text: "**Test.** Tested every stage end-to-end against real parts and devices, and logged issues per epic with the part number and evidence." },
          ],
        },
      ],
    },
    {
      eyebrow: "05 · Key decisions",
      heading: "Four calls that make AI output trustworthy enough to build",
      blocks: [
        {
          type: "decisions",
          items: [
            {
              title: "The AI can only use parts a human approved",
              body: [
                "HiMesh reads each datasheet into review steps (sourcing, electrical, pins, interfaces, application circuit, CAD), and an engineer approves, rejects or corrects each one. Only approved parts can enter a BoM.",
                "**Trade-off:** the library grows more slowly. **Why it's worth it:** testing found extraction errors such as the wrong accuracy band on a humidity sensor, errors that would otherwise flow straight into a design.",
              ],
            },
            {
              title: "The model proposes; code and KiCad check",
              body: [
                "For the schematic, the model designs the circuit, code checks every pin, and the errors go back to the model for more rounds. KiCad then draws the sheet and runs its electrical rules check; the PCB gets KiCad's design rules check.",
                "**Why:** a language model can't be trusted on electrical correctness, but a rule-checker can. **Trade-off:** a design takes 1–3 minutes instead of seconds.",
              ],
            },
            {
              title: "Every BoM line explains itself",
              body: [
                "Each chosen part shows an overall score and factor scores that fit its kind (accuracy and power for a sensor, current and thermal for a motor driver), with a written reason, up to three alternatives and the rejected candidates.",
                "**Why:** engineers won't accept a black-box pick. Showing the reasoning lets them trust it, or swap a part with a reason.",
              ],
            },
            {
              title: "Turn engineers' corrections into memory",
              body: [
                "Each swap is saved as agent memory and preferred the next time a similar need appears, marked \"Chosen by engineers for a similar requirement\". This directly answers the fourth problem: choices are no longer lost.",
                "**Guardrail:** a remembered part that isn't approved or doesn't meet the line's constraints is skipped, and the line says so.",
              ],
            },
          ],
        },
      ],
    },
    {
      eyebrow: "06 · Leading through change",
      heading: "Three changes, and how I responded",
      blocks: [
        {
          type: "changes",
          items: [
            {
              when: "What changed · week 5",
              changed: "Leadership asked for a different technical approach.",
              did: "Reworked the design and the technical approach, and brought the team onto the new direction.",
              result: "Building again within a week.",
            },
            {
              when: "What changed · week 5",
              changed: "The deadline moved from year-end to three weeks, and scope grew to nine epics.",
              did: "Laid out where the project stood and proposed a realistic alternative: a timeline and a feature set the team could deliver.",
              result: "The date and full scope were kept, so I planned for delivering all nine epics.",
            },
            {
              when: "What changed · week 6",
              changed: "The tech lead moved to another project, leaving 2.5 weeks and two engineers.",
              did: "Took over technical direction. Learned the firmware and hardware deeply enough, with AI as a research partner, to give the mid-level and junior engineer step-by-step tasks with clear target results. Took over end-to-end testing and wrote the test cases.",
              result: "All nine epics delivered, one week after the target date.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "07 · Quality",
      heading: "What end-to-end testing caught",
      blocks: [
        {
          type: "grid",
          min: 300,
          gap: 32,
          children: [
            {
              type: "stack",
              gap: 12,
              children: [
                { type: "p", text: "With AI in every stage, \"works in the demo\" isn't enough. I logged issues per epic with the exact part and evidence. Three examples:" },
                {
                  type: "boxes",
                  items: [
                    "**Memory beat availability.** A remembered sensor was chosen even though no distributor had stock, so memory must not override hard constraints.",
                    "**Alternatives outscored the pick.** A stepper driver scored 89 while two alternatives scored 100.",
                    "**The chat misread intent.** \"I want 2 sensors\" was understood as removing one, so the user had to repeat it.",
                  ],
                },
              ],
            },
            {
              type: "figure",
              src: "/cases/himesh-parts-library.webp",
              width: 2392,
              height: 1514,
              alt: "Parts library list showing parts with category, lifecycle, approval status and review progress",
              caption: "**The parts library.** Every part shows its review progress and status; only Approved parts reach a design.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "08 · Outcome",
      heading: "What shipped",
      blocks: [
        {
          type: "cards",
          min: 300,
          items: [
            {
              title: "Delivered end-to-end",
              text: "Requirements chat, parts library with datasheet review, firmware review, BoM recommender, firmware generator, schematic, PCB layout and digital twin. A user can go from a conversation to a flashed ESP32 board and its fabrication files.",
            },
            {
              title: "Not yet at industry standard",
              text: "The PCB layout generator places, routes and passes KiCad's design rules check, but its boards don't yet match the quality of an experienced layout engineer. The product supports that honestly: each issue can be marked \"I'll fix it in KiCad\" for manual finishing.",
            },
          ],
        },
      ],
    },
    {
      eyebrow: "09 · Reflection",
      heading: "What I'd do differently",
      blocks: [
        {
          type: "grid",
          min: 300,
          gap: 24,
          children: [
            { type: "p", text: "**Turn a rejected trade-off into a recorded decision.** I proposed a realistic timeline and scope when the date moved, and it was not accepted. Next time I would also send the options and their risk in writing, record the choice, and review that risk every week." },
            { type: "p", text: "**Agree the quality bar for the hardest stage up front.** Passing the design rules check and matching an experienced layout engineer are very different targets. Settling which one we owed by the deadline would have focused the effort." },
            { type: "p", text: "**Name single points of failure on day one.** One tech lead held the technical approach. Writing down who covers each critical role would have softened his move to another project." },
          ],
        },
      ],
    },
  ],
  next: { label: "Previous case study", title: "LMesh Platform", slug: "lmesh-platform", direction: "previous" },
};

export default himesh;
