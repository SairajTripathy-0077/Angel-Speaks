import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import HowItWorks from "@/components/HowItWorks";
import Stats from "@/components/Stats";
import Marquee from "@/components/Marquee";
import CtaBand from "@/components/CtaBand";
import About from "@/components/About";
import Products from "@/components/Products";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import Actions from "@/components/Actions";
import { site } from "@/config/site";
import { faqs, services } from "@/content/en";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    slogan: site.tagline,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    openingHours: site.openingHoursSchema,
    sameAs: [...Object.values(site.social), site.googleBusinessProfile],
    founder: { "@type": "Person", name: site.founder.name },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name },
        ...(s.price && { price: s.price, priceCurrency: "INR" }),
      })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header />
      <main id="main">
        <Hero />
        <Stats />
        <Services />
        <Marquee />
        <HowItWorks />
        <About />
        <Products />
        <Testimonials />
        <Faq />
        <CtaBand />
        <Visit />
        <BookingForm />
      </main>
      <Footer />
      <Actions />
    </>
  );
}
