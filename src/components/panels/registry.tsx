import type { ReactNode } from "react";
import type { PanelIcon } from "./PanelFrame";
import ShelfContent from "./ShelfContent";
import ComputerContent from "./ComputerContent";
import AboutContent from "./AboutContent";
import GameContent from "./GameContent";
import ContactContent from "./ContactContent";

export type PanelKey = "shelf" | "about" | "computer" | "game" | "door";

export type PanelDef = {
  key: PanelKey;
  href: string; // the real page for this panel
  kicker: string;
  title: string;
  icon: PanelIcon;
  maxWidth: number;
  closeLabel: string;
  content: (inRoom: boolean) => ReactNode;
};

export const PANELS: Record<PanelKey, PanelDef> = {
  shelf: {
    key: "shelf", href: "/case-studies", kicker: "THE BOOKSHELF", title: "Case studies", icon: "books",
    maxWidth: 1000, closeLabel: "Close bookshelf", content: (inRoom) => <ShelfContent inRoom={inRoom} />,
  },
  about: {
    key: "about", href: "/about", kicker: "THE PHOTO + MEDAL", title: "About me", icon: "medal",
    maxWidth: 1060, closeLabel: "Close", content: (inRoom) => <AboutContent inRoom={inRoom} />,
  },
  computer: {
    key: "computer", href: "/skills", kicker: "THE COMPUTER", title: "Skills and tools", icon: "computer",
    maxWidth: 1000, closeLabel: "Close", content: (inRoom) => <ComputerContent inRoom={inRoom} />,
  },
  game: {
    key: "game", href: "/side-projects", kicker: "THE GAME STATION", title: "Side projects", icon: "game",
    maxWidth: 1040, closeLabel: "Close", content: () => <GameContent />,
  },
  door: {
    key: "door", href: "/contact", kicker: "THE DOOR", title: "Get in touch", icon: "door",
    maxWidth: 860, closeLabel: "Close", content: (inRoom) => <ContactContent inRoom={inRoom} />,
  },
};

export const panelForPath = (path: string): PanelKey | null =>
  (Object.values(PANELS).find((p) => p.href === path)?.key as PanelKey | undefined) ?? null;
