import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Cartridges from "@/components/Cartridges";

export const metadata: Metadata = {
  title: "Side projects",
  description:
    "Small products I design and ship myself: IHSG Stock Watcher, Indonesian stocks explained by AI agents, and a habit focus timer.",
  alternates: { canonical: "/side-projects/" },
};

export default function SideProjectsPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <section className="wrap pb-4 pt-6 md:pt-10">
          <p className="eb mb-3">Side projects</p>
          <h1 className="hd m-0 mb-3 text-[34px] leading-[1.1] tracking-[-0.02em] sm:text-[48px]">
            Things I build to stay close to the craft
          </h1>
          <p className="p max-w-[720px] !text-[18px]">
            Small products I design and ship myself, end to end, the same product thinking as my day job.
          </p>
        </section>
        <section className="wrap autogrid gap-7 pb-[72px] pt-6" style={{ ["--min" as string]: "420px" }}>
          <Cartridges size="page" />
        </section>
      </main>
    </>
  );
}
