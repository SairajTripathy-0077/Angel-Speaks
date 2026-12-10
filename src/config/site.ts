// ─────────────────────────────────────────────────────────────
// Starting values and fixed settings. Once /admin saves, the editable fields
// (name, fee, founder, contact, address, hours, social) come from the database.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Angel Speaks",
  tagline: "India's 1st Angel Card Creator",
  // Canonical domain: set NEXT_PUBLIC_SITE_URL once a custom domain is live; Vercel's production URL otherwise.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://angelspeaks.in"),
  founder: {
    name: "Chintoo Mohanty", // TODO: confirm public name with client
    photo: "", // TODO: e.g. "/images/founder.webp" (put file in /public/images)
    yearsOfExperience: "XX", // TODO: number of years
  },
  phone: "+91-XXXXXXXXXX", // TODO: display phone, e.g. "+91-98xxxxxxxx"
  phoneHref: "tel:+910000000000", // TODO: tel: link with real number
  whatsapp: "910000000000", // TODO: WhatsApp number, country code + number, digits only
  email: "hello@angelspeaks.in", // TODO: confirm email
  address: {
    street: "TODO: street / landmark", // TODO
    locality: "Bhubaneswar",
    region: "Odisha",
    postalCode: "TODO", // TODO: PIN code
    country: "IN",
  },
  geo: { lat: 20.2367292, lng: 85.8384536 },
  openingHours: "Mon–Sat, 10:00 am – 7:00 pm (by appointment)", // TODO: confirm
  openingHoursSchema: ["Mo-Sa 10:00-19:00"], // TODO: keep in sync with the line above
  consultationFee: 2400,
  social: {
    instagram: "https://instagram.com/TODO", // TODO
    facebook: "https://facebook.com/TODO", // TODO
    youtube: "https://youtube.com/@TODO", // TODO
  },
  googleBusinessProfile: "https://g.page/TODO", // TODO: Google Business Profile link
  // Form key comes from the environment, never hard-code it here.
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "",
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID ?? "",
} as const;

export const mapEmbedUrl = `https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=16&output=embed`;
export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${site.geo.lat},${site.geo.lng}`;
export const openInMapsUrl = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;

export const waLink = (whatsapp: string, text = "Hi, I'd like to book a consultation at Angel Speaks") =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;

export const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// False while a value is still a TODO placeholder, so the page never shows one.
export const filled = (v: string) => !/TODO|XXXX|0000000000/.test(v);
