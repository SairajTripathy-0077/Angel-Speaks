import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Bodoni_Moda, Cinzel_Decorative, Jost } from "next/font/google";
import { site } from "@/config/site";
import RevealObserver from "@/components/RevealObserver";
import { MotionRoot } from "@/components/motion";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });
const royal = Cinzel_Decorative({ variable: "--font-cinzel", subsets: ["latin"], weight: ["400", "700", "900"], display: "swap" });
const bodoni = Bodoni_Moda({ variable: "--font-bodoni", subsets: ["latin"], style: ["normal", "italic"], display: "swap" });

const title = "Angel Speaks | Angel Card Reading, Numerology & Vastu in Bhubaneswar";
const description =
  "Angel Speaks, India's 1st Angel Card Creator. Angel card readings, angelic name, Lal Kitab astrology, numerology, Vastu and chakra balancing in Bhubaneswar, Odisha and online.";

// Search engines mostly ignore meta keywords; they help a little on Bing and keep the target phrases in one place.
const keywords = [
  "Angel Speaks", "Angel Speaks Bhubaneswar", "Angel Speaks Odisha", "angelspeaks",
  "India's first angel card creator", "angel card creator India", "angel cards India", "angel oracle cards",
  "angel card reading Bhubaneswar", "angel card reader Odisha", "online angel card reading", "angel guidance",
  "Catch That Sign angel cards", "Animal Whispers card deck", "angelic name", "angel name numerology",
  "Lal Kitab astrology Bhubaneswar", "Lal Kitab remedies", "astrologer in Bhubaneswar",
  "Pythagorean numerology", "numerologist in Bhubaneswar", "name numerology", "birth date numerology",
  "Vastu consultant Bhubaneswar", "Vastu for home", "Vastu for office", "Kua number", "Vastu Odisha",
  "business growth rituals", "marriage and relationship guidance", "kundalini jagruti", "chakra balancing Bhubaneswar",
  "energy balancing", "quantum frequency wellness", "spiritual guidance Bhubaneswar", "spiritual consultant Odisha",
  "angel tees", "intention perfume", "Bhubaneswar", "Cuttack", "Odisha",
];

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Angel Speaks" },
  description,
  verification: { google: "zet_jY-OxhpFwYubt_1j9bp7NI-tTbxEk4WNIxR-rJ0" },
  keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Spiritual guidance",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  other: { "geo.region": "IN-OR", "geo.placename": "Bhubaneswar", "geo.position": `${site.geo.lat};${site.geo.lng}`, ICBM: `${site.geo.lat}, ${site.geo.lng}` },
  openGraph: { type: "website", url: "/", siteName: site.name, title, description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#120a0d" /* = --color-paper; metadata needs a literal */, colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jost.variable} ${bodoni.variable} ${royal.variable}`} suppressHydrationWarning>
      <head>
        {/* hidden-until-revealed styles only apply when scripting runs */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
          Skip to content
        </a>
        <MotionRoot>{children}</MotionRoot>
        <RevealObserver />
        {site.ga4Id && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.ga4Id}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.ga4Id}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
