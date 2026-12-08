import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { formatINR } from "@/config/site";
import { getContent } from "@/lib/content";
import { siteOf } from "@/content/model";

export const metadata: Metadata = {
  title: "Terms & Booking Policy",
  description: "Booking, rescheduling and refund policy for Angel Speaks consultations.",
  alternates: { canonical: "/terms" },
};

// TODO: confirm every policy detail below with the client before launch.
export default async function Page() {
  const site = siteOf(await getContent());
  return (
    <LegalPage title="Terms & Booking Policy">
      <p>By booking a consultation or using this website you agree to these terms.</p>
      <h2>Consultations and fees</h2>
      <ul>
        <li>A personal consultation costs {formatINR(site.consultationFee)} and includes a range of remedial measures.</li>
        <li>Some services, such as an Angelic Name, are priced separately as shown on the website.</li>
        <li>Browsing the website is free. The consultation fee is the only payment for a consultation.</li>
        <li>Consultations are by appointment only, in person in Bhubaneswar or online.</li>
      </ul>
      <h2>Booking</h2>
      <p>
        A booking is confirmed once we have agreed a date and time with you by phone, WhatsApp or email and, where
        requested, the fee has been paid.
      </p>
      <h2>Rescheduling</h2>
      <ul>
        <li>You may reschedule free of charge with at least 24 hours&apos; notice.</li>
        <li>Requests with less than 24 hours&apos; notice may be accommodated where possible.</li>
        <li>If we need to reschedule, we will offer you the next convenient slot.</li>
      </ul>
      <h2>Cancellations and refunds</h2>
      <ul>
        <li>Cancellations made at least 24 hours before the appointment receive a refund of the fee paid.</li>
        <li>Cancellations within 24 hours, or missed appointments, are not refundable, but may be rescheduled once at our discretion.</li>
        <li>Once a consultation has taken place the fee is not refundable.</li>
        <li>Refunds are made to the original payment method within 7 to 10 working days.</li>
      </ul>
      <h2>Products</h2>
      <p>Products are sold by enquiry. Price, availability and delivery are confirmed with you on WhatsApp before purchase.</p>
      <h2>Disclaimer</h2>
      <p>
        Our services are for spiritual guidance and wellbeing only. Please read our <a href="/disclaimer">disclaimer</a>.
      </p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${site.email}`}>{site.email}</a> or call {site.phone}.
      </p>
    </LegalPage>
  );
}
