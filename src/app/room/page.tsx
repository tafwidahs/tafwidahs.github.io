import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Room from "@/components/room/Room";

export const metadata: Metadata = {
  title: "My room",
  description:
    "Explore my pixel-art room: the bookshelf holds case studies, the photo and medal are about me, the computer lists skills and tools, the game station has side projects and the door is how to reach me.",
  alternates: { canonical: "/room/" },
};

export default function RoomPage() {
  return (
    <>
      <Nav />
      <main id="main" className="pb-16">
        <h1 className="sr-only">My room</h1>
        <div className="mx-auto max-w-[1200px] md:px-8 md:pt-6">
          <div className="room-frame on-dark !rounded-none !p-0 !shadow-none md:!p-[10px] md:!shadow-[8px_8px_0_#D9C9B0]">
            <Room basePath="/room" priority />
          </div>
          <p className="px mx-5 mt-4 text-[16px] text-body md:mx-0 md:hidden">
            ▸ Tap an object to see its name, tap again to open it
          </p>
          <p className="px mx-5 mt-4 hidden text-[16px] text-body md:mx-0 md:block">▸ Click anything in my room</p>
        </div>
      </main>
    </>
  );
}
