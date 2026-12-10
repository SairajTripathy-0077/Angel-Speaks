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
import { siteOf, type Faq as FaqItem, type Product, type Service, type SiteView } from "@/content/model";

// One linked graph: the site, the business, its founder, services and products.
const ldFor = (site: SiteView, services: Service[], products: Product[], faqs: FaqItem[]) => {
  const biz = `${site.url}/#business`;
  const founder = site.founder.name && { "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder.name, jobTitle: "Angel card creator and spiritual guide", worksFor: { "@id": biz }, ...(site.founder.bio && { description: site.founder.bio }) };
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.name, alternateName: ["AngelSpeaks", "Angel Speaks Bhubaneswar"], inLanguage: "en-IN", publisher: { "@id": biz } },
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": biz,
        name: site.name,
        alternateName: "AngelSpeaks",
        slogan: site.tagline,
        description: `${site.name}, ${site.tagline}. Angel card readings, angelic name, Lal Kitab astrology, numerology, Vastu and energy balancing in Bhubaneswar and online.`,
        url: site.url,
        image: `${site.url}/opengraph-image`,
        logo: `${site.url}/icon.svg`,
        ...(filled(site.phone) && { telephone: site.phone }),
        ...(filled(site.email) && { email: site.email }),
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        address: {
          "@type": "PostalAddress",
          ...(filled(site.address.street) && { streetAddress: site.address.street }),
          addressLocality: site.address.locality,
          addressRegion: site.address.region,
          ...(filled(site.address.postalCode) && { postalCode: site.address.postalCode }),
          addressCountry: site.address.country,
        },
        geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
        hasMap: `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`,
        openingHours: site.openingHoursSchema,
        areaServed: [
          { "@type": "City", name: "Bhubaneswar" },
          { "@type": "City", name: "Cuttack" },
          { "@type": "State", name: "Odisha" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: ["Angel cards", "Oracle cards", "Angelic name", "Lal Kitab astrology", "Pythagorean numerology", "Vastu Shastra", "Kua number", "Chakra balancing", "Kundalini", "Energy balancing"],
        sameAs: [...Object.values(site.social), site.googleBusinessProfile].filter(filled),
        ...(founder && { founder }),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Consultations",
          itemListElement: services.map((x) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: x.name, description: x.summary, serviceType: x.name, provider: { "@id": biz }, areaServed: "IN" },
            ...(x.price && { price: x.price, priceCurrency: "INR" }),
          })),
        },
        // Google's product check needs offers and an image on the Product itself.
        makesOffer: products.map((x) => {
          const offer = { "@type": "Offer", price: x.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${site.url}/#collection` };
          return {
            ...offer,
            itemOffered: {
              "@type": "Product",
              name: x.name,
              description: x.note,
              brand: { "@type": "Brand", name: site.name },
              image: x.photo || `${site.url}/opengraph-image`,
              offers: offer,
            },
          };
        }),
      },
      ...(faqs.length ? [{ "@type": "FAQPage", "@id": `${site.url}/#faq`, mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : []),
    ],
  };
};

export default async function Home() {
  const c = await getContent(); // cached; a save in /admin refreshes it
  const site = siteOf(c);
  const services = c.services.filter((x) => !x.hidden);
  const products = c.products.filter((x) => !x.hidden);
  const gallery = c.gallery.filter((x) => !x.hidden);
  const jsonLd = ldFor(site, services, products, c.faqs);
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
