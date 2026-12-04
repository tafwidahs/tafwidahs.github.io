import type { Metadata } from "next";
import PanelPage from "@/components/PanelPage";

export const metadata: Metadata = {
  title: "Get in touch",
  description:
    "Open to Product, Data, Technical and AI Product Manager roles, remote-friendly. Reach me by email or on LinkedIn.",
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return <PanelPage panel="door" />;
}
