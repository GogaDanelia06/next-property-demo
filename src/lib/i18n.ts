// Lightweight i18n scaffolding. The architecture supports all 7 languages the
// brand targets; this demo fully populates English (`en`) and includes
// Georgian (`ka`) navigation/labels as proof of the structure. Other locales
// fall back to English copy until translations are supplied.

export const locales = ["en", "ka", "ru", "ua", "pl", "tr", "ar"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeNames: Record<Locale, string> = {
  en: "EN",
  ka: "ქარ",
  ru: "RU",
  ua: "UA",
  pl: "PL",
  tr: "TR",
  ar: "AR",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

type Dict = {
  cta: { call: string; explore: string; viewAll: string; enquire: string; book: string };
  hero: { eyebrow: string; title: string; subtitle: string };
  sections: {
    projects: string;
    invest: string;
    management: string;
    contact: string;
  };
  labels: {
    from: string;
    roi: string;
    sold: string;
    delivery: string;
    beds: string;
    status: string;
  };
};

const en: Dict = {
  cta: {
    call: "Request a call",
    explore: "Explore projects",
    viewAll: "View all projects",
    enquire: "Enquire",
    book: "Book a viewing",
  },
  hero: {
    eyebrow: "Branded residences · Velarra · Marran Emirates · Zamara",
    title: "Own a five-star address.",
    subtitle:
      "Solara develops hotel-branded residences with the world's leading hospitality names — designed for lifestyle and built for yield.",
  },
  sections: {
    projects: "Signature developments",
    invest: "Where to invest",
    management: "Hands-off ownership",
    contact: "Speak to an advisor",
  },
  labels: {
    from: "From",
    roi: "Target ROI",
    sold: "sold",
    delivery: "Delivery",
    beds: "Layouts",
    status: "Status",
  },
};

const ka: Partial<Dict> = {
  cta: {
    call: "ზარის მოთხოვნა",
    explore: "პროექტების ნახვა",
    viewAll: "ყველა პროექტი",
    enquire: "დაკავშირება",
    book: "დაჯავშნე ჩვენება",
  },
  hero: {
    eyebrow: "ბრენდირებული აპარტამენტები · ველარა · მარანი · ზამარა",
    title: "ფლობდე ხუთვარსკვლავიან მისამართს.",
    subtitle:
      "Solara აშენებს სასტუმროს ბრენდის აპარტამენტებს მსოფლიოს წამყვან ჰოსპიტალითი ბრენდებთან ერთად.",
  },
};

const dictionaries: Record<Locale, Dict> = {
  en,
  ka: { ...en, ...ka } as Dict,
  ru: en,
  ua: en,
  pl: en,
  tr: en,
  ar: en,
};

export function getDict(locale: Locale): Dict {
  return dictionaries[locale] ?? en;
}

/** Localised navigation label (Georgian where available, else English). */
export function navLabel(
  item: { label: string; labelKa?: string },
  locale: Locale,
): string {
  if (locale === "ka" && item.labelKa) return item.labelKa;
  return item.label;
}

// Single source of truth for the production origin (used by metadataBase,
// JSON-LD, canonical/hreflang alternates, sitemap and robots).
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://solaragroup.com";

// Internal locale codes -> valid BCP-47 hreflang values. Note "ua" -> "uk":
// Ukrainian's language code is "uk"; "ua" is the country, invalid as hreflang.
export const hreflang: Record<Locale, string> = {
  en: "en",
  ka: "ka",
  ru: "ru",
  ua: "uk",
  pl: "pl",
  tr: "tr",
  ar: "ar",
};

/** Build the `languages` map (+ x-default) for a locale-relative path. */
export function languageAlternates(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[hreflang[l]] = `${SITE_URL}/${l}${path}`;
  languages["x-default"] = `${SITE_URL}/${defaultLocale}${path}`;
  return languages;
}

/**
 * Canonical + hreflang alternates for a page.
 * `path` is the locale-relative path (e.g. "" for home, "/projects",
 * "/projects/belmara") — do NOT include the locale prefix.
 */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: `${SITE_URL}/${locale}${path}`,
    languages: languageAlternates(path),
  };
}
