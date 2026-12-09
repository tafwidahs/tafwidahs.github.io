"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import PanelFrame from "@/components/panels/PanelFrame";
import { PANELS, normPath, panelForPath, slashPath, type PanelKey } from "@/components/panels/registry";

type Hotspot = {
  key: PanelKey;
  label: string;
  aria: string;
  left: number;
  top: number;
  w: number;
  h: number;
  align?: "left" | "right";
  hint?: boolean; // label shown before any interaction (desktop only)
};

// Positions copied from HiFiHome, in % of the room.
const HOTSPOTS: Hotspot[] = [
  { key: "shelf", label: "Case studies", aria: "Case studies", left: 2.5, top: 16.25, w: 19.2, h: 61.25, align: "left", hint: true },
  { key: "about", label: "About me", aria: "About me", left: 25, top: 18.75, w: 12.5, h: 16.25 },
  { key: "computer", label: "Skills and tools", aria: "Skills and tools", left: 37.5, top: 38.75, w: 26.7, h: 38.75 },
  { key: "game", label: "Side projects", aria: "Side projects", left: 73.3, top: 51.25, w: 16.7, h: 26.25 },
  { key: "door", label: "Contact", aria: "Contact", left: 90.8, top: 22.5, w: 9.2, h: 55, align: "right" },
];

const ROOM_ALT =
  "Pixel-art room at night: a bookshelf, a framed photo with a medal, a desk with a computer and lamp, me in glasses, a game station and a door, with my grey-and-white cat walking across the floor";

export function Cat() {
  return (
    <div className="cat" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="w" src="/pixel/cat-walk.png" alt="" width={384} height={68} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="s" src="/pixel/cat-sit.png" alt="" width={96} height={68} />
    </div>
  );
}

