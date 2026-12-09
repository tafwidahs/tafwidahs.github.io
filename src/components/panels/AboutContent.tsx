import Image from "next/image";

const EXPERIENCE = [
  { org: "LMesh B.V.", role: "General Manager", years: "2026" },
  { org: "eDOT", role: "AI Product Manager", years: "2025 – 2026" },
  { org: "GRIDSERVE", role: "Technical Product Owner", years: "2023 – 2024" },
  { org: "Bank Jago", role: "Data Product Owner", years: "2022 – 2023" },
  { org: "Telkom Indonesia", role: "Product Owner", years: "2020 – 2021" },
  { org: "TOPPAN Ecquaria", role: "Machine Learning Engineer", years: "2018 – 2019" },
];

const CERTIFICATES = [
  { name: "Professional Scrum Product Owner I", detail: "Scrum.org" },
  { name: "Product Analytics", detail: "Product School" },
];

// Listed top to bottom, then left to right (grid-auto-flow: column), as in the design.
const AWARDS = [
  { name: "UI/UX & PM Stream Awardee", detail: "Telkomathon 2021" },
  { name: "Finalist, Tech Titans League", detail: "Telkomsel 2021" },
  { name: "3rd, Data Analyst Workshop", detail: "Tokopedia 2020" },
  { name: "Best Engineering Research", detail: "EEDays ITB 2018" },
  { name: "Top 9 finalist", detail: "L'Oréal Brandstorm 2018" },
  { name: "Top 12 finalist", detail: "Nescafé Kickstart 2018" },
];

const PUBLICATIONS = [
  { name: "Automatic Diabetic Retinopathy Classification with EfficientNet", detail: "IEEE TENCON 2020, Tokyo" },
  { name: "Brain Tumor Classification", detail: "IUPESM 2018, Prague" },
];

function Item({ name, detail }: { name: string; detail: string }) {
  return (
    <div>
      <p className="m-0 mb-[2px] text-[14px] font-semibold leading-[1.35] max-md:text-[16px]">{name}</p>
      <p className="p !text-[13px]">{detail}</p>
    </div>
  );
}

const BOX = "about-box flex flex-col gap-[10px] border-2 border-paper bg-white px-4 py-[14px]";
const LABEL = "px m-0 text-[15px] font-medium text-brown";

export default function AboutContent({ inRoom = false }: { inRoom?: boolean }) {
  const H = inRoom ? "h3" : "h2";
  return (
    <>
      <div className="about-top grid items-stretch gap-6 sm:grid-cols-[200px_minmax(0,1fr)]">
        <div className="flex flex-col gap-3 max-sm:items-center">
          <div className="about-portrait relative flex h-[220px] w-[200px] flex-none items-end justify-center border-4 border-[#C89B5B] bg-wood-mid">
            <Image
              src="/pixel/portrait.png"
              alt="Pixel portrait of me"
              width={192}
              height={280}
              unoptimized
              className="about-portrait-img pixelated mb-[10px] h-auto w-[144px]"
            />
            <span
              aria-hidden="true"
              className="absolute -right-[14px] -top-[14px] h-[34px] w-[34px] rounded-full border-[3px] border-wood bg-[#E5B33B] shadow-[inset_-4px_-4px_0_#C98B1E]"
            />
          </div>
          <div className="mt-auto flex flex-col gap-1 max-sm:self-stretch">
            <H className={`${LABEL} mb-1`}>Education</H>
            <p className="m-0 text-[14px] font-semibold leading-[1.35] max-md:text-[16px]">Bandung Institute of Technology</p>
            <p className="p !text-[13px]">BSc Electrical Engineering</p>
            <p className="p !text-[13px]">3.51/4.00</p>
          </div>
        </div>
        <div className="about-right flex flex-col gap-[14px]">
          <p className="p !text-ink-2">
            Hi, I&apos;m Tafwida! Product manager with 8 years across fintech, telco, EV and B2B. Most of my work sits
            where operations meet data and AI: reconciliation, partner data, AI APIs and AI-designed hardware. Outside work
            I build small apps, with my grey cat nearby.
          </p>
          <div className="flex-1 border-2 border-paper bg-white px-4 pb-2 pt-[6px]">
            <H className={`${LABEL} my-2`}>Experience</H>
            <dl className="m-0">
              {EXPERIENCE.map((e) => (
                <div
                  key={e.org}
                  className="about-row grid grid-cols-[150px_minmax(0,1fr)_100px] gap-3 border-t-2 border-dashed border-paper py-2 text-[14px] leading-[1.3] max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-x-3 max-sm:gap-y-1 max-sm:text-[16px]"
                >
                  <dt className="font-semibold">{e.org}</dt>
                  <dd className="m-0 text-body max-sm:order-3 max-sm:col-span-2">{e.role}</dd>
                  <dd className="px m-0 text-right text-accent-dark max-sm:order-2">{e.years}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="grid items-stretch gap-3 sm:grid-cols-3">
        <div className={BOX}>
          <H className={LABEL}>Certificates</H>
          {CERTIFICATES.map((i) => (
            <Item key={i.name} {...i} />
          ))}
        </div>
        <div className={`${BOX} sm:col-span-2`}>
          <H className={LABEL}>Awards</H>
          <div className="grid gap-x-6 gap-y-[10px] sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3 lg:grid-cols-3 lg:grid-rows-2">
            {AWARDS.map((i) => (
              <Item key={i.name} {...i} />
            ))}
          </div>
        </div>
      </div>

      <div className={BOX}>
        <H className={LABEL}>Publications · 2 international papers in machine learning</H>
        <div className="grid grid-cols-2 gap-[14px] grid-1-sm">
          {PUBLICATIONS.map((i) => (
            <Item key={i.name} {...i} />
          ))}
        </div>
      </div>
    </>
  );
}
