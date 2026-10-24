# Angel Speaks

> Divine Healing & Astrological Guidance by Chintoo Mohanty.

A high-performance, aesthetically rich landing page and spiritual platform built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **GSAP**, **Framer Motion**, and **OGL (WebGL Shaders)**.

---

## 📁 Architecture & Folder Structure

```
src/
├── app/                  # Next.js App Router (Layouts, Pages, Global Styles)
│   ├── globals.css       # Tailwind v4 configuration, theme variables & utilities
│   ├── layout.tsx        # Root HTML layout with Google Fonts & noise overlay
│   └── page.tsx          # Main landing page assembling sections cleanly
├── components/           # Modular component hierarchy
│   ├── layout/           # Global chrome components (Header, Footer)
│   ├── sections/         # Landing page sections (Hero, About, Services, Products, Testimonials)
│   ├── ui/               # Reusable UI primitives, animated effects & shaders
│   └── index.ts          # Barrel export for seamless imports
├── data/                 # Content layer (separated from presentation)
│   ├── navigation.ts     # Navigation links
│   ├── products.ts       # Sacred products catalog & links
│   ├── services.ts       # Offerings list, pricing, & WhatsApp details
│   ├── testimonials.ts   # Client devotion & testimonial data
│   └── index.ts          # Barrel export for data
└── types/                # Central TypeScript definitions
    └── index.ts          # Interfaces for services, products, reviews & components
```

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (Turbopack, App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with custom Balatro palette
- **3D / Shaders**: [OGL](https://github.com/oframe/ogl) WebGL shader canvas
- **Animations**: [GSAP](https://greensock.com/gsap/) (ScrollTrigger, Parallax) & [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

Run the development server:

```bash
npm run dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

---

## 📦 Production Build

```bash
npm run build
npm run start
```
