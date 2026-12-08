# Angel Speaks

Website for **Angel Speaks**, India's 1st Angel Card Creator, a spiritual guidance and wellness practice in Bhubaneswar, Odisha.

A dark, luxury-style catalogue site: services with fees, the product collection, about, FAQ, map and booking.

Built with **Next.js 16 (App Router, fully static)**, **React 19**, **Tailwind CSS v4**, **Radix UI** (accessible dialog and accordion) and **lucide** icons. Fonts: Bodoni Moda (headings) and Jost (body), self-hosted via `next/font`. No backend is needed.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

## Edit content

| What | Where |
|------|-------|
| Business data: name, founder, phone, WhatsApp, email, address, hours, social links, fee | `src/config/site.ts` |
| All copy: hero, services, steps, about, products, testimonials, FAQ, disclaimer | `src/content/en.ts` |
| Legal pages | `src/app/terms`, `src/app/privacy`, `src/app/disclaimer` |
| Colours (noir, wine, gold, ivory) and fonts | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |

**Founder photo:** add an image (WebP preferred) at `public/images/founder.webp` and set `founder.photo: "/images/founder.webp"` in `site.ts`. It is optimised and lazy-loaded automatically.

**Testimonials:** follow the instructions in the comment above `testimonials` in `src/content/en.ts`. Only publish real ones with the client's permission, and never health outcomes.

**Odia translation:** copy `src/content/en.ts` to `src/content/or.ts` and translate it. Components import from `@/content/en`, so a language toggle only has to switch that import.

## Environment variables

Create `.env.local` locally, or set these in your Vercel or Netlify dashboard:

```bash
NEXT_PUBLIC_WEB3FORMS_KEY=your-access-key   # booking form → email
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX             # optional, analytics stays off when empty
```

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
- [ ] Testimonials in `src/content/en.ts`: currently marked **Sample**
- [ ] Refund and rescheduling terms in `src/app/terms/page.tsx` (24-hour rule, 7–10 day refund window): confirm with client
- [ ] Prices for services shown as "Book to know more" (only Angelic Name ₹6,000 was given)

## Compliance notes

The site must not make medical or guaranteed-outcome claims (Drugs and Magic Remedies Act). When editing copy, avoid "cure", "treatment", "heal" (for medical issues), "guaranteed" and "100%", and keep the footer disclaimer and wellness-card notes in place.
