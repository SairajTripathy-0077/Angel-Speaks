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

const title = "Angel Speaks | Angelic Guidance, Numerology & Vastu in Bhubaneswar";
const description =
  "India's 1st Angel Card Creator. Personal consultations in Bhubaneswar and online: angelic name, Lal Kitab astrology, Pythagorean numerology and Vastu guidance. ₹2,400 per consultation.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s | Angel Speaks" },
  description,
  verification: { google: "zet_jY-OxhpFwYubt_1j9bp7NI-tTbxEk4WNIxR-rJ0" },
  keywords: ["angel cards Bhubaneswar", "numerology in Bhubaneswar", "Vastu consultant Odisha", "angelic name", "Lal Kitab astrology"],
  alternates: { canonical: "/" },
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
