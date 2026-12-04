import Link from "next/link";
import type { ReactNode, Ref } from "react";

export type PanelIcon = "books" | "computer" | "medal" | "game" | "door";

function Icon({ icon }: { icon: PanelIcon }) {
  switch (icon) {
    case "books":
      return (
        <span aria-hidden="true" className="flex items-end gap-[3px]">
          <span className="h-[22px] w-[7px] bg-[#B4562A]" />
          <span className="h-[26px] w-[7px] bg-[#E2A55B]" />
          <span className="h-[20px] w-[7px] bg-[#4E6E8E]" />
        </span>
      );
    case "computer":
      return (
        <span aria-hidden="true" className="flex items-end gap-[3px]">
          <span className="h-[18px] w-[7px] bg-[#6FE0C4]" />
          <span className="h-[24px] w-[7px] bg-[#D9CFBC]" />
        </span>
      );
    case "medal":
      return <span aria-hidden="true" className="h-[24px] w-[24px] rounded-full border-[3px] border-wood bg-[#E5B33B]" />;
    case "game":
      return <span aria-hidden="true" className="h-[18px] w-[26px] border-[3px] border-wood bg-[#23452F]" />;
    case "door":
      return <span aria-hidden="true" className="h-[26px] w-[18px] border-[3px] border-wood bg-[#7A4E2C]" />;
  }
}

type Props = {
  kicker: string;
  title: string;
  titleId: string;
  icon: PanelIcon;
  maxWidth: number;
  closeLabel?: string;
  /** In the room overlay: a button that closes the dialog. On a full page: a link home. */
  onClose?: () => void;
  closeRef?: Ref<HTMLButtonElement>;
  headingLevel?: "h1" | "h2";
  children: ReactNode;
};

export default function PanelFrame({
  kicker,
  title,
  titleId,
  icon,
  maxWidth,
  closeLabel = "Close",
  onClose,
  closeRef,
  headingLevel = "h2",
  children,
}: Props) {
  const Heading = headingLevel;
  const closeInner = (
    <>
      ✕ Close <span className="text-[12px] text-muted max-sm:hidden">Esc</span>
    </>
  );
  return (
    <section className="panel" style={{ maxWidth }} aria-labelledby={titleId}>
      <div className="panel-head on-dark">
        <div className="flex min-w-0 items-center gap-[14px]">
          <Icon icon={icon} />
          <div className="min-w-0">
            <p className="px m-0 mb-1 text-[14px] text-[#E2A55B]">{kicker}</p>
            <Heading id={titleId} className="hd m-0 text-[22px] font-bold !text-cream sm:text-[26px]">
              {title}
            </Heading>
          </div>
        </div>
        {onClose ? (
          <button ref={closeRef} type="button" className="pbtn shrink-0" aria-label={closeLabel} onClick={onClose}>
            {closeInner}
          </button>
        ) : (
          <Link href="/" className="pbtn shrink-0" aria-label={`${closeLabel}, back to my room`}>
            {closeInner}
          </Link>
        )}
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}
