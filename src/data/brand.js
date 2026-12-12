export const BRAND = {
  name: 'Kainchi Dham',
  domain: 'https://kainchidhamtemple.com',
  philosophy: 'Devotion, Carried With You.',
  subtitle:
    'Discover meaningful devotional essentials inspired by the spiritual heritage of Kainchi Dham.',
  disclaimerShort:
    'Independent devotional commerce brand — not affiliated with, endorsed by, or partnered with the official Kainchi Dham Temple or Ashram Trust.',
  disclaimerFull:
    'Kainchi Dham (kainchidhamtemple.com) is an independent commercial brand crafting and curating devotional merchandise inspired by Himalayan spiritual heritage. We are NOT the official website of Kainchi Dham Temple or Shri Neem Karoli Baba Ashram Trust, and we carry no official affiliation, endorsement, authorisation, or partnership. We do not accept temple donations or sell VIP darshan, ashram accommodation, or puja bookings.',
  contact: {
    email: 'care@kainchidhamtemple.com',
    hours: 'Monday – Saturday, 10:00 AM – 6:30 PM IST',
    location: 'Uttarakhand & New Delhi Studio (Independent Commercial Entity)',
  },
  shipping: {
    freeThresholdInr: 2500,
    standardFeeInr: 150,
    dispatchWindow: '2 – 4 business days across India',
  },
  paymentStatus: {
    gatewayReady: false,
    providerPlanned: 'Razorpay / UPI / Cards (Integration Pending)',
    notice:
      'Live online payment gateway onboarding is currently pending merchant verification. You may build your bag and submit an Order Inquiry / Reservation Request—no payment is charged on this website.',
  },
};

export const PRIMARY_NAV = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Shop', to: '/shop' },
  { label: 'Collections', to: '/collections' },
  { label: 'Journal', to: '/journal' },
];

export const TRUST_FAQS = [
  {
    id: 'independent-brand',
    question: 'Is kainchidhamtemple.com the official Kainchi Dham Ashram website?',
    answer:
      'No. Kainchi Dham (kainchidhamtemple.com) is an independent commercial devotional brand inspired by Himalayan spiritual heritage and Indian craftsmanship. We have no official affiliation, endorsement, or partnership with the Kainchi Dham Temple or Ashram Trust, and we never sell temple donations, VIP darshan, accommodation, or puja bookings.',
  },
  {
    id: 'product-origin',
    question: 'Are these products manufactured inside the Kainchi Dham Ashram?',
    answer:
      'No. Every item in our catalog is crafted independently by verified Indian artisan clusters—including weavers in Uttarakhand, brass founders in Moradabad, khadi spinners, and bookbinders. We clearly state materials and artisan origin on every product page and never misrepresent merchandise as temple-origin.',
  },
  {
    id: 'shipping-india',
    question: 'How long does shipping take across India?',
    answer:
      'In-stock items are carefully packed in unbleached cotton-paper protective packaging and dispatched within 2–4 business days. Standard delivery across metro cities takes 3–5 business days, and 5–7 business days for non-metro locations. Complimentary shipping applies on orders above ₹2,500.',
  },
  {
    id: 'payment-status',
    question: 'How do payments and checkout currently work?',
    answer:
      'Our live payment gateway (UPI, NetBanking, and Cards) is currently pending final merchant activation. You can add items to your bag and submit an Order Inquiry / Reservation at checkout without entering any payment credentials—our support desk will confirm stock and share an official payment link once ready.',
  },
  {
    id: 'returns-exchanges',
    question: 'What is your return and replacement policy?',
    answer:
      'Unused, unwashed items in their original packaging may be returned or exchanged within 7 days of delivery. For hygiene and sanctity reasons, used prayer malas, burnt incense, and opened devotional wear cannot be returned unless received damaged in transit.',
  },
];
