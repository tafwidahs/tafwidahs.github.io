// The bookshelf (HiFiShelf). Each book is one case study, newest first.

export type BookTag = "AI" | "Data" | "Delivery";

export type Book = {
  slug: string; // route under /case-studies
  anchor?: string; // optional #id on that page
  color: string; // spine colour
  meta: string;
  tag: BookTag;
  title: string;
  blurb: string;
};

export const books: Book[] = [
  { slug: "himesh", color: "#4E6E8E", meta: "LMesh · 2026", tag: "AI", title: "HiMesh", blurb: "9 of 9 epics, from chat to digital twin" },
  { slug: "lmesh-platform", color: "#C98B3B", meta: "LMesh · 2026", tag: "Delivery", title: "LMesh Platform", blurb: "One home for ~10 client projects" },
  { slug: "auto-reconciliation", color: "#B4562A", meta: "Bank Jago · 2022–23", tag: "Data", title: "Auto-Reconciliation", blurb: "~10 hrs a week of manual work removed" },
  { slug: "partner-data", color: "#A34A4A", meta: "Bank Jago · 2022–23", tag: "Data", title: "Partner data", blurb: "12 months of payouts, every amount traceable" },
  { slug: "picaso-ekyc", color: "#6E8B5A", meta: "Telkom · 2020–21", tag: "AI", title: "Picaso eKYC", blurb: "Passed 4 go-to-market reviews" },
  { slug: "ocr-total-solution", color: "#2F4A5E", meta: "Telkom · 2020–21", tag: "AI", title: "OCR Total Solution", blurb: "2 hiring campaigns screened" },
  { slug: "corpu-dacs", color: "#E2A55B", meta: "Telkom · 2020–21", tag: "Data", title: "Corpu Dacs", blurb: "~75% faster learning-plan design" },
  { slug: "telkom", anchor: "e-vent", color: "#8E6B9E", meta: "Telkom · 2020–21", tag: "Delivery", title: "E-Vent", blurb: "2 phases shipped in 2 months" },
];

export const bookHref = (b: Book) => `/case-studies/${b.slug}${b.anchor ? `#${b.anchor}` : ""}`;
