// All site copy lives here. To add Odia, copy this file to `or.ts`,
// translate the strings, and switch the import in components.
// Compliance: no medical claims, no "guaranteed"/"100%", no promised outcomes.


export interface Service {
  id: string;
  name: string;
  price?: number; // only where the client gave one
  tagline?: string;
  summary: string;
  details: string;
  wellness?: boolean; // shows the "not a substitute for medical advice" note
}

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Shop", href: "#collection" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
  { label: "Visit", href: "#visit" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  subline: "India's 1st Angel Card Creator",
  title: "Angelic guidance for love, abundance and harmony",
  body:
    "Personal consultations in Bhubaneswar or online. Angelic guidance, numerology, Lal Kitab and Vastu, with simple remedies you can follow at home.",
};

export const consultation = {
  title: "One consultation, everything included",
  body:
    "Each consultation includes a range of remedial measures tailored to you. Browsing is free; the consultation fee is the only payment.",
  note: "Not a substitute for medical advice.",
};

export const services: Service[] = [
  {
    id: "angelic-name",
    name: "Angelic Name",
    price: 6000,
    tagline: "Your name carries your story.",
    summary:
      "A name chosen with angelic guidance to help release old karmic patterns and invite fame, abundance, love and harmony.",
    details:
      "We look at your current name, date of birth and intentions, then suggest a name or spelling chosen with angelic guidance. It is intended to help you let go of old patterns and step into the next chapter with confidence.",
  },
  {
    id: "lal-kitab",
    name: "Lal Kitab Astrology",
    summary: "Simple, practical remedial measures to help bring positive change to life.",
    details:
      "Lal Kitab astrology is known for easy, everyday remedies. Your consultation looks at your chart and suggests small practical steps you can follow at home.",
  },
  {
    id: "business-rituals",
    name: "Angelic Rituals for Business Growth & Tenders",
    summary: "Rituals and guidance for business owners seeking steady growth.",
    details:
      "For business owners, we combine angelic rituals with practical guidance around timing, intention and workspace energy, intended to support focus and positive momentum.",
  },
  {
    id: "vastu-kua",
    name: "Personal Vastu & Kua Optimiser",
    summary: "For home and business, to increase harmony and reduce friction.",
    details:
      "Using your personal Kua number and Vastu principles, we suggest simple adjustments to directions, placement and colours at home or work, so spaces feel more harmonious.",
  },
  {
    id: "relationship-harmony",
    name: "Marriage & Relationship Harmony Guidance",
    summary: "Guidance and energy work for finding and nurturing a life partner.",
    details:
      "Whether you are looking for a partner or nurturing an existing bond, this session offers reflection, angelic guidance and energy work to support openness and harmony.",
  },
  {
    id: "numerology",
    name: "Pythagorean Numerology",
    summary: "Name and birth-date analysis for direction and timing.",
    details:
      "A full look at your Name Number, Life Path and personal cycles, offering insight into your strengths, direction and favourable timing.",
  },
  {
    id: "kundalini-chakra",
    name: "Kundalini Jagruti & Chakra Balancing",
    summary: "Guided energy balancing for focus, confidence and emotional wellbeing.",
    details:
      "A calm, guided session working with breath, intention and the chakra system, intended to leave you feeling centred, focused and emotionally lighter.",
    wellness: true,
  },
  {
    id: "quantum-frequency",
    name: "Quantum Frequency Wellness",
    summary: "Frequency-based energy sessions for relaxation, emotional balance and general wellbeing.",
    details:
      "A restful session using sound and frequency, designed for relaxation and emotional balance. Many people simply enjoy the deep sense of calm.",
    wellness: true,
  },
];

export const steps = [
  { title: "Book", body: "Choose a time on WhatsApp or the booking form. Pay only the consultation fee." },
  { title: "Consult", body: "Meet in person in Bhubaneswar or online, wherever you are." },
  { title: "Receive guidance", body: "Leave with personalised guidance and simple remedial measures to follow." },
];

