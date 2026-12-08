import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Angel Speaks offers spiritual guidance and wellness sessions for personal reflection. Not medical, legal or financial advice.",
  alternates: { canonical: "/disclaimer" },
};

export default async function Page() {
  const { disclaimer: disclaimerText } = await getContent();
  return (
    <LegalPage title="Disclaimer">
      <p className="text-lg text-ink">{disclaimerText}</p>
      <h2>Nature of our services</h2>
      <p>
        Angelic guidance, numerology, Lal Kitab astrology, Vastu, chakra balancing and frequency sessions are offered as
        spiritual and wellness practices for reflection, relaxation and personal guidance. They are not medical treatment
        and are not intended to diagnose, treat or prevent any disease or condition.
      </p>
      <h2>No promised outcomes</h2>
      <p>
        We do not promise or guarantee any particular result, including in relationships, marriage, business, finances or
        tenders. Every person&apos;s experience is different, and decisions you make remain your own.
      </p>
      <h2>Products</h2>
      <p>
        Our angel card decks, t-shirts and perfumes are inspirational products. Descriptions reflect the intention behind
        each design and are not claims of any specific effect.
      </p>
      <h2>Your wellbeing</h2>
      <p>
        If you have any health, mental health, legal or financial concern, please consult a qualified professional. Do not
        stop or delay professional care because of anything on this website or in a session.
      </p>
    </LegalPage>
  );
}
