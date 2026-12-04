import Link from "next/link";
import Nav from "@/components/Nav";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <Nav />
      <main id="main" className="wrap flex flex-col items-start gap-5 pb-24 pt-12">
        <p className="px m-0 bg-wood px-3 py-2 text-[15px] text-gold-pale">404 · nothing on this shelf</p>
        <h1 className="hd m-0 text-[40px] leading-[1.05] tracking-[-0.02em] sm:text-[56px]">This page isn&apos;t in my room</h1>
        <p className="p max-w-[620px] !text-[18px]">
          The link may be old, or the page may have moved. Head back to the room, or pick a book from the shelf.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="btn b1">
            Back to my room
          </Link>
          <Link href="/case-studies" className="btn b2">
            View case studies
          </Link>
        </div>
      </main>
    </>
  );
}