export const about = {
  heading: "About Angel Speaks",
  paragraphs: [
    "Angel Speaks is a spiritual guidance and wellness practice in Bhubaneswar, Odisha, founded by {founder}, India's first angel card creator.",
    "With {years} years of practice, {founder} brings together angel cards, Pythagorean numerology, Lal Kitab astrology and Vastu to offer calm, practical guidance for love, work and home.",
    "Her original angel card decks, Catch That Sign and Animal Whispers, were created so anyone can connect with gentle guidance in daily life. Every consultation is personal, unhurried and warm.",
  ],
};

export const products = {
  heading: "Angel Card Decks & Collection",
  intro: "Original creations by Angel Speaks. Enquire on WhatsApp to order.",
  groups: [
    {
      title: "Angel Card Decks",
      price: 2000,
      items: [
        { name: "Catch That Sign", note: "An original deck inspired by everyday signs from the angels." },
        { name: "Animal Whispers", note: "An original deck inspired by the gentle wisdom of animals." },
      ],
    },
    {
      title: "Angel Tees",
      price: 1500,
      items: [
        { name: "Love Tees", note: "Inspired by love and harmonious relationships." },
        { name: "Protector Tees", note: "Intended to bring a feeling of protection from negativity and the evil eye." },
        { name: "Wisdom Tees", note: "Inspired by wisdom and knowledge." },
      ],
    },
    {
      title: "Perfumes",
      price: 2000,
      items: [
        { name: "Magnetism", note: "Unisex. A fragrance intended to attract love." },
        { name: "Pretty Girl 6", note: "For women. A fragrance intended to enhance love." },
      ],
    },
  ],
};

// HOW TO ADD REAL TESTIMONIALS:
// 1. Get written permission from the client to publish their words and name/initials.
// 2. Replace an entry below and set `sample: false`.
// 3. Keep it about their personal experience (calm, clarity, direction).
//    Never include health/medical outcomes or guaranteed results.
export const testimonials = [
  { quote: "I came in feeling scattered and left with a calm, clear sense of what to focus on next.", name: "Sample client", place: "Bhubaneswar", sample: true },
  { quote: "The consultation felt warm and unhurried. The simple suggestions were easy to follow at home.", name: "Sample client", place: "Cuttack", sample: true },
  { quote: "The online session was just as personal. I felt listened to and gently guided.", name: "Sample client", place: "Online", sample: true },
];

export const faqs = [
  {
    q: "What happens in a consultation?",
    a: "We begin by listening to what you would like guidance on. Depending on your needs, the session may draw on angelic guidance, numerology, Lal Kitab or Vastu. You leave with personalised guidance and simple remedial measures.",
  },
  {
    q: "Can I consult in person or online?",
    a: "Both. In-person consultations are held in Bhubaneswar by appointment. Online consultations take place over a video or voice call, so you can join from anywhere.",
  },
  {
    q: "How do I book?",
    a: "Use the booking form on this page or message us on WhatsApp. We will confirm a date and time with you.",
  },
  {
    q: "What does the ₹2,400 fee cover?",
    a: "The consultation fee includes the session and a range of remedial measures tailored to you. Some specialised services, such as an Angelic Name, are priced separately and shown on this page.",
  },
  {
    q: "What is your rescheduling and refund policy?",
    a: "You can reschedule free of charge with at least 24 hours' notice. Please see our Terms page for full details on cancellations and refunds.",
  },
  {
    q: "How should I prepare?",
    a: "Note down your full name, date and time of birth if known, and the questions on your mind. Come with an open, relaxed heart. There is nothing else you need to bring.",
  },
];

export const disclaimerText =
  "Angel Speaks offers spiritual guidance, numerology, Vastu and wellness sessions for personal reflection and wellbeing. These are not medical, psychological, legal or financial advice and are not a substitute for professional care. Results vary from person to person. Please consult a qualified professional for any health concern.";
