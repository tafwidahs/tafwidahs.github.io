import Image from "next/image";
import type { CSSProperties } from "react";
import Rich from "@/components/Rich";
import type { Block } from "@/content/case-studies/types";

const minVar = (min: number, gap = 16): CSSProperties =>
  ({ ["--min" as string]: `${min}px`, gap } as CSSProperties);

function Figure({ b }: { b: Extract<Block, { type: "figure" }> }) {
  if (b.framed) {
    return (
      <figure className="card m-0 flex justify-center rounded-[16px] p-4 sm:p-8">
        <Image
          src={b.src}
          alt={b.alt}
          width={b.width}
          height={b.height}
          sizes="(max-width: 900px) 100vw, 820px"
          className="block h-auto w-full max-w-[820px]"
        />
        {b.caption && (
          <figcaption className="p mt-[14px] !text-[15px]">
            <Rich text={b.caption} />
          </figcaption>
        )}
      </figure>
    );
  }
  return (
    <figure className="m-0 min-w-0">
      <Image
        src={b.src}
        alt={b.alt}
        width={b.width}
        height={b.height}
        sizes="(max-width: 767px) 100vw, (max-width: 1120px) 60vw, 1056px"
        className="block h-auto w-full rounded-[14px] border border-line bg-white"
      />
      {b.caption && (
        <figcaption className="p mt-[14px] !text-[15px]">
          <Rich text={b.caption} />
        </figcaption>
      )}
    </figure>
  );
}

export function BlockView({ b }: { b: Block }) {
  switch (b.type) {
    case "p":
      return (
        <p className={`cs-p ${b.size === "sm" ? "body-sm !text-[15px]" : ""} ${b.narrow ? "max-w-[860px]" : ""}`}>
          <Rich text={b.text} />
        </p>
      );
    case "subhead":
      return <h3 className="hd m-0 text-[17px] font-semibold leading-[1.3]">{b.text}</h3>;
    case "bullets":
      return (
        <ul className="m-0 flex max-w-[860px] flex-col gap-[6px] pl-[22px] text-[16px] leading-[1.6] text-body">
          {b.items.map((t, i) => (
            <li key={i}>
              <Rich text={t} />
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <ol className="m-0 list-decimal pl-[22px] text-[16px] leading-[1.7] text-body">
          {b.items.map((t, i) => (
            <li key={i}>
              <Rich text={t} />
            </li>
          ))}
        </ol>
      );
    case "boxes": {
      const List = b.ordered ? "ol" : "ul";
      return (
        <List className="m-0 flex list-none flex-col gap-[10px] p-0">
          {b.items.map((t, i) => (
            <li key={i} className="card rounded-[10px] px-[18px] py-[14px] text-[15px] leading-[1.5] text-body max-md:text-[16px] [&_strong]:text-ink">
              <Rich text={t} />
            </li>
          ))}
        </List>
      );
    }
    case "grid":
      return (
        <div className="autogrid items-start" style={minVar(b.min, b.gap)}>
          {b.children.map((c, i) => (
            <BlockView key={i} b={c} />
          ))}
        </div>
      );
    case "stack":
      return (
        <div
          className={`flex min-w-0 flex-col ${b.card ? "card rounded-[16px] px-5 py-6 sm:px-7" : ""}`}
          style={{ gap: b.gap ?? 16 }}
        >
          {b.children.map((c, i) => (
            <BlockView key={i} b={c} />
          ))}
        </div>
      );
    case "cards":
      return (
        <div className="autogrid" style={minVar(b.min, b.min >= 600 ? 12 : 16)}>
          {b.items.map((c) => (
            <div key={c.title} className="card rounded-[14px] px-6 py-[22px]">
              <h3 className="hd m-0 mb-2 text-[18px] font-semibold leading-[1.3]">{c.title}</h3>
              <p className="p !text-[15px]">
                <Rich text={c.text} />
              </p>
            </div>
          ))}
        </div>
      );
    case "decisions":
      return (
        <div className="flex flex-col gap-4">
          {b.items.map((d, i) => (
            <article key={d.title} className="card autogrid rounded-[16px] px-5 py-6 sm:px-8 sm:py-7" style={minVar(260, 24)}>
              <div>
                <p className="hd m-0 mb-[10px] text-[15px] font-bold leading-none !text-accent">Decision {i + 1}</p>
                <h3 className="hd m-0 text-[22px] font-semibold leading-[1.25]">{d.title}</h3>
              </div>
              {d.body.map((t, j) => (
                <p key={j} className="cs-p !text-[16px]">
                  <Rich text={t} />
                </p>
              ))}
            </article>
          ))}
        </div>
      );
    case "changes":
      return (
        <div className="flex flex-col gap-4">
          {b.items.map((c, i) => (
            <article key={i} className="card autogrid rounded-[16px] px-5 py-6 sm:px-8" style={minVar(240, 24)}>
              <div>
                <p className="m-0 mb-2 text-[13px] font-semibold uppercase leading-none tracking-[.08em] text-muted">{c.when}</p>
                <p className="cs-p !text-[16px] font-medium !text-ink">{c.changed}</p>
              </div>
              <div>
                <p className="m-0 mb-2 text-[13px] font-semibold uppercase leading-none tracking-[.08em] text-accent">What I did</p>
                <p className="cs-p !text-[16px]">{c.did}</p>
              </div>
              <div>
                <p className="m-0 mb-2 text-[13px] font-semibold uppercase leading-none tracking-[.08em] text-[#0F6B45]">Result</p>
                <p className="cs-p !text-[16px]">{c.result}</p>
              </div>
            </article>
          ))}
        </div>
      );
    case "figure":
      return <Figure b={b} />;
  }
}
