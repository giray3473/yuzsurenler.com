"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getSite, navLinks } from "@/lib/content";

export function Header() {
  const pathname = usePathname();
  const site = getSite();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const solid = scrolled || open || pathname !== "/";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid
          ? "bg-navy/95 text-white shadow-[0_8px_30px_rgba(38,31,17,0.35)] backdrop-blur-md"
          : "bg-transparent text-white"
      }`}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link href="/" className="font-display text-lg font-bold tracking-tight md:text-xl">
          YÜZSÜRENLER
        </Link>

        <nav className="hidden items-center gap-5 xl:flex" aria-label="Ana menü">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-opacity hover:opacity-100 ${
                  active ? "text-gold opacity-100" : "opacity-80"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.phoneHref}
            className="btn btn-primary hidden sm:inline-flex !min-h-10 !px-4 !text-sm"
          >
            Hemen Ara
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menü</span>
            <span className="flex w-4 flex-col gap-1.5">
              <span
                className={`h-0.5 w-full bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`h-0.5 w-full bg-white transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`h-0.5 w-full bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`border-t border-white/10 bg-navy xl:hidden ${open ? "block" : "hidden"}`}
      >
        <nav className="container-site flex flex-col gap-1 py-4" aria-label="Mobil menü">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-3 text-sm font-medium text-white/90 hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="btn btn-primary mt-2 w-full sm:hidden"
          >
            Hemen Ara →
          </a>
        </nav>
      </div>
    </header>
  );
}
