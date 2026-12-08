import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

import { getContent } from "@/lib/content";
import { siteOf } from "@/content/model";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Angel Speaks handles the information you share when you book or contact us.",
  alternates: { canonical: "/privacy" },
};

export default async function Page() {
  const site = siteOf(await getContent());
  return (
    <LegalPage title="Privacy Policy">
      <p>Your privacy matters to us. This page explains what we collect and how we use it.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you send through the booking form or WhatsApp: name, phone, email, preferred service, date and your message.</li>
        <li>If analytics is enabled, anonymous usage data such as pages visited and device type.</li>
      </ul>
      <h2>How we use your information</h2>
      <p>Only to respond to your enquiry, arrange your consultation and keep in touch about it. We never sell your data.</p>
      <h2>Third-party services</h2>
      <ul>
        <li>Booking form submissions are delivered by email through Web3Forms.</li>
        <li>WhatsApp messages are handled by WhatsApp (Meta).</li>
        <li>The map is provided by Google Maps.</li>
      </ul>
      <h2>Your choices</h2>
      <p>
        You can ask us to see, correct or delete your details at any time by emailing{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
