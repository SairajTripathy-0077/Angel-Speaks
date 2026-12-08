import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Products from "@/components/Products";
import Gallery from "@/components/Gallery";
import Faq from "@/components/Faq";
import Visit from "@/components/Visit";
import BookingForm from "@/components/BookingForm";
import Footer from "@/components/Footer";
import Actions from "@/components/Actions";
import Thread from "@/components/Thread";
import { filled } from "@/config/site";
import { getContent } from "@/lib/content";
import { siteOf, type Faq as FaqItem, type Service, type SiteView } from "@/content/model";

const ldFor = (site: SiteView, services: Service[], faqs: FaqItem[]) => [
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
    sameAs: [...Object.values(site.social), site.googleBusinessProfile].filter(filled),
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

export default async function Home() {
  const c = await getContent(); // cached; a save in /admin refreshes it
  const site = siteOf(c);
  const services = c.services.filter((x) => !x.hidden);
  const products = c.products.filter((x) => !x.hidden);
  const gallery = c.gallery.filter((x) => !x.hidden);
  const jsonLd = ldFor(site, services, c.faqs);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Header hasGallery={gallery.length > 0} />
      <main id="main">
        <Hero site={site} hero={c.hero} />
        <Services site={site} services={services} line={c.text.consultation} />
        <About site={site} />
        <Gallery items={gallery} intro={c.text.gallery} />
        <Products site={site} items={products} intro={c.text.collection} />
        <Faq faqs={c.faqs} />
        <Visit site={site} intro={c.text.visit} />
        <BookingForm site={site} services={services} />
      </main>
      <Footer site={site} disclaimer={c.disclaimer} />
      <Actions site={site} />
      <Thread />
    </>
  );
}
