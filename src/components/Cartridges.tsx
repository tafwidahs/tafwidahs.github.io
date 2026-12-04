import Image from "next/image";
import { STOCK_WATCHER_URL } from "@/lib/site";

// Side projects as game cartridges (HiFiGame panel and HiFiSide page share this).

function CartridgeHead({ label }: { label: string }) {
  return (
    <div className="flex items-center justify-between bg-wood-mid px-[14px] py-2">
      <span className="px text-[14px] text-[#E2A55B]">{label}</span>
      <span aria-hidden="true" className="flex gap-1">
        <span className="h-[10px] w-[10px] bg-[#B4562A]" />
        <span className="h-[10px] w-[10px] bg-[#6FE0C4]" />
      </span>
    </div>
  );
}

function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div className="box-border h-[176px] w-[96px] shrink-0 rounded-[16px] bg-wood p-2">
      <div className="box-border flex h-full w-full flex-col items-center justify-center gap-[6px] rounded-[9px] bg-cream p-2">
        {children}
      </div>
    </div>
  );
}

const SQUARES = ["#B4562A", "#E2A55B", "#E6D8C0", "#4E6E8E", "#E6D8C0", "#E6D8C0", "#6E8B5A", "#E6D8C0", "#E6D8C0"];

export default function Cartridges({ size = "page" }: { size?: "panel" | "page" }) {
  const h3 = `hd m-0 ${size === "page" ? "text-[24px]" : "text-[20px]"}`;
  const Heading = size === "page" ? "h2" : "h3";
  return (
    <>
      <article className="flex flex-col border-4 border-wood bg-white shadow-[6px_6px_0_#D9C9B0]">
        <CartridgeHead label="CARTRIDGE 01 · WEB" />
        <Image
          src="/cases/stock-watcher.webp"
          alt="IHSG Stock Watcher home page: Indonesian stocks, explained by agents"
          width={1070}
          height={388}
          sizes="(max-width: 767px) 100vw, 560px"
          className="block h-auto w-full border-b-4 border-wood"
        />
        <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-[18px]">
          <Heading className={h3}>IHSG Stock Watcher</Heading>
          <p className="p !text-[15px]">
            Indonesian stocks, explained by AI agents: news impact, fundamentals, valuation, flows and commodity prices,
            plus an experimental price-range forecast shown next to its own track record, including where it hasn&apos;t
            yet beaten a simple baseline.
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            <li className="tagchip tagchip-dark">Pilot: one stock</li>
            <li className="tagchip">AI agents</li>
            <li className="tagchip">Vercel</li>
          </ul>
          <div className="mt-auto pt-[6px]">
            <a
              href={STOCK_WATCHER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pbtn pbtn-dark"
            >
              ▶ Open live<span className="sr-only"> IHSG Stock Watcher (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </article>

      <article className="flex flex-col border-4 border-wood bg-white shadow-[6px_6px_0_#D9C9B0]">
        <CartridgeHead label="CARTRIDGE 02 · iOS + ANDROID" />
        <div
          className="flex justify-center gap-[14px] overflow-x-auto border-b-4 border-wood bg-tan p-[18px]"
          role="img"
          aria-label="Three phone screens of the habit focus timer: a 24:59 reading timer, a December collection with 4 of 9 creatures adopted, and minutes per habit"
        >
          <Phone>
            <p className="px m-0 text-[11px] text-brown">Reading</p>
            <p className="px m-0 text-[22px] text-wood">24:59</p>
            <span className="h-[6px] w-[46px] bg-paper">
              <span className="block h-full w-[60%] bg-[#B4562A]" />
            </span>
          </Phone>
          <Phone>
            <p className="px m-0 text-[11px] text-brown">December</p>
            <div className="grid grid-cols-[repeat(3,16px)] gap-[5px]">
              {SQUARES.map((c, i) => (
                <span key={i} className="h-4 w-4" style={{ background: c }} />
              ))}
            </div>
            <p className="m-0 text-center text-[10px] leading-[1.3] text-body">4 of 9 adopted</p>
          </Phone>
          <Phone>
            <p className="px m-0 text-[11px] text-brown">Habits</p>
            {[
              ["Reading", "320m"],
              ["Coding", "540m"],
              ["Piano", "90m"],
            ].map(([h, m]) => (
              <div key={h} className="flex w-16 justify-between text-[10px] font-medium leading-[1.2] text-ink-2">
                <span>{h}</span>
                <span>{m}</span>
              </div>
            ))}
          </Phone>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-5 pb-5 pt-[18px]">
          <Heading className={h3}>Habit focus timer</Heading>
          <p className="p !text-[15px]">
            A focus timer where each habit&apos;s focused minutes earn a monthly collection of creatures to adopt and
            evolve. Minutes belong to one habit and one month, so time on one can&apos;t buy progress in another.
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            <li className="tagchip">Expo + React Native</li>
            <li className="tagchip">TypeScript</li>
            <li className="tagchip">On-device SQLite</li>
            <li className="tagchip">Skia pixel animation</li>
          </ul>
          <div className="mt-auto pt-[6px]">
            <p className="px m-0 text-[14px] text-brown">■ Built for my own use · no public download</p>
          </div>
        </div>
      </article>
    </>
  );
}
