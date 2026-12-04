import type { Metadata } from "next";
import PanelPage from "@/components/PanelPage";

export const metadata: Metadata = {
  title: "About me",
  description:
    "Product manager with 8 years across fintech, telco, EV and B2B. Experience, education, certificates, awards and publications.",
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return <PanelPage panel="about" />;
}
