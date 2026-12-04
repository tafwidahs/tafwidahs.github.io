import Link from "next/link";
import Nav from "@/components/Nav";
import Room, { RoomArt } from "@/components/room/Room";
import { EMAIL, LINKEDIN_URL } from "@/lib/site";

const FEATURED = [
  { slug: "auto-reconciliation", color: "#B4562A", eyebrow: "Bank Jago · Fintech data", stat: "~10 hrs / week", statText: "of manual reconciliation removed", title: "Auto-Reconciliation" },
  { slug: "himesh", color: "#4E6E8E", eyebrow: "LMesh · AI product", stat: "9 of 9 epics", statText: "from a chat to a flashed IoT board", title: "HiMesh" },
  { slug: "picaso-ekyc", color: "#6E8B5A", eyebrow: "Telkom · AI API", stat: "4 reviews passed", statText: "on the way to Telkom's first production eKYC API", title: "Picaso eKYC" },
];

const MOBILE_CASES = [
  { slug: "auto-reconciliation", color: "#B4562A", meta: "Bank Jago · Data", title: "Auto-Reconciliation", text: "~10 hrs / week saved" },
  { slug: "himesh", color: "#4E6E8E", meta: "LMesh · AI", title: "HiMesh", text: "9 of 9 epics delivered" },
  { slug: "partner-data", color: "#A34A4A", meta: "Bank Jago · Data", title: "Partner data", text: "12 months, every payout traceable" },
  { slug: "picaso-ekyc", color: "#6E8B5A", meta: "Telkom · AI API", title: "Picaso eKYC", text: "4 go-to-market reviews passed" },
];

const EXPERIENCE = [
  { years: "2026", org: "LMesh B.V.", role: "General Manager" },
  { years: "2025 – 26", org: "eDOT", role: "AI Product Manager" },
  { years: "2023 – 24", org: "GRIDSERVE", role: "Technical Product Owner" },
  { years: "2022 – 23", org: "Bank Jago", role: "Data Product Owner" },
  { years: "2020 – 21", org: "Telkom Indonesia", role: "Product Owner" },
  { years: "2018 – 19", org: "TOPPAN Ecquaria", role: "ML Engineer" },
];

function OpenBadge({ small = false }: { small?: boolean }) {
  return (
    <p
      className={`px m-0 inline-flex items-center gap-2 self-start bg-wood text-gold-pale ${small ? "px-[11px] py-[7px] text-[14px]" : "px-3 py-2 text-[15px]"}`}
    >
      <span aria-hidden="true" className={`${small ? "h-[7px] w-[7px]" : "h-2 w-2"} bg-[#7BD88F]`} />
      Open to PM roles · remote
    </p>
  );
}

