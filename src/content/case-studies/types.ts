/**
 * Case study content model. Each case study lives in its own file in this folder,
 * so text can be edited without touching any component.
 *
 * Text fields marked `Rich` support **bold** segments.
 */
export type Rich = string;

export type Block =
  /** A paragraph. `size: "sm"` is the 16px variant used inside cards. */
  | { type: "p"; text: Rich; size?: "sm"; narrow?: boolean }
  /** A small bold heading inside a section, e.g. "What success meant". */
  | { type: "subhead"; text: string }
  /** A bulleted list. */
  | { type: "bullets"; items: Rich[] }
  /** A plain numbered list. */
  | { type: "steps"; items: Rich[] }
  /** Items in white boxes; `ordered` renders them as a numbered list. */
  | { type: "boxes"; items: Rich[]; ordered?: boolean }
  /** Children laid out in a responsive grid; `min` is the smallest column width in px. */
  | { type: "grid"; min: number; gap?: number; children: Block[] }
  /** Children stacked vertically. `card` wraps them in a white card. */
  | { type: "stack"; gap?: number; card?: boolean; children: Block[] }
  /** White cards with a title and a short text. */
  | { type: "cards"; min: number; items: { title: string; text: Rich }[] }
  /** "Decision 1, 2, ..." articles. */
  | { type: "decisions"; items: { title: string; body: Rich[] }[] }
  /** "What changed / What I did / Result" rows. */
  | { type: "changes"; items: { when: string; changed: string; did: string; result: string }[] }
  /** A screenshot or diagram. `framed` puts it on a white card with padding. */
  | {
      type: "figure";
      src: string;
      alt: string;
      width: number;
      height: number;
      caption?: Rich;
      framed?: boolean;
    };

export type Section = {
  eyebrow: string;
  heading: string;
  blocks: Block[];
};

export type NextLink = {
  /** "Next case study", "Previous case study" or "Next" */
  label: string;
  title: string;
  slug: string;
  direction: "next" | "previous";
};

export type CaseStudy = {
  kind: "case";
  slug: string;
  metaTitle: string;
  eyebrow: string;
  title: string;
  lede: string;
  facts: { label: string; value: string }[];
  stats: { value: string; text: string }[];
  sections: Section[];
  next: NextLink;
};

/** The "Work at Telkom" hub page: links to three case studies plus E-Vent. */
export type CaseHub = {
  kind: "hub";
  slug: string;
  metaTitle: string;
  eyebrow: string;
  title: string;
  lede: string;
  cards: { eyebrow: string; title: string; text: string; slug: string }[];
  earlier: {
    eyebrow: string;
    id: string;
    title: string;
    text: string;
    meta: string;
    points: Rich[];
  };
  next: NextLink;
};

export type AnyCaseStudy = CaseStudy | CaseHub;