export function RoomArt({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <div className="room-art">
      {/* Lossless pixel art: served as the original PNG and scaled with nearest-neighbour. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pixel/room.png"
        alt={alt}
        width={960}
        height={640}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        loading={priority ? "eager" : "lazy"}
      />
      <Cat />
    </div>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * The interactive room. Each object is a real link to its page; with JS, a click opens the
 * same content as a dialog over the dimmed room and updates the URL so it can be shared.
 * `basePath` is the URL of the page the room lives on ("/" or "/room").
 */
export default function Room({ basePath, priority = false }: { basePath: string; priority?: boolean }) {
  const [open, setOpen] = useState<PanelKey | null>(null);
  const [active, setActive] = useState<PanelKey | null>(null); // touch: tapped once, label showing
  const pointerType = useRef<string>("mouse");
  const pushed = useRef(false);
  const returnTo = useRef<HTMLElement | null>(null);
  const hotspotRefs = useRef<Partial<Record<PanelKey, HTMLAnchorElement | null>>>({});
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  // Arriving back on a pushed panel URL (back/forward after leaving the page) reopens it.
  useEffect(() => {
    const key = panelForPath(window.location.pathname);
    if (key && normPath(window.location.pathname) !== normPath(basePath)) {
      pushed.current = Boolean(window.history.state?.roomPanel);
      setOpen(key);
    }
  }, [basePath]);

  // Back / forward buttons open and close panels.
  useEffect(() => {
    const onPop = () => {
      const path = window.location.pathname;
      if (normPath(path) === normPath(basePath)) {
        pushed.current = false;
        setOpen(null);
      } else {
        const key = panelForPath(path);
        if (key) {
          // an entry we pushed earlier: closing should step back to the room
          pushed.current = Boolean(window.history.state?.roomPanel);
          setOpen(key);
        }
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [basePath]);

  const openPanel = useCallback((key: PanelKey, from: HTMLElement) => {
    returnTo.current = from;
    window.history.pushState({ roomPanel: key }, "", slashPath(PANELS[key].href));
    pushed.current = true;
    setActive(null);
    setOpen(key);
  }, []);

  const close = useCallback(() => {
    if (pushed.current) {
      window.history.back(); // popstate closes the panel
    } else {
      window.history.replaceState(window.history.state, "", slashPath(basePath));
      setOpen(null);
    }
  }, [basePath]);

  // While open: lock scroll, make the page inert, focus the panel, handle Esc and Tab.
  useEffect(() => {
    if (!open) return;
    const root = document.getElementById("site-root");
    root?.setAttribute("inert", "");
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      } else if (e.key === "Tab" && dialogRef.current) {
        const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
          (el) => !el.hasAttribute("hidden") && el.offsetParent !== null,
        );
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const key = open;
    const refs = hotspotRefs.current;
    return () => {
      document.removeEventListener("keydown", onKey);
      root?.removeAttribute("inert");
      document.documentElement.style.overflow = prevOverflow;
      // focus returns to the object that opened the panel
      const target = returnTo.current ?? refs[key] ?? null;
      target?.focus({ preventScroll: true });
    };
  }, [open, close]);

  // Desktop: a room panel never scrolls. If it is still taller than the window after the compact
  // spacing in globals.css, shrink it to fit (down to 70%; below that, scrolling is kinder than tiny text).
  const [fit, setFit] = useState<{ scale: number; lost: number } | null>(null);
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const inner = dialog?.parentElement;
    if (!dialog || !inner) return;
    const measure = () => {
      if (window.innerWidth < 768) return setFit(null);
      const cs = getComputedStyle(inner);
      const avail = window.innerHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const h = dialog.offsetHeight; // layout height, not affected by the transform
      const scale = Math.min(1, avail / h);
      setFit(scale >= 0.7 ? { scale, lost: h * (1 - scale) } : null);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(dialog);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      setFit(null);
    };
  }, [open]);

  const onHotspotClick = (e: MouseEvent<HTMLAnchorElement>, key: PanelKey) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; // let new-tab clicks through
    e.preventDefault();
    // Touch has no hover: the first tap shows the label, the second opens the panel.
    if (pointerType.current === "touch" && active !== key) {
      setActive(key);
      return;
    }
    openPanel(key, e.currentTarget);
  };

  const panel = open ? PANELS[open] : null;

  return (
    <>
      <div className="room" onPointerLeave={() => pointerType.current !== "touch" && setActive(null)}>
        <RoomArt alt={ROOM_ALT} priority={priority} />
        {HOTSPOTS.map((h) => (
          <a
            key={h.key}
            ref={(el) => {
              hotspotRefs.current[h.key] = el;
            }}
            href={slashPath(PANELS[h.key].href)}
            aria-label={h.aria}
            className={`obj ${active === h.key ? "is-active" : ""}`}
            style={{
              left: `min(${h.left}%, calc(100% - 44px))`,
              top: `${h.top}%`,
              width: `${h.w}%`,
              height: `${h.h}%`,
              minWidth: 44,
              minHeight: 44,
            }}
            onPointerDown={(e: PointerEvent) => {
              pointerType.current = e.pointerType;
            }}
            onKeyDown={() => {
              pointerType.current = "keyboard";
            }}
            onBlur={() => setActive((a) => (a === h.key ? null : a))}
            onClick={(e) => onHotspotClick(e, h.key)}
          >
            <span className={`tag ${h.align ? `align-${h.align}` : ""} ${h.hint && !active ? "on" : ""}`} aria-hidden="true">
              {h.label}
            </span>
          </a>
        ))}
      </div>

      {mounted &&
        panel &&
        createPortal(
          <div className={`overlay ${fit ? "overlay-fit" : ""}`} role="presentation" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="overlay-bg" aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pixel/room.png" alt="" width={960} height={640} />
            </div>
            <div
              className="overlay-inner"
              onClick={(e) => e.target === e.currentTarget && close()}
              role="presentation"
            >
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby={`panel-${panel.key}-title`}
                className="w-full"
                style={{
                  maxWidth: panel.maxWidth,
                  ...(fit && fit.scale < 1
                    ? { transform: `scale(${fit.scale})`, transformOrigin: "top center", marginBottom: -fit.lost }
                    : null),
                }}
              >
                <PanelFrame
                  kicker={panel.kicker}
                  title={panel.title}
                  titleId={`panel-${panel.key}-title`}
                  icon={panel.icon}
                  maxWidth={panel.maxWidth}
                  closeLabel={panel.closeLabel}
                  onClose={close}
                  closeRef={closeRef}
                >
                  {panel.content(true)}
                </PanelFrame>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
