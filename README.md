# Angel Speaks

Website for **Angel Speaks**, India's 1st Angel Card Creator, a spiritual guidance and wellness practice in Bhubaneswar, Odisha.

A dark, luxury-style catalogue site: services with fees, the product collection, about, FAQ, map and booking.

Built with **Next.js 16 (App Router, Cache Components)**, **React 19**, **Tailwind CSS v4**, **Radix UI** and **lucide** icons. Fonts: Cinzel Decorative (wordmark), Bodoni Moda (headings) and Jost (body), self-hosted via `next/font`. Content is stored in **Neon Postgres** and edited at **`/admin`**; photos go to **Cloudinary**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Admin (`/admin`)

Log in with `ADMIN_PASSWORD`. Everything on the site is editable there: services, products, gallery, founder, fee, contact details, address, hours, social links, page text, questions and the disclaimer. Photos upload straight to Cloudinary. A save shows on the live site at once (the pages are cached and the save refreshes them).

- The whole site lives in one row of the `site_content` table (`db/schema.sql`). Create the table once per database with `npm run db:setup`.
- Until the first save, the site shows the starting content from `src/content/en.ts` and `src/config/site.ts`.
- The admin warns before saving words the compliance rules forbid (cure, heal, treatment, guaranteed, 100%).
- Sessions last 8 hours in an httpOnly cookie. To log everyone out, change `SESSION_SECRET`.

## Edit content in code

| What | Where |
|------|-------|
| Business data: name, founder, phone, WhatsApp, email, address, hours, social links, fee | `src/config/site.ts` |
| Starting copy (used until the first save in /admin) | `src/content/en.ts`, `src/content/model.ts` |
| Legal pages | `src/app/terms`, `src/app/privacy`, `src/app/disclaimer` |
| Colours (noir, wine, gold, ivory) and fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |

**Founder photo:** add an image (WebP preferred) at `public/images/founder.webp` and set `founder.photo: "/images/founder.webp"` in `site.ts`. It is optimised and lazy-loaded automatically.

**Gallery:** add photos in /admin → Gallery. The section and its menu link appear once there is at least one photo.

**Odia translation:** copy `src/content/en.ts` to `src/content/or.ts` and translate it. Components import from `@/content/en`, so a language toggle only has to switch that import.

## Environment variables

Create `.env.local` locally, or set these in your Vercel or Netlify dashboard:

```bash
DATABASE_URL=postgresql://...               # Neon, pooled connection (neon init writes it)
ADMIN_PASSWORD=...                          # the /admin password
SESSION_SECRET=...                          # 32+ random characters; signs the login cookie
CLOUDINARY_CLOUD_NAME=...                   # Cloudinary → Dashboard
CLOUDINARY_API_KEY=...                      # Cloudinary → Settings → API Keys
CLOUDINARY_API_SECRET=...
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key   # booking form → email
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX             # optional, analytics stays off when empty
```

Generate a session secret with `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`.

**Local DNS note:** some Indian ISP routers (Jio) refuse to resolve `*.neon.tech`, so the dev server fails with `fetch failed`. Set Windows DNS to `1.1.1.1` / `8.8.8.8` and run `ipconfig /flushdns`. Vercel is not affected.

- **Form key:** get a free access key at https://web3forms.com by entering the email that should receive bookings. Until a key is set, the form validates and then opens WhatsApp with the details, so no request is lost.
- The key is public by design (Web3Forms keys are meant for the browser).
- Rebuild after changing env vars.

## Deploy

**Vercel (recommended):** push to GitHub, import the repo at vercel.com/new, add the env vars and deploy. No settings needed.

**Netlify:** import the repo. Netlify detects Next.js automatically (build `npm run build`). Add the env vars.

### Connect the domain
1. In Vercel go to Project → Settings → Domains (on Netlify: Domain management) and add `angelspeaks.in` (or the real domain).
2. At your domain registrar, add the DNS records it shows you (usually an `A` record for the root and a `CNAME` for `www`).
3. Update `url` in `src/config/site.ts` to the final domain, which is used for the canonical URL, sitemap and Open Graph, then redeploy.
4. Submit `https://<domain>/sitemap.xml` in Google Search Console and link the site from the Google Business Profile.

## Fill these in before launch

All are marked `TODO` in `src/config/site.ts` unless noted:

- [ ] `url`: final domain
- [ ] `founder.name`: confirm public name (currently "Chintoo Mohanty", from the earlier site)
- [ ] `founder.photo`: founder photo
- [ ] `founder.yearsOfExperience`: currently `XX`
- [ ] `phone` and `phoneHref`: currently `+91-XXXXXXXXXX`
- [ ] `whatsapp`: currently `910000000000`, which breaks every WhatsApp button until replaced
- [ ] `email`: confirm `hello@angelspeaks.in`
- [ ] `address.street`, `address.postalCode`: address to show publicly
- [ ] `openingHours` and `openingHoursSchema`
- [ ] `social.instagram`, `social.facebook`, `social.youtube`
- [ ] `googleBusinessProfile`
- [ ] `NEXT_PUBLIC_WEB3FORMS_KEY` env var
- [ ] Change `ADMIN_PASSWORD` from the setup value to a strong one
- [ ] Refund and rescheduling terms in `src/app/terms/page.tsx` (24-hour rule, 7–10 day refund window): confirm with client
- [ ] Prices for services shown as "Book to know more" (only Angelic Name ₹6,000 was given)

## Compliance notes

The site must not make medical or guaranteed-outcome claims (Drugs and Magic Remedies Act). When editing copy, avoid "cure", "treatment", "heal" (for medical issues), "guaranteed" and "100%", and keep the footer disclaimer and wellness-card notes in place.
