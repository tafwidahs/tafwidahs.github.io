import type { Metadata } from "next";
import PanelPage from "@/components/PanelPage";

export const metadata: Metadata = {
  title: "Case studies",
  description:
    "Eight case studies in AI, data and delivery: HiMesh, LMesh Platform, Auto-Reconciliation, partner data, Picaso eKYC, OCR Total Solution, Corpu Dacs and E-Vent.",
  alternates: { canonical: "/case-studies/" },
};

export default function CaseStudiesPage() {
  return <PanelPage panel="shelf" />;
}
