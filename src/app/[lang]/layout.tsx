import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIAssistant } from "@/components/AIAssistant";
import { locales, isLocale, SITE_URL, type Locale } from "@/lib/i18n";
import { company, offices } from "@/lib/content";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Solara — Branded Residences in Velarra, Marran Emirates & Zamara",
    template: "%s · Solara",
  },
  description:
    "Solara develops hotel-branded residences with the world's leading hospitality names — Belmara, Calvana and more. Designed for lifestyle, built for yield.",
  keywords: [
    "branded residences",
    "Maravel real estate",
    "Virenza apartments",
    "property investment Velarra",
    "Belmara residences",
    "Calvana residences",
  ],
  openGraph: {
    title: "Solara — Branded Residences",
    description:
      "Hotel-branded residences across Velarra, the Marran Emirates and Zamara. Designed for lifestyle, built for yield.",
    type: "website",
    siteName: "Solara",
  },
  robots: { index: true, follow: true },
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLocale(params.lang)) notFound();
  const locale = params.lang as Locale;

  const hq = offices[0];
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${SITE_URL}/#organization`,
    name: company.legalName,
    description:
      "Developer of hotel-branded residences across Velarra, the Marran Emirates and Zamara.",
    email: company.email,
    telephone: company.phone,
    url: SITE_URL,
    address: {
      "@type": "PostalAddress",
      streetAddress: hq.address,
      addressLocality: hq.city,
      addressCountry: hq.country,
    },
    sameAs: Object.values(company.social),
    areaServed: ["Velarra", "Marran Emirates", "Zamara"],
  };

  return (
    <html lang={locale} className={`${display.variable} ${sans.variable}`}>
      <body className="bg-cream font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header locale={locale} />
        <main id="main">{children}</main>
        <Footer locale={locale} />
        <AIAssistant />
      </body>
    </html>
  );
}
