import { EMAIL, LINKEDIN_LABEL, LINKEDIN_URL } from "@/lib/site";
import CopyButton from "./CopyButton";

export default function ContactContent({ inRoom = false }: { inRoom?: boolean }) {
  const H = inRoom ? "h3" : "h2";
  return (
    <>
      <div className="flex items-center gap-[22px]">
        <div aria-hidden="true" className="relative h-[110px] w-[74px] flex-none border-4 border-wood bg-[#7A4E2C] max-sm:hidden">
          <span className="absolute left-[10px] top-3 h-8 w-[46px] bg-[#6A4126]" />
          <span className="absolute left-[10px] top-[52px] h-11 w-[46px] bg-[#6A4126]" />
          <span className="absolute right-2 top-14 h-[7px] w-[7px] bg-[#E5B33B]" />
        </div>
        <div>
          <H className="hd m-0 mb-2 text-[30px]">Come on in.</H>
          <p className="p">
            I&apos;m open to Product, Data, Technical and AI Product Manager roles, remote-friendly. The fastest way to
            reach me is email.
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-[14px] grid-1-sm">
        <div className="flex flex-col gap-2 border-2 border-paper bg-white px-5 py-[18px]">
          <p className="px m-0 text-[15px] text-brown">Email</p>
          <p className="hd m-0 break-all text-[20px] font-semibold">{EMAIL}</p>
          <div className="mt-[6px] flex flex-wrap gap-2">
            <a href={`mailto:${EMAIL}`} className="pbtn pbtn-dark">
              ✉ Write to me
            </a>
            <CopyButton value={EMAIL} />
          </div>
        </div>
        <div className="flex flex-col gap-2 border-2 border-paper bg-white px-5 py-[18px]">
          <p className="px m-0 text-[15px] text-brown">LinkedIn</p>
          <p className="hd m-0 break-all text-[20px] font-semibold">{LINKEDIN_LABEL}</p>
          <div className="mt-[6px]">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="pbtn pbtn-white"
            >
              Open profile ↗<span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