function Kbd({ children }: { children: string }) {
  return <kbd className="rounded-[4px] border border-[#CFCBC2] bg-white px-[7px] py-[3px] font-sans">{children}</kbd>;
}

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        {/* ---------------- Phones (HiFiMobile) ---------------- */}
        <div className="md:hidden">
          <section className="flex flex-col gap-4 px-5 pb-2 pt-5">
            <OpenBadge small />
            <h1 className="hd m-0 text-[36px] leading-[1.06] tracking-[-0.02em]">Product manager for data and AI products</h1>
            <p className="p">From bank reconciliation to AI hardware design. 8 years across fintech, telco, EV and B2B.</p>
            <Link href="/case-studies" className="btn b1">
              View case studies
            </Link>
            <Link href="/contact" className="btn b2">
              Get in touch
            </Link>
          </section>

          <section className="p-5" aria-label="My room">
            <Link
              href="/room"
              className="on-dark block bg-wood p-2 no-underline shadow-[6px_6px_0_#D9C9B0]"
            >
              <div className="room">
                <RoomArt alt="Preview of my pixel-art room" />
              </div>
              <div className="flex items-center justify-between px-[6px] pb-1 pt-3">
                <span className="px text-[16px] text-gold-pale">▸ Enter my room</span>
                <span className="px text-[13px] text-[#E2A55B]">tap to explore</span>
              </div>
            </Link>
          </section>

          <section className="flex flex-col gap-[10px] px-5 py-4">
            <div className="flex items-baseline justify-between">
              <h2 className="hd m-0 text-[24px]">Case studies</h2>
              <Link href="/case-studies" className="text-[15px] font-semibold no-underline" aria-label="All 8 case studies">
                All 8 →
              </Link>
            </div>
            {MOBILE_CASES.map((c) => (
              <Link
                key={c.slug}
                href={`/case-studies/${c.slug}`}
                className="flex items-center gap-[14px] rounded-[12px] border border-line bg-white px-4 py-[14px] text-ink no-underline hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className="h-[34px] w-[22px] flex-none"
                  style={{ background: c.color, boxShadow: "inset 0 5px 0 rgba(255,255,255,.3)" }}
                />
                <span className="block">
                  <span className="mb-1 block text-[13px] font-medium leading-[1.2] text-muted">{c.meta}</span>
                  <span className="hd mb-[2px] block text-[18px] font-semibold">{c.title}</span>
                  <span className="p block">{c.text}</span>
                </span>
              </Link>
            ))}
          </section>

          <section className="flex flex-col gap-[10px] px-5 py-4">
            <h2 className="hd m-0 text-[24px]">Side projects</h2>
            <Link href="/side-projects" className="block rounded-[12px] border border-line bg-white px-4 py-[14px] text-ink no-underline hover:text-ink">
              <span className="hd mb-1 block text-[17px] font-semibold">IHSG Stock Watcher</span>
              <span className="p block">Indonesian stocks, explained by AI agents · pilot: one stock</span>
            </Link>
            <Link href="/side-projects" className="block rounded-[12px] border border-line bg-white px-4 py-[14px] text-ink no-underline hover:text-ink">
              <span className="hd mb-1 block text-[17px] font-semibold">Habit focus timer</span>
              <span className="p block">Focus minutes earn a monthly creature collection</span>
            </Link>
          </section>

          <section className="on-dark m-5 flex flex-col gap-3 bg-wood px-[22px] py-[26px] shadow-[6px_6px_0_#D9C9B0]">
            <p className="px m-0 text-[14px] text-gold">★ The door is open</p>
            <h2 className="hd m-0 text-[24px] !text-page">Hiring a Product, Data, Technical or AI PM?</h2>
            <Link href="/contact" className="btn b-gold">
              Get in touch
            </Link>
          </section>
          <footer>
            <p className="m-0 px-5 pb-7 text-[13px] text-muted">© 2026 Tafwida Hesaputra Suryawan</p>
          </footer>
        </div>

        {/* ---------------- Tablet and desktop (HiFiHome) ---------------- */}
        <div className="hidden md:block">
          <section className="wrap flex flex-wrap items-center gap-12 pb-6 pt-9">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[22px]">
              <OpenBadge />
              <h1 className="hd m-0 text-[56px] leading-[1.03] tracking-[-0.025em]">Product manager for data and AI products</h1>
              <p className="p !text-[19px] !text-ink-2">
                From bank reconciliation to AI hardware design. 8 years turning messy operations and new technology into
                products teams rely on.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/case-studies" className="btn b1">
                  View case studies
                </Link>
                <Link href="/contact" className="btn b2">
                  Get in touch
                </Link>
              </div>
              <p className="p !text-[14px] !text-muted">
                <a href={`mailto:${EMAIL}`} className="text-muted no-underline hover:underline">
                  {EMAIL}
                </a>{" "}
                ·{" "}
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </p>
            </div>
            <div className="min-w-0 flex-[1.45_1_560px]">
              <div className="room-frame on-dark">
                <Room basePath="/" priority />
              </div>
              <div className="mt-[18px] flex flex-wrap items-center justify-between gap-[10px]">
                <p className="px m-0 text-[16px] text-body">▸ Click anything in my room</p>
                <p className="m-0 text-[13px] font-medium leading-none text-muted">
                  <Kbd>Tab</Kbd> to move · <Kbd>Enter</Kbd> to open
                </p>
              </div>
            </div>
          </section>

          <section className="wrap pt-16">
            <div className="mb-[22px] flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <p className="eb mb-[10px]">Selected work</p>
                <h2 className="hd m-0 text-[34px] tracking-[-0.01em]">Featured case studies</h2>
              </div>
              <Link href="/case-studies" className="font-semibold no-underline">
                All 8 case studies →
              </Link>
            </div>
            <div className="autogrid gap-4" style={{ ["--min" as string]: "280px" }}>
              {FEATURED.map((f) => (
                <Link
                  key={f.slug}
                  href={`/case-studies/${f.slug}`}
                  className="flex flex-col gap-[14px] rounded-[16px] border border-line bg-white p-6 text-ink no-underline hover:border-ink hover:text-ink"
                >
                  <span className="flex items-center gap-3">
                    <span aria-hidden="true" className="h-[22px] w-[14px]" style={{ background: f.color, boxShadow: "inset 0 4px 0 rgba(255,255,255,.35)" }} />
                    <span className="eb !text-muted">{f.eyebrow}</span>
                  </span>
                  <span className="hd text-[34px] font-bold tracking-[-0.01em]">{f.stat}</span>
                  <span className="p -mt-[6px] !text-[15px]">{f.statText}</span>
                  <span className="hd mt-[6px] text-[20px] font-semibold">
                    {f.title} <span className="text-accent">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className="wrap pt-16">
            <p className="eb mb-[10px]">Experience</p>
            <h2 className="hd m-0 mb-[22px] text-[34px] tracking-[-0.01em]">8 years across fintech, telco, EV and B2B</h2>
            <ul className="autogrid m-0 list-none gap-3 p-0" style={{ ["--min" as string]: "170px" }}>
              {EXPERIENCE.map((e) => (
                <li key={e.org} className="rounded-[12px] border border-line bg-white px-[18px] py-4">
                  <p className="px m-0 mb-2 text-[14px] text-accent">{e.years}</p>
                  <p className="m-0 mb-1 text-[15px] font-semibold leading-[1.3]">{e.org}</p>
                  <p className="p !text-[14px]">{e.role}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="wrap mt-[72px] pb-14">
            <div className="on-dark flex flex-wrap items-center justify-between gap-6 bg-wood px-12 py-11 text-page shadow-[8px_8px_0_#D9C9B0]">
              <div className="max-w-[620px]">
                <p className="px m-0 mb-3 text-[16px] text-gold">★ The door is open</p>
                <h2 className="hd m-0 mb-[10px] text-[32px] !text-page">Hiring a Product, Data, Technical or AI PM?</h2>
                <p className="p !text-[#D8CFC2]">I&apos;d love to hear about the problem you&apos;re solving.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="btn b-gold">
                  Get in touch
                </Link>
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="btn b-ghost-light">
                  LinkedIn
                </a>
              </div>
            </div>
            <footer>
              <p className="p mt-6 !text-[13px] !text-muted">© 2026 Tafwida Hesaputra Suryawan · Pixel art drawn for this site</p>
            </footer>
          </section>
        </div>
      </main>
    </>
  );
}
