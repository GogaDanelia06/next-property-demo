// Central content model for the Solara demo site.
// Brand, projects, locations, offices and contacts are fictional — created for
// a portfolio piece. Per-unit figures are representative placeholders.

export type ProjectStatus = "Selling" | "Under construction" | "Completed";

export interface Project {
  slug: string;
  name: string;
  brand: "Belmara" | "Calvana" | "Solara";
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
  name: "Solara",
  legalName: "Solara Group",
  tagline: "Branded residences, built to outlast trends.",
  founded: 2018,
  email: "info@solaragroup.com",
  phone: "+44 20 7946 0188",
  phoneHref: "+442079460188",
  whatsapp: "https://wa.me/442079460188",
  social: {
    facebook: "https://www.facebook.com/solaragroup",
    instagram: "https://www.instagram.com/solaragroup/",
    youtube: "https://www.youtube.com/@solaragroup",
    linkedin: "https://www.linkedin.com/company/solara-group/",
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
    city: "Maravel",
    country: "Velarra",
    region: "Headquarters",
    address: "Azure Promenade, Maravel",
    hours: "Mon–Sun, 10:00–20:00",
  },
  {
    city: "Virenza",
    country: "Velarra",
    region: "Velarra",
    address: "Lirenza District, Virenza",
    hours: "Mon–Sun, 10:00–20:00",
  },
  {
    city: "Lysander",
    country: "Norvenia",
    region: "Europe",
    address: "Old Town, Lysander",
    hours: "Mon–Sat, 10:00–19:00",
  },
  {
    city: "Suvanti",
    country: "Karastan",
    region: "Central Asia",
    address: "Almira District, Suvanti",
    hours: "Mon–Sat, 10:00–19:00",
  },
  {
    city: "Halcyon City",
    country: "Marran Emirates",
    region: "Middle East",
    address: "Marina Quarter, Halcyon City",
    hours: "Mon–Sun, 10:00–20:00",
  },
  {
    city: "Nuvana City",
    country: "Zamara",
    region: "East Africa",
    address: "Nuvana City, Teranga",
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
    slug: "why-maravel",
    city: "Maravel",
    blurb:
      "An Azure Coast resort city with year-round tourism, 0% tax on rental income for residents of many treaties, and the fastest-growing branded-residence market in the region.",
    stats: [
      { value: "12%", label: "Target ROI" },
      { value: "48 mo", label: "Avg. payback" },
      { value: "5M+", label: "Annual tourists" },
    ],
  },
  {
    slug: "why-virenza",
    city: "Virenza",
    blurb:
      "Velarra's capital pairs a fast-growing tech and hospitality economy with a low-tax regime and strong long-let demand from a young professional population.",
    stats: [
      { value: "10%", label: "Target ROI" },
      { value: "1.2M", label: "Population" },
      { value: "Low", label: "Property tax" },
    ],
  },
  {
    slug: "why-halcyon",
    city: "Halcyon City",
    blurb:
      "A global safe-haven market with 0% income tax, residency-by-investment, and deep liquidity across the luxury branded-residence segment.",
    stats: [
      { value: "0%", label: "Income tax" },
      { value: "Investor", label: "Visa eligible" },
      { value: "USD", label: "Pegged currency" },
    ],
  },
  {
    slug: "why-zamara",
    city: "Zamara",
    blurb:
      "Nuvana City is a 5,000-acre special economic zone outside Teranga — East Africa's standout master-planned community and a frontier branded-residence opportunity.",
    stats: [
      { value: "SEZ", label: "Tax incentives" },
      { value: "5,000", label: "Acre city" },
      { value: "High", label: "Growth market" },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "belmara",
    name: "Belmara Apartments",
    brand: "Belmara",
    city: "Maravel",
    country: "Velarra",
    category: "Branded residences",
    status: "Selling",
    soldPct: 78,
    priceFrom: 165000,
    roi: 12,
    beds: "Studio – 3 bed",
    delivery: "Q2 2026",
    short: "Five-star branded living on the Maravel seafront, managed by Belmara.",
    description:
      "A landmark seafront tower of fully serviced branded residences operated to Belmara's five-star standard. Owners earn from a professional rental programme while enjoying hotel-grade amenities, concierge and spa.",
    highlights: ["Seafront location", "Hotel-managed rental pool", "Spa, pool & concierge", "Turnkey furnished"],
    featured: true,
  },
  {
    slug: "calvana-residence",
    name: "Calvana Residences",
    brand: "Calvana",
    city: "Maravel",
    country: "Velarra",
    category: "Branded residences",
    status: "Selling",
    soldPct: 64,
    priceFrom: 149000,
    roi: 12,
    beds: "Studio – 2 bed",
    delivery: "Q4 2026",
    short: "Calvana-operated residences blending resort hospitality with ownership.",
    description:
      "Calvana Residences brings globally recognised hospitality to Maravel, with serviced apartments designed for both lifestyle and yield. A managed rental programme handles everything from guests to housekeeping.",
    highlights: ["Global hotel brand", "Managed rental income", "Rooftop infinity pool", "Flexible payment plan"],
    featured: true,
  },
  {
    slug: "solara-gardens",
    name: "Solara Gardens",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Resort residences",
    status: "Under construction",
    soldPct: 41,
    priceFrom: 98000,
    roi: 11,
    beds: "Studio – 3 bed",
    delivery: "Q3 2027",
    short: "Green, low-density resort living wrapped around landscaped courtyards.",
    description:
      "A calmer counterpoint to the seafront towers — Solara Gardens is built around landscaped courtyards, pools and walking paths, with residences designed for families and long-stay guests alike.",
    highlights: ["Landscaped courtyards", "Family-oriented", "On-site amenities", "Strong long-let demand"],
    featured: true,
  },
  {
    slug: "solara-amani",
    name: "Solara Amani",
    brand: "Solara",
    city: "Nuvana City",
    country: "Zamara",
    category: "Branded residences",
    status: "Under construction",
    soldPct: 33,
    priceFrom: 89000,
    roi: 13,
    beds: "1 – 3 bed",
    delivery: "Q1 2028",
    short: "Solara's flagship East African community inside Nuvana City SEZ.",
    description:
      "Solara Amani extends the branded-residence model into one of Africa's most ambitious master-planned cities. Residences sit within a special economic zone offering tax incentives and exceptional growth potential.",
    highlights: ["Nuvana City SEZ", "Tax incentives", "Frontier growth market", "Master-planned community"],
  },
  {
    slug: "solara-downtown",
    name: "Solara Downtown",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Urban residences",
    status: "Selling",
    soldPct: 57,
    priceFrom: 112000,
    roi: 11,
    beds: "Studio – 2 bed",
    delivery: "Q4 2026",
    short: "City-centre residences steps from Maravel's business and nightlife core.",
    description:
      "Positioned in the heart of Maravel, Solara Downtown is built for short-let yield and urban lifestyle, with retail at the base and direct access to the city's main attractions.",
    highlights: ["City-centre", "High short-let demand", "Ground-floor retail", "Smart-home ready"],
  },
  {
    slug: "solara-magnolia",
    name: "Solara Magnolia",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Resort residences",
    status: "Under construction",
    soldPct: 29,
    priceFrom: 104000,
    roi: 11,
    beds: "Studio – 3 bed",
    delivery: "Q2 2027",
    short: "Botanical-inspired resort residences near the Maravel coastline.",
    description:
      "Inspired by the nearby botanical gardens, Solara Magnolia pairs greenery-rich architecture with full resort amenities and a managed rental programme.",
    highlights: ["Botanical theme", "Resort amenities", "Managed rentals", "Sea proximity"],
  },
  {
    slug: "solara-oriental",
    name: "Virenza Oriental by Solara",
    brand: "Solara",
    city: "Virenza",
    country: "Velarra",
    category: "Urban residences",
    status: "Selling",
    soldPct: 48,
    priceFrom: 96000,
    roi: 10,
    beds: "Studio – 3 bed",
    delivery: "Q3 2026",
    short: "Design-led capital-city residences with skyline views.",
    description:
      "Virenza Oriental brings Solara's branded approach to the capital, with architecture that nods to the city's heritage and interiors built for the long-let professional market.",
    highlights: ["Capital city", "Skyline views", "Long-let demand", "Design-led interiors"],
  },
  {
    slug: "virenza-downtown-by-solara",
    name: "Virenza Downtown by Solara",
    brand: "Solara",
    city: "Virenza",
    country: "Velarra",
    category: "Urban residences",
    status: "Under construction",
    soldPct: 22,
    priceFrom: 102000,
    roi: 10,
    beds: "Studio – 2 bed",
    delivery: "Q1 2028",
    short: "Mixed-use downtown living at the centre of Virenza.",
    description:
      "A mixed-use development in central Virenza combining residences, offices and retail — built for owners who want capital-city exposure with strong rental fundamentals.",
    highlights: ["Mixed-use", "Central Virenza", "Office + retail", "Flexible plans"],
  },
  {
    slug: "solara-coral",
    name: "Solara Coral",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Resort residences",
    status: "Selling",
    soldPct: 61,
    priceFrom: 108000,
    roi: 11,
    beds: "Studio – 2 bed",
    delivery: "Q4 2026",
    short: "Coastal resort residences with a managed rental programme.",
    description:
      "Solara Coral is a coastal resort development designed for hands-off ownership, with a full amenity deck and a professional rental operation handling guests year-round.",
    highlights: ["Coastal", "Amenity deck", "Hands-off ownership", "Year-round rental"],
  },
  {
    slug: "solara-collection",
    name: "Solara Collection",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Premium residences",
    status: "Selling",
    soldPct: 52,
    priceFrom: 138000,
    roi: 11,
    beds: "1 – 4 bed",
    delivery: "Q3 2027",
    short: "A curated collection of larger premium residences.",
    description:
      "Solara Collection focuses on larger-format, higher-specification homes for owners who want a primary or secondary residence rather than a pure investment unit.",
    highlights: ["Larger formats", "Higher specification", "Premium finishes", "Lifestyle-led"],
  },
  {
    slug: "solara-address",
    name: "Solara Address",
    brand: "Solara",
    city: "Virenza",
    country: "Velarra",
    category: "Urban residences",
    status: "Under construction",
    soldPct: 18,
    priceFrom: 94000,
    roi: 10,
    beds: "Studio – 2 bed",
    delivery: "Q2 2028",
    short: "A statement address in a fast-growing Virenza district.",
    description:
      "Solara Address anchors a fast-developing district of Virenza, designed for early-stage investors seeking capital appreciation alongside rental yield.",
    highlights: ["Early-stage pricing", "Growth district", "Capital appreciation", "Smart-home ready"],
  },
  {
    slug: "villa-park",
    name: "Villa Park",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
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
    slug: "solara-apartments",
    name: "Solara Apartments",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Apartments",
    status: "Completed",
    soldPct: 96,
    priceFrom: 86000,
    roi: 10,
    beds: "Studio – 2 bed",
    delivery: "Delivered",
    short: "A completed, income-producing apartment building — proof of delivery.",
    description:
      "A delivered and operating asset, Solara Apartments demonstrates the company's track record: handed over on schedule and already generating rental income for owners.",
    highlights: ["Delivered", "Income-producing", "Proven track record", "Move-in ready"],
  },
  {
    slug: "solara-white",
    name: "Solara White",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Premium residences",
    status: "Under construction",
    soldPct: 37,
    priceFrom: 124000,
    roi: 11,
    beds: "Studio – 3 bed",
    delivery: "Q1 2027",
    short: "Light-filled, minimalist residences near the coast.",
    description:
      "Solara White is a study in light and restraint — minimalist architecture, generous glazing and a calm material palette, all wrapped in Solara's managed-rental model.",
    highlights: ["Minimalist design", "Generous glazing", "Calm palette", "Managed rentals"],
  },
  {
    slug: "solara-green",
    name: "Solara Green",
    brand: "Solara",
    city: "Maravel",
    country: "Velarra",
    category: "Resort residences",
    status: "Under construction",
    soldPct: 26,
    priceFrom: 99000,
    roi: 11,
    beds: "Studio – 2 bed",
    delivery: "Q3 2027",
    short: "Sustainability-minded residences with greenery at their core.",
    description:
      "Solara Green foregrounds sustainability — energy-efficient systems, planted terraces and shared gardens — for owners who want a lower-footprint asset without sacrificing yield.",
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
// are swapped for Solara's own project renders (same filenames keep the wiring).

const projectImages: Record<string, string> = {
  belmara: "/images/tower-1.jpg",
  "calvana-residence": "/images/tower-2.jpg",
  "solara-gardens": "/images/resort-1.jpg",
  "solara-amani": "/images/exterior-3.jpg",
  "solara-downtown": "/images/city-1.jpg",
  "solara-magnolia": "/images/pool-1.jpg",
  "solara-oriental": "/images/exterior-4.jpg",
  "virenza-downtown-by-solara": "/images/exterior-1.jpg",
  "solara-coral": "/images/coast-1.jpg",
  "solara-collection": "/images/exterior-2.jpg",
  "solara-address": "/images/coast-2.jpg",
  "villa-park": "/images/villa-1.jpg",
  "solara-apartments": "/images/city-2.jpg",
  "solara-white": "/images/villa-2.jpg",
  "solara-green": "/images/pool-2.jpg",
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
