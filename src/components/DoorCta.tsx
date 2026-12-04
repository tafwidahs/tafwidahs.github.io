import Link from "next/link";

/** The dark "door is open" call to action used at the bottom of pages. */
export function CaseDoorCta() {
  return (
    <section className="wrap-case mt-16">
      <div className="on-dark flex flex-wrap items-center justify-between gap-5 bg-wood px-6 py-8 text-page shadow-[8px_8px_0_#D9C9B0] sm:px-10 sm:py-9">
        <div>
          <p className="px m-0 mb-[10px] text-[15px] font-medium text-gold">★ The door is open</p>
          <p className="hd m-0 text-[24px] font-bold leading-[1.2] !text-page sm:text-[26px]">Want to talk about this project?</p>
        </div>
        <Link href="/contact" className="btn b-gold">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
