"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";

const SKILLS = [
  "Product lifecycle & roadmapping",
  "Data analytics & visualisation",
  "Agile / Scrum",
  "Cross-functional team leadership",
  "Stakeholder & vendor management",
  "Data governance & quality",
  "Business intelligence & reporting",
  "Risk & regulatory compliance",
  "Strategic planning & execution",
];

const TOOLS: { group: string; items: string[] }[] = [
  { group: "Product & project", items: ["Scrum", "Agile", "Jira", "Trello", "Design Sprint"] },
  { group: "Data engineering & analytics", items: ["SQL", "Python", "ETL", "BigQuery", "Airflow", "dbt"] },
  { group: "ML & cloud", items: ["TensorFlow", "PyTorch", "Google Cloud", "AWS", "Azure"] },
  { group: "Integration & streaming", items: ["Kafka", "REST APIs"] },
];

const TOOL_COUNT = TOOLS.reduce((n, g) => n + g.items.length, 0);

type Tab = "skills" | "tools";

export default function ComputerContent({ inRoom = false }: { inRoom?: boolean }) {
  const H = inRoom ? "h3" : "h2";
  const [tab, setTab] = useState<Tab>("skills");
  const id = useId();
  const refs = { skills: useRef<HTMLButtonElement>(null), tools: useRef<HTMLButtonElement>(null) };
  const order: Tab[] = ["skills", "tools"];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const i = order.indexOf(tab);
    let next: Tab | null = null;
    if (e.key === "ArrowRight") next = order[(i + 1) % order.length];
    else if (e.key === "ArrowLeft") next = order[(i - 1 + order.length) % order.length];
    else if (e.key === "Home") next = order[0];
    else if (e.key === "End") next = order[order.length - 1];
    if (next) {
      e.preventDefault();
      setTab(next);
      refs[next].current?.focus();
    }
  };

  const tabClass = (on: boolean) =>
    `px min-h-[46px] cursor-pointer border-0 border-r-[3px] border-wood px-[22px] text-[16px] ${
      on ? "-mb-[3px] bg-cream text-wood" : "bg-transparent text-brown hover:text-wood"
    }`;

  return (
    <div className="border-4 border-wood bg-[#D9CFBC] p-[6px] sm:p-[10px]">
      <div className="flex min-h-[430px] flex-col gap-[14px] border-[3px] border-wood bg-[#123B3A] p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="px m-0 text-[16px] text-[#6FE0C4]">C:\TAFWIDA&gt; profile.exe</p>
          <p className="px m-0 text-[14px] text-[#5CC4A8]">● online</p>
        </div>
        <div className="border-[3px] border-wood bg-cream shadow-[6px_6px_0_#0A2423]">
          <div role="tablist" aria-label="Skills and tools" className="flex border-b-[3px] border-wood bg-tan">
            {order.map((t) => (
              <button
                key={t}
                ref={refs[t]}
                id={`${id}-tab-${t}`}
                type="button"
                role="tab"
                aria-selected={tab === t}
                aria-controls={`${id}-panel-${t}`}
                tabIndex={tab === t ? 0 : -1}
                onClick={() => setTab(t)}
                onKeyDown={onKey}
                className={tabClass(tab === t)}
              >
                {t === "skills" ? `Skills · ${SKILLS.length}` : `Tools · ${TOOL_COUNT}`}
              </button>
            ))}
          </div>
          <div className="min-h-[300px] p-[18px]">
            <div
              role="tabpanel"
              id={`${id}-panel-skills`}
              aria-labelledby={`${id}-tab-skills`}
              hidden={tab !== "skills"}
              tabIndex={0}
            >
              <div className="flex flex-col gap-3">
                <p className="p !text-[15px]">What I bring to a product team.</p>
                <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                  {SKILLS.map((s) => (
                    <li key={s} className="chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div
              role="tabpanel"
              id={`${id}-panel-tools`}
              aria-labelledby={`${id}-tab-tools`}
              hidden={tab !== "tools"}
              tabIndex={0}
            >
              <div className="grid grid-cols-2 gap-[18px] grid-1-sm">
                {TOOLS.map((g) => (
                  <div key={g.group}>
                    <H className="px m-0 mb-2 text-[15px] font-medium text-brown">{g.group}</H>
                    <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                      {g.items.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
