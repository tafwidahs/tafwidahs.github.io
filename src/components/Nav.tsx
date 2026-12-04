"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const LINKS = [
  { href: "/case-studies", label: "Case studies" },
  { href: "/side-projects", label: "Side projects" },
  { href: "/about", label: "About" },
];

export default function Nav({ width = "site" }: { width?: "site" | "case" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!menuRef.current?.contains(t) && !btnRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="relative">
      <nav
        aria-label="Main"
        className={`${width === "case" ? "wrap-case" : "wrap"} flex items-center justify-between gap-4 py-[14px] md:py-[22px]`}
      >
        <Link href="/" className="flex items-center gap-[10px] text-ink no-underline hover:text-ink">
          <span
            aria-hidden="true"
            className="px inline-flex h-[28px] w-[28px] items-center justify-center bg-wood text-[14px] font-semibold text-gold md:h-[30px] md:w-[30px] md:text-[15px]"
          >
            T
          </span>
          <span className="hd text-[16px] font-semibold md:text-[17px]">
            <span className="md:hidden">Tafwida H. S.</span>
            <span className="hidden md:inline">Tafwida H. Suryawan</span>
          </span>
        </Link>

        <div className="hidden items-center gap-[26px] text-[15px] font-medium md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isCurrent(l.href) ? "page" : undefined}
              className={`no-underline hover:text-accent ${isCurrent(l.href) ? "text-ink underline decoration-accent decoration-2 underline-offset-[6px]" : "text-body"}`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            aria-current={isCurrent("/contact") ? "page" : undefined}
            className="btn b1 !min-h-[42px] !px-[18px] !text-[14px]"
          >
            Contact
          </Link>
        </div>

        <button
          ref={btnRef}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="flex h-[44px] w-[44px] flex-col items-center justify-center gap-[4px] rounded-[10px] border-2 border-ink bg-transparent md:hidden"
        >
          <span className="h-[2px] w-[18px] bg-ink" />
          <span className="h-[2px] w-[18px] bg-ink" />
          <span className="h-[2px] w-[18px] bg-ink" />
        </button>
      </nav>

      <div
        ref={menuRef}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-y-2 border-ink bg-page md:hidden"
      >
        <ul className="m-0 flex list-none flex-col p-0">
          {[...LINKS, { href: "/skills", label: "Skills and tools" }, { href: "/contact", label: "Contact" }].map((l) => (
            <li key={l.href} className="border-b border-line last:border-b-0">
              <Link
                href={l.href}
                aria-current={isCurrent(l.href) ? "page" : undefined}
                className="flex min-h-[52px] items-center px-5 text-[17px] font-medium text-ink no-underline"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
