import type { AnyCaseStudy } from "./types";
import himesh from "./himesh";
import lmeshPlatform from "./lmesh-platform";
import autoReconciliation from "./auto-reconciliation";
import partnerData from "./partner-data";
import picasoEkyc from "./picaso-ekyc";
import ocrTotalSolution from "./ocr-total-solution";
import corpuDacs from "./corpu-dacs";
import telkom from "./telkom";

export const caseStudies: AnyCaseStudy[] = [
  himesh,
  lmeshPlatform,
  autoReconciliation,
  partnerData,
  picasoEkyc,
  ocrTotalSolution,
  corpuDacs,
  telkom,
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
