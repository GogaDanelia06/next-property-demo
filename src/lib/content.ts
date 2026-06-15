// Central content model for the NEXT redesign demo.
// Project names, brands, locations, offices, contacts and languages are taken
// from the live next-property.com site; per-unit figures are representative
// placeholders for the demo and would be replaced with real data on migration.

export type ProjectStatus = "Selling" | "Under construction" | "Completed";

export interface Project {
  slug: string;
  name: string;
  brand: "Radisson Blu" | "Wyndham" | "NEXT";
  city: string;
  country: string;
  category: string; // e.g. "Branded residences"
  status: ProjectStatus;
  soldPct: number;
  priceFrom: number; // USD
  roi?: number; // annual %, where marketed
  beds: string; // e.g. "Studio – 3 bed"
  delivery: string; // e.g. "Q4 2026"
  short: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

export const company = {
  name: "NEXT",
  legalName: "NEXT Group",
  tagline: "Branded residences, built to outlast trends.",
  founded: 2018,
  email: "info@nextgroup.ge",
  phone: "+995 514 11 11 11",
  phoneHref: "+995514111111",
  whatsapp: "https://wa.me/995514111111",
  social: {
    facebook: "https://www.facebook.com/nextgroup.ge",
    instagram: "https://www.instagram.com/nextproperty_com/",
    youtube: "https://www.youtube.com/channel/UCzFa8vW9wy1PlOo_xvXQs2A/videos",
    linkedin: "https://www.linkedin.com/company/next-group-batumi/",
  },
  stats: [
    { value: "15+", label: "Signature developments" },
    { value: "3,900", label: "Branded hotel rooms" },
    { value: "4", label: "Markets" },
    { value: "12%", label: "Target annual ROI" },
  ],
};

export interface NavItem {
  key: string;
  href: string; // locale-relative, e.g. "/about-us"
  label: string;
  labelKa?: string;
}

export const nav: NavItem[] = [
  { key: "about", href: "/about-us", label: "About", labelKa: "ჩვენ შესახებ" },
  { key: "projects", href: "/projects", label: "Projects", labelKa: "პროექტები" },
  { key: "invest", href: "/invest", label: "Investment", labelKa: "საინვესტიციო გარემო" },
  {
    key: "management",
    href: "/property-management",
    label: "Property management",
    labelKa: "უძრავი ქონების მართვა",
  },
  { key: "news", href: "/news", label: "News", labelKa: "სიახლეები" },
  { key: "contacts", href: "/contacts", label: "Contacts", labelKa: "კონტაქტი" },
];

export interface Office {
  city: string;
  country: string;
  region: string;
  address: string;
  hours: string;
}

export const offices: Office[] = [
  {
    city: "Batumi",
    country: "Georgia",
    region: "Headquarters",
    address: "Sherif Khimshiashvili St, Batumi",
    hours: "Mon–Sun, 10:00–20:00",
  },
  {
    city: "Tbilisi",
    country: "Georgia",
    region: "Caucasus",
    address: "Vake District, Tbilisi",
    hours: "Mon–Sun, 10:00–20:00",
  },
  {
    city: "Kyiv",
    country: "Ukraine",
    region: "Europe",
    address: "Pechersk, Kyiv",
    hours: "Mon–Sat, 10:00–19:00",
  },
  {
    city: "Almaty",
    country: "Kazakhstan",
    region: "Central Asia",
    address: "Bostandyk District, Almaty",
    hours: "Mon–Sat, 10:00–19:00",
  },
  {
    city: "Dubai",
    country: "UAE",
    region: "Middle East",
    address: "Business Bay, Dubai",
    hours: "Mon–Sun, 10:00–20:00",
  },
  {
    city: "Tatu City",
    country: "Kenya",
    region: "East Africa",
    address: "Tatu City, Nairobi",
    hours: "Mon–Fri, 09:00–18:00",
  },
];

export interface InvestmentLocation {
  slug: string;
  city: string;
  blurb: string;
  stats: { value: string; label: string }[];
}

export const investmentLocations: InvestmentLocation[] = [
  {
    slug: "why-batumi",
    city: "Batumi",
    blurb:
      "A Black Sea resort city with year-round tourism, 0% tax on rental income for residents of many treaties, and the fastest-growing branded-residence market in the region.",
    stats: [
      { value: "12%", label: "Target ROI" },
      { value: "48 mo", label: "Avg. payback" },
      { value: "5M+", label: "Annual tourists" },
    ],
  },
  {
    slug: "why-tbilisi",
    city: "Tbilisi",
    blurb:
      "Georgia's capital pairs a fast-growing tech and hospitality economy with a low-tax regime and strong long-let demand from a young professional population.",
    stats: [
      { value: "10%", label: "Target ROI" },
      { value: "1.2M", label: "Population" },
      { value: "Low", label: "Property tax" },
    ],
  },
  {
    slug: "why-dubai",
    city: "Dubai",
    blurb:
      "A global safe-haven market with 0% income tax, residency-by-investment, and deep liquidity across the luxury branded-residence segment.",
    stats: [
      { value: "0%", label: "Income tax" },
      { value: "Golden", label: "Visa eligible" },
      { value: "USD", label: "Pegged currency" },
    ],
  },
  {
    slug: "why-kenya",
    city: "Kenya",
    blurb:
      "Tatu City is a 5,000-acre special economic zone outside Nairobi — East Africa's standout master-planned community and a frontier branded-residence opportunity.",
    stats: [
      { value: "SEZ", label: "Tax incentives" },
      { value: "5,000", label: "Acre city" },
      { value: "High", label: "Growth market" },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "radisson",
    name: "Radisson Blu Apartments",
    brand: "Radisson Blu",
    city: "Batumi",
    country: "Georgia",
    category: "Branded residences",
    status: "Selling",
    soldPct: 78,
    priceFrom: 165000,
    roi: 12,
    beds: "Studio – 3 bed",
    delivery: "Q2 2026",
    short: "Five-star branded living on the Batumi seafront, managed by Radisson Blu.",
    description:
      "A landmark seafront tower of fully serviced branded residences operated to Radisson Blu's five-star standard. Owners earn from a professional rental programme while enjoying hotel-grade amenities, concierge and spa.",
    highlights: ["Seafront location", "Hotel-managed rental pool", "Spa, pool & concierge", "Turnkey furnished"],
    featured: true,
  },
  {
    slug: "wyndham-residence",
    name: "Wyndham Residences",
    brand: "Wyndham",
    city: "Batumi",
    country: "Georgia",
    category: "Branded residences",
    status: "Selling",
    soldPct: 64,
    priceFrom: 149000,
    roi: 12,
    beds: "Studio – 2 bed",
    delivery: "Q4 2026",
    short: "Wyndham-operated residences blending resort hospitality with ownership.",
    description:
      "Wyndham Residences brings globally recognised hospitality to Batumi, with serviced apartments designed for both lifestyle and yield. A managed rental programme handles everything from guests to housekeeping.",
    highlights: ["Global hotel brand", "Managed rental income", "Rooftop infinity pool", "Flexible payment plan"],
    featured: true,
  },
  {
    slug: "next-gardens",
    name: "NEXT Gardens",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Resort residences",
    status: "Under construction",
    soldPct: 41,
    priceFrom: 98000,
    roi: 11,
    beds: "Studio – 3 bed",
    delivery: "Q3 2027",
    short: "Green, low-density resort living wrapped around landscaped courtyards.",
    description:
      "A calmer counterpoint to the seafront towers — NEXT Gardens is built around landscaped courtyards, pools and walking paths, with residences designed for families and long-stay guests alike.",
    highlights: ["Landscaped courtyards", "Family-oriented", "On-site amenities", "Strong long-let demand"],
    featured: true,
  },
  {
    slug: "next-amani",
    name: "NEXT Amani",
    brand: "NEXT",
    city: "Tatu City",
    country: "Kenya",
    category: "Branded residences",
    status: "Under construction",
    soldPct: 33,
    priceFrom: 89000,
    roi: 13,
    beds: "1 – 3 bed",
    delivery: "Q1 2028",
    short: "NEXT's flagship East African community inside Tatu City SEZ.",
    description:
      "NEXT Amani extends the branded-residence model into one of Africa's most ambitious master-planned cities. Residences sit within a special economic zone offering tax incentives and exceptional growth potential.",
    highlights: ["Tatu City SEZ", "Tax incentives", "Frontier growth market", "Master-planned community"],
  },
  {
    slug: "next-downtown",
    name: "NEXT Downtown",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Urban residences",
    status: "Selling",
    soldPct: 57,
    priceFrom: 112000,
    roi: 11,
    beds: "Studio – 2 bed",
    delivery: "Q4 2026",
    short: "City-centre residences steps from Batumi's business and nightlife core.",
    description:
      "Positioned in the heart of Batumi, NEXT Downtown is built for short-let yield and urban lifestyle, with retail at the base and direct access to the city's main attractions.",
    highlights: ["City-centre", "High short-let demand", "Ground-floor retail", "Smart-home ready"],
  },
  {
    slug: "next-magnolia",
    name: "NEXT Magnolia",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Resort residences",
    status: "Under construction",
    soldPct: 29,
    priceFrom: 104000,
    roi: 11,
    beds: "Studio – 3 bed",
    delivery: "Q2 2027",
    short: "Botanical-inspired resort residences near the Batumi coastline.",
    description:
      "Inspired by the nearby botanical gardens, NEXT Magnolia pairs greenery-rich architecture with full resort amenities and a managed rental programme.",
    highlights: ["Botanical theme", "Resort amenities", "Managed rentals", "Sea proximity"],
  },
  {
    slug: "next-oriental",
    name: "Tbilisi Oriental by NEXT",
    brand: "NEXT",
    city: "Tbilisi",
    country: "Georgia",
    category: "Urban residences",
    status: "Selling",
    soldPct: 48,
    priceFrom: 96000,
    roi: 10,
    beds: "Studio – 3 bed",
    delivery: "Q3 2026",
    short: "Design-led capital-city residences with skyline views.",
    description:
      "Tbilisi Oriental brings NEXT's branded approach to the capital, with architecture that nods to the city's heritage and interiors built for the long-let professional market.",
    highlights: ["Capital city", "Skyline views", "Long-let demand", "Design-led interiors"],
  },
  {
    slug: "tbilisi-downtown-by-next",
    name: "Tbilisi Downtown by NEXT",
    brand: "NEXT",
    city: "Tbilisi",
    country: "Georgia",
    category: "Urban residences",
    status: "Under construction",
    soldPct: 22,
    priceFrom: 102000,
    roi: 10,
    beds: "Studio – 2 bed",
    delivery: "Q1 2028",
    short: "Mixed-use downtown living at the centre of Tbilisi.",
    description:
      "A mixed-use development in central Tbilisi combining residences, offices and retail — built for owners who want capital-city exposure with strong rental fundamentals.",
    highlights: ["Mixed-use", "Central Tbilisi", "Office + retail", "Flexible plans"],
  },
  {
    slug: "next-coral",
    name: "NEXT Coral",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Resort residences",
    status: "Selling",
    soldPct: 61,
    priceFrom: 108000,
    roi: 11,
    beds: "Studio – 2 bed",
    delivery: "Q4 2026",
    short: "Coastal resort residences with a managed rental programme.",
    description:
      "NEXT Coral is a coastal resort development designed for hands-off ownership, with a full amenity deck and a professional rental operation handling guests year-round.",
    highlights: ["Coastal", "Amenity deck", "Hands-off ownership", "Year-round rental"],
  },
  {
    slug: "next-collection",
    name: "NEXT Collection",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Premium residences",
    status: "Selling",
    soldPct: 52,
    priceFrom: 138000,
    roi: 11,
    beds: "1 – 4 bed",
    delivery: "Q3 2027",
    short: "A curated collection of larger premium residences.",
    description:
      "NEXT Collection focuses on larger-format, higher-specification homes for owners who want a primary or secondary residence rather than a pure investment unit.",
    highlights: ["Larger formats", "Higher specification", "Premium finishes", "Lifestyle-led"],
  },
  {
    slug: "next-address",
    name: "NEXT Address",
    brand: "NEXT",
    city: "Tbilisi",
    country: "Georgia",
    category: "Urban residences",
    status: "Under construction",
    soldPct: 18,
    priceFrom: 94000,
    roi: 10,
    beds: "Studio – 2 bed",
    delivery: "Q2 2028",
    short: "A statement address in a fast-growing Tbilisi district.",
    description:
      "NEXT Address anchors a fast-developing district of Tbilisi, designed for early-stage investors seeking capital appreciation alongside rental yield.",
    highlights: ["Early-stage pricing", "Growth district", "Capital appreciation", "Smart-home ready"],
  },
  {
    slug: "villa-park",
    name: "Villa Park",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Villas",
    status: "Selling",
    soldPct: 44,
    priceFrom: 320000,
    beds: "3 – 5 bed",
    delivery: "Q4 2027",
    short: "Private villas with gardens in a gated resort setting.",
    description:
      "Villa Park offers private, garden-set villas within a gated community — a rare low-density option for owners who want space, privacy and resort amenities.",
    highlights: ["Private villas", "Gated community", "Gardens", "Resort amenities"],
  },
  {
    slug: "next-apartments",
    name: "NEXT Apartments",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Apartments",
    status: "Completed",
    soldPct: 96,
    priceFrom: 86000,
    roi: 10,
    beds: "Studio – 2 bed",
    delivery: "Delivered",
    short: "A completed, income-producing apartment building — proof of delivery.",
    description:
      "A delivered and operating asset, NEXT Apartments demonstrates the company's track record: handed over on schedule and already generating rental income for owners.",
    highlights: ["Delivered", "Income-producing", "Proven track record", "Move-in ready"],
  },
  {
    slug: "next-white",
    name: "NEXT White",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Premium residences",
    status: "Under construction",
    soldPct: 37,
    priceFrom: 124000,
    roi: 11,
    beds: "Studio – 3 bed",
    delivery: "Q1 2027",
    short: "Light-filled, minimalist residences near the coast.",
    description:
      "NEXT White is a study in light and restraint — minimalist architecture, generous glazing and a calm material palette, all wrapped in NEXT's managed-rental model.",
    highlights: ["Minimalist design", "Generous glazing", "Calm palette", "Managed rentals"],
  },
  {
    slug: "next-green",
    name: "NEXT Green",
    brand: "NEXT",
    city: "Batumi",
    country: "Georgia",
    category: "Resort residences",
    status: "Under construction",
    soldPct: 26,
    priceFrom: 99000,
    roi: 11,
    beds: "Studio – 2 bed",
    delivery: "Q3 2027",
    short: "Sustainability-minded residences with greenery at their core.",
    description:
      "NEXT Green foregrounds sustainability — energy-efficient systems, planted terraces and shared gardens — for owners who want a lower-footprint asset without sacrificing yield.",
    highlights: ["Energy efficient", "Planted terraces", "Shared gardens", "Lower footprint"],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function featuredProjects(): Project[] {
  const f = projects.filter((p) => p.featured);
  return f.length ? f : projects.slice(0, 3);
}

// --- Imagery ---------------------------------------------------------------
// Licensed stock photography bundled in /public/images. For a paid build these
// are swapped for NEXT's own project renders (same filenames keep the wiring).

const projectImages: Record<string, string> = {
  radisson: "/images/tower-1.jpg",
  "wyndham-residence": "/images/tower-2.jpg",
  "next-gardens": "/images/resort-1.jpg",
  "next-amani": "/images/exterior-3.jpg",
  "next-downtown": "/images/city-1.jpg",
  "next-magnolia": "/images/pool-1.jpg",
  "next-oriental": "/images/exterior-4.jpg",
  "tbilisi-downtown-by-next": "/images/exterior-1.jpg",
  "next-coral": "/images/coast-1.jpg",
  "next-collection": "/images/exterior-2.jpg",
  "next-address": "/images/coast-2.jpg",
  "villa-park": "/images/villa-1.jpg",
  "next-apartments": "/images/dubai-1.jpg",
  "next-white": "/images/villa-2.jpg",
  "next-green": "/images/pool-2.jpg",
};

export function imageFor(slug: string): string {
  return projectImages[slug] ?? "/images/exterior-1.jpg";
}

export const heroImage = "/images/coast-2.jpg";

export const sectionImages = {
  management: "/images/interior-1.jpg",
  about: "/images/tower-1.jpg",
};

const galleryImages = [
  "/images/interior-2.jpg",
  "/images/room-1.jpg",
  "/images/pool-1.jpg",
  "/images/interior-3.jpg",
  "/images/resort-1.jpg",
  "/images/room-2.jpg",
  "/images/interior-4.jpg",
  "/images/pool-2.jpg",
  "/images/interior-1.jpg",
];

/** Deterministic 3-image gallery (interior/amenity shots) for a project. */
export function galleryFor(slug: string): string[] {
  let h = 0;
  for (let i = 0; i < slug.length; i++) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  const start = h % galleryImages.length;
  return [0, 1, 2].map((k) => galleryImages[(start + k) % galleryImages.length]);
}
