// The editable site content: its shape, its starting values (today's copy) and
// the clean-up every save goes through. Pure code, safe to import on the client.
import { services as baseServices, products as baseProducts, faqs as baseFaqs, hero as baseHero, disclaimerText } from "./en";
import { site as baseSite } from "@/config/site";

export const CATEGORIES = [
  { value: "personal", label: "Personal" },
  { value: "home", label: "Home & business" },
  { value: "wellness", label: "Wellness" },
] as const;
export type Category = (typeof CATEGORIES)[number]["value"];

export const KINDS = [
  { value: "deck", label: "Card deck" },
  { value: "tee", label: "Tee" },
  { value: "perfume", label: "Perfume" },
] as const;
export type Kind = (typeof KINDS)[number]["value"];

export interface Service {
  id: string;
  name: string;
  category: Category;
  price: number | null; // null shows "Fee shared when you book"
  tagline: string;
  summary: string;
  details: string;
  wellness: boolean; // shows the "not a substitute for medical advice" note
  hidden: boolean;
}

export interface Product {
  id: string;
  name: string;
  kind: Kind;
  price: number;
  note: string;
  photo: string; // Cloudinary URL, or "" for the gold line drawing
  hidden: boolean;
}

export interface GalleryItem {
  id: string;
  photo: string; // Cloudinary URL
  caption: string;
  hidden: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Business {
  name: string;
  fee: number;
  founderName: string;
  founderPhoto: string;
  founderYears: string;
  founderBio: string;
  phone: string;
  whatsapp: string; // country code + number, digits only
  email: string;
  street: string;
  locality: string;
  region: string;
  postalCode: string;
  openingHours: string;
  instagram: string;
  facebook: string;
  youtube: string;
  googleBusinessProfile: string;
}

export interface SiteContent {
  business: Business;
  hero: { subline: string; title: string };
  text: { consultation: string; collection: string; gallery: string; visit: string };
  services: Service[];
  products: Product[];
  gallery: GalleryItem[];
  faqs: Faq[];
  disclaimer: string;
}

const category: Record<string, Category> = {
  "vastu-kua": "home",
  "business-rituals": "home",
  "kundalini-chakra": "wellness",
  "quantum-frequency": "wellness",
};
const kind: Record<string, Kind> = { "Angel Card Decks": "deck", "Angel Tees": "tee", Perfumes: "perfume" };

export const slug = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item";

export const defaultContent: SiteContent = {
  business: {
    name: baseSite.name,
    fee: baseSite.consultationFee,
    founderName: baseSite.founder.name,
    founderPhoto: baseSite.founder.photo,
    founderYears: baseSite.founder.yearsOfExperience,
    founderBio: "Founder of Angel Speaks, and creator of India's first angel card decks, Catch That Sign and Animal Whispers.",
    phone: baseSite.phone,
    whatsapp: baseSite.whatsapp,
    email: baseSite.email,
    street: baseSite.address.street,
    locality: baseSite.address.locality,
    region: baseSite.address.region,
    postalCode: baseSite.address.postalCode,
    openingHours: baseSite.openingHours,
    instagram: baseSite.social.instagram,
    facebook: baseSite.social.facebook,
    youtube: baseSite.social.youtube,
    googleBusinessProfile: baseSite.googleBusinessProfile,
  },
  hero: { ...baseHero },
  text: {
    consultation: "Remedies included. In person or online.",
    collection: "Original decks, tees and perfumes. Order on WhatsApp.",
    gallery: "Moments from sessions, workshops and the studio.",
    visit: "By appointment only. Please book before you come.",
  },
  services: baseServices.map((s) => ({
    id: s.id,
    name: s.name,
    category: category[s.id] ?? "personal",
    price: s.price ?? null,
    tagline: s.tagline ?? "",
    summary: s.summary,
    details: s.details,
    wellness: !!s.wellness,
    hidden: false,
  })),
  products: baseProducts.groups.flatMap((g) =>
    g.items.map((it) => ({ id: slug(it.name), name: it.name, kind: kind[g.title] ?? "deck", price: g.price, note: it.note, photo: "", hidden: false })),
  ),
  gallery: [], // empty until photos are added in /admin; the section stays hidden till then
  faqs: baseFaqs.map((f) => ({ ...f })),
  disclaimer: disclaimerText,
};

// Words the compliance rules forbid (no medical or guaranteed-outcome claims).
const BANNED = /\b(cure[sd]?|curing|heal(s|ed|ing)?|treat(s|ed|ing|ment)?|guarantee[sd]?)\b|\b100\s?%/gi;
export function complianceHits(c: SiteContent): string[] {
  const found = new Set<string>();
  JSON.stringify(c).replace(BANNED, (m) => (found.add(m.toLowerCase()), m));
  return [...found];
}

// ── Server-side clean-up: never trust what the browser sends ──
const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const bool = (v: unknown) => v === true;
const money = (v: unknown) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) && n >= 0 && n <= 10_000_000 ? n : 0;
};
const oneOf = <T extends string>(v: unknown, allowed: readonly { value: T }[], fallback: T): T =>
  allowed.some((a) => a.value === v) ? (v as T) : fallback;
