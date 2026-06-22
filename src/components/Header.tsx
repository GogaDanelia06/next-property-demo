"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { navLabel, type Locale } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { cn } from "@/lib/utils";

export function Header({ locale }: { locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const base = `/${locale}`;
  const callLabel = locale === "ka" ? "ზარის მოთხოვნა" : "Request a call";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 backdrop-blur transition-colors duration-300",
        scrolled ? "border-b border-ink/10 bg-cream/90" : "bg-cream/60",
      )}
    >
      <div className="container-content flex h-16 items-center justify-between gap-4">
        <Link
          href={base}
          className="font-display text-xl font-semibold tracking-[0.28em] text-ink"
        >
          Solara
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.key}
              href={`${base}${item.href}`}
              className="link-underline text-sm text-ink/75 transition-colors hover:text-ink"
            >
              {navLabel(item, locale)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher locale={locale} />
          <Link
            href={`${base}/contacts`}
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-gold hover:text-ink"
          >
            {callLabel}
          </Link>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span className="flex flex-col gap-1.5">
            <span className="block h-0.5 w-6 bg-ink" />
            <span className="block h-0.5 w-6 bg-ink" />
            <span className="block h-0.5 w-6 bg-ink" />
          </span>
        </button>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col bg-cream lg:hidden">
          <div className="container-content flex h-16 items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-[0.28em] text-ink">
              Solara
            </span>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center text-2xl text-ink"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>
          <nav className="container-content mt-6 flex flex-col gap-1">
            {nav.map((item) => (
              <Link
                key={item.key}
                href={`${base}${item.href}`}
                onClick={() => setMenuOpen(false)}
                className="border-b border-ink/10 py-4 font-display text-2xl font-light text-ink"
              >
                {navLabel(item, locale)}
              </Link>
            ))}
          </nav>
          <div className="container-content mt-8 flex items-center gap-4">
            <LanguageSwitcher locale={locale} />
            <Link
              href={`${base}/contacts`}
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream"
            >
              {callLabel}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
