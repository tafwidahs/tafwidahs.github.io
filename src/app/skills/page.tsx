import type { Metadata } from "next";
import PanelPage from "@/components/PanelPage";

export const metadata: Metadata = {
  title: "Skills and tools",
  description:
    "What I bring to a product team, and the tools I use for product work, data engineering, ML, cloud and integration.",
  alternates: { canonical: "/skills/" },
};

export default function SkillsPage() {
  return <PanelPage panel="computer" />;
}
