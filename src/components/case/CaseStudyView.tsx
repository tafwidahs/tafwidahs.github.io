import Link from "next/link";
import Nav from "@/components/Nav";
import Rich from "@/components/Rich";
import { CaseDoorCta } from "@/components/DoorCta";
import { BlockView } from "./Blocks";
import type { AnyCaseStudy, CaseHub, CaseStudy, NextLink } from "@/content/case-studies/types";

function BackLink() {
  return (
    <div className="wrap-case">
      <Link
        href="/case-studies"
        className="px inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-brown no-underline hover:text-ink"
      >
        ◂ Back to the bookshelf
      </Link>
    </div>
  );
}

function NextRow({ next }: { next: NextLink }) {
  const link = (
    <Link href={`/case-studies/${next.slug}`} className="hd text-[22px] font-semibold leading-tight !text-accent no-underline hover:!text-accent-dark">
      {next.direction === "previous" ? `← ${next.title}` : `${next.title} →`}
    </Link>
  );
  const label = <p className="p !text-[15px]">{next.label}</p>;
  return (
    <section className="wrap-case cs-sec">
      <nav
        aria-label="More case studies"
        className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DAD8D1] pt-8"
      >
        {next.direction === "previous" ? (
          <>
            {link}
            {label}
          </>
        ) : (
          <>
            {label}
            {link}
          </>
        )}
      </nav>
    </section>
  );
}

function CaseBody({ c }: { c: CaseStudy }) {
  return (
    <>
      <header className="wrap-case pt-8 sm:pt-12">
        <p className="cs-eb">{c.eyebrow}</p>
        <h1 className="hd m-0 mb-5 max-w-[900px] text-[40px] font-bold leading-[1.04] tracking-[-0.02em] sm:text-[64px]">
          {c.title}
        </h1>
        <p className="cs-p max-w-[840px] !text-[19px] !leading-[1.5] !text-ink-2 sm:!text-[22px]">{c.lede}</p>

        <dl className="card autogrid mb-0 mt-10 gap-x-8 gap-y-6 rounded-[16px] px-6 py-6 sm:px-8 sm:py-7" style={{ ["--min" as string]: "200px" }}>
          {c.facts.map((f, i) => (
            <div key={f.label}>
              <dt className="cs-eb !mb-2 !text-muted">{f.label}</dt>
              <dd className={`cs-p m-0 !text-ink ${i === 0 ? "font-medium" : ""}`}>{f.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="autogrid m-0 mt-4 list-none gap-4 p-0" style={{ ["--min" as string]: "240px" }}>
          {c.stats.map((s) => (
            <li key={s.value} className="rounded-[14px] bg-ink px-6 py-[22px] text-page">
              <p className="hd m-0 mb-[6px] text-[30px] font-bold leading-[1.1] !text-page">{s.value}</p>
              <p className="m-0 text-[15px] leading-[1.5] text-[#C9CBD1] max-md:text-[16px]">{s.text}</p>
            </li>
          ))}
        </ul>
      </header>

      {c.sections.map((s) => (
        <section key={s.eyebrow} className="wrap-case cs-sec">
          <p className="cs-eb">{s.eyebrow}</p>
          <h2 className="cs-h2">{s.heading}</h2>
          <div className="flex flex-col gap-4 sm:gap-6">
            {s.blocks.map((b, i) => (
              <BlockView key={i} b={b} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

function HubBody({ c }: { c: CaseHub }) {
  return (
    <>
      <header className="wrap-case pt-8 sm:pt-12">
        <p className="cs-eb">{c.eyebrow}</p>
        <h1 className="hd m-0 mb-5 max-w-[900px] text-[38px] font-bold leading-[1.06] tracking-[-0.02em] sm:text-[56px]">
          {c.title}
        </h1>
        <p className="cs-p max-w-[840px] !text-[18px] !leading-[1.55] !text-ink-2 sm:!text-[20px]">{c.lede}</p>
      </header>

      <section className="wrap-case pt-12">
        <div className="autogrid gap-4" style={{ ["--min" as string]: "300px" }}>
          {c.cards.map((k) => (
            <Link
              key={k.slug}
              href={`/case-studies/${k.slug}`}
              className="card block rounded-[16px] px-7 py-[26px] text-ink no-underline hover:border-ink hover:text-ink"
            >
              <span className="cs-eb block !mb-[10px]">{k.eyebrow}</span>
              <span className="hd mb-[10px] block text-[24px] font-semibold leading-[1.2]">{k.title}</span>
              <span className="p block !text-[15px]">{k.text}</span>
              <span className="mt-4 block text-[15px] font-semibold leading-none text-accent">Read case study →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap-case scroll-mt-6 pt-12" id={c.earlier.id} aria-labelledby={`${c.earlier.id}-title`}>
        <p className="cs-eb">{c.earlier.eyebrow}</p>
        <article className="card autogrid gap-7 rounded-[16px] p-6 sm:p-8" style={{ ["--min" as string]: "280px" }}>
          <div>
            <h2 id={`${c.earlier.id}-title`} className="hd m-0 mb-[10px] text-[30px] font-bold leading-[1.15]">
              {c.earlier.title}
            </h2>
            <p className="cs-p !text-[16px]">{c.earlier.text}</p>
            <p className="cs-p mt-4 !text-[15px] !text-muted max-md:!text-[16px]">{c.earlier.meta}</p>
          </div>
          <div className="flex flex-col gap-[14px]">
            {c.earlier.points.map((t, i) => (
              <p key={i} className="cs-p !text-[16px]">
                <Rich text={t} />
              </p>
            ))}
          </div>
        </article>
      </section>
    </>
  );
}

export default function CaseStudyView({ c }: { c: AnyCaseStudy }) {
  return (
    <>
      <Nav width="case" />
      <main id="main" className="pb-24">
        <BackLink />
        {c.kind === "case" ? <CaseBody c={c} /> : <HubBody c={c} />}
        <NextRow next={c.next} />
        <CaseDoorCta />
      </main>
    </>
  );
}