const list = (v: unknown, max: number): unknown[] => (Array.isArray(v) ? v.slice(0, max) : []);
const obj = (v: unknown): Record<string, unknown> => (v && typeof v === "object" ? (v as Record<string, unknown>) : {});
// Only https links; photos only from our own Cloudinary account.
const url = (v: unknown) => {
  const s = str(v, 500);
  return s === "" || /^https:\/\/[^\s"'<>]+$/.test(s) ? s : "";
};
export const photo = (v: unknown, cloud: string) => {
  const s = url(v);
  return s === "" || s.startsWith(`https://res.cloudinary.com/${cloud}/`) ? s : "";
};
const unique = (id: string, used: Set<string>) => {
  let out = id, n = 2;
  while (used.has(out)) out = `${id}-${n++}`;
  used.add(out);
  return out;
};

export function sanitize(input: unknown, cloud: string): SiteContent {
  const c = obj(input);
  const b = obj(c.business);
  const d = defaultContent.business;
  const ids = new Set<string>(), pids = new Set<string>();
  return {
    business: {
      name: str(b.name, 80) || d.name,
      fee: money(b.fee),
      founderName: str(b.founderName, 80),
      founderPhoto: photo(b.founderPhoto, cloud),
      founderYears: str(b.founderYears, 10),
      founderBio: str(b.founderBio, 400),
      phone: str(b.phone, 30),
      whatsapp: str(b.whatsapp, 20).replace(/\D/g, ""),
      email: str(b.email, 120),
      street: str(b.street, 160),
      locality: str(b.locality, 80),
      region: str(b.region, 80),
      postalCode: str(b.postalCode, 12),
      openingHours: str(b.openingHours, 160),
      instagram: url(b.instagram),
      facebook: url(b.facebook),
      youtube: url(b.youtube),
      googleBusinessProfile: url(b.googleBusinessProfile),
    },
    hero: { subline: str(obj(c.hero).subline, 120), title: str(obj(c.hero).title, 160) },
    text: {
      consultation: str(obj(c.text).consultation, 200),
      collection: str(obj(c.text).collection, 200),
      gallery: str(obj(c.text).gallery, 200),
      visit: str(obj(c.text).visit, 200),
    },
    services: list(c.services, 60).map((raw) => {
      const s = obj(raw);
      const name = str(s.name, 120) || "Untitled service";
      return {
        id: unique(slug(str(s.id, 80) || name), ids),
        name,
        category: oneOf(s.category, CATEGORIES, "personal"),
        price: s.price === null || s.price === "" || s.price === undefined ? null : money(s.price),
        tagline: str(s.tagline, 200),
        summary: str(s.summary, 600),
        details: str(s.details, 2000),
        wellness: bool(s.wellness),
        hidden: bool(s.hidden),
      };
    }),
    products: list(c.products, 120).map((raw) => {
      const p = obj(raw);
      const name = str(p.name, 120) || "Untitled product";
      return {
        id: unique(slug(str(p.id, 80) || name), pids),
        name,
        kind: oneOf(p.kind, KINDS, "deck"),
        price: money(p.price),
        note: str(p.note, 400),
        photo: photo(p.photo, cloud),
        hidden: bool(p.hidden),
      };
    }),
    gallery: list(c.gallery, 80)
      .map((raw, i) => {
        const g = obj(raw);
        return { id: str(g.id, 40) || `photo-${i + 1}`, photo: photo(g.photo, cloud), caption: str(g.caption, 200), hidden: bool(g.hidden) };
      })
      .filter((g) => g.photo),
    faqs: list(c.faqs, 60)
      .map((raw) => ({ q: str(obj(raw).q, 300), a: str(obj(raw).a, 2000) }))
      .filter((f) => f.q && f.a),
    disclaimer: str(c.disclaimer, 3000) || defaultContent.disclaimer,
  };
}

// Stored content may predate a new field: fill anything missing from the defaults.
export function withDefaults(stored: unknown): SiteContent {
  const c = obj(stored);
  return {
    ...defaultContent,
    ...c,
    business: { ...defaultContent.business, ...obj(c.business) },
    hero: { ...defaultContent.hero, ...obj(c.hero) },
    text: { ...defaultContent.text, ...obj(c.text) },
  } as SiteContent;
}

// The page-facing view: the same shape the components used from config/site.ts,
// with the editable parts taken from the stored content.
export function siteOf(c: SiteContent) {
  const b = c.business;
  return {
    ...baseSite,
    name: b.name,
    consultationFee: b.fee,
    founder: { name: b.founderName, photo: b.founderPhoto, yearsOfExperience: b.founderYears, bio: b.founderBio },
    phone: b.phone,
    phoneHref: `tel:${b.phone.replace(/[^\d+]/g, "")}`,
    whatsapp: b.whatsapp,
    email: b.email,
    address: { ...baseSite.address, street: b.street, locality: b.locality, region: b.region, postalCode: b.postalCode },
    openingHours: b.openingHours,
    social: { instagram: b.instagram, facebook: b.facebook, youtube: b.youtube },
    googleBusinessProfile: b.googleBusinessProfile,
  };
}
export type SiteView = ReturnType<typeof siteOf>;
