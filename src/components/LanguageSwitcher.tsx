"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { locales, localeNames, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  function switchTo(next: Locale) {
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/") || `/${next}`);
    setOpen(false);
  }

  return (
    <div className="relative" onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex items-center gap-1 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-medium text-ink/80 transition-colors hover:border-ink/40"
      >
        {localeNames[locale]}
        <span aria-hidden className="text-[0.6rem]">▾</span>
      </button>
      {open ? (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 w-28 overflow-hidden rounded-xl border border-ink/10 bg-cream py-1 shadow-xl"
        >
          {locales.map((l) => (
            <li key={l} role="option" aria-selected={l === locale}>
              <button
                type="button"
                onClick={() => switchTo(l)}
                className={cn(
                  "block w-full px-4 py-1.5 text-left text-sm transition-colors hover:bg-sand",
                  l === locale ? "font-semibold text-gold-dark" : "text-ink/75",
                )}
              >
                {localeNames[l]}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
