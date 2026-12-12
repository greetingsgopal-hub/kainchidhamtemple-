import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import { BRAND } from '../data/brand';

const POLICIES = {
  shipping: {
    path: '/shipping-policy',
    eyebrow: 'Delivery & Packaging',
    title: 'Shipping Policy',
    description:
      'India-wide dispatch timelines, shipping charges, and cotton-paper protective packaging standards at Kainchi Dham.',
    sections: [
      {
        heading: 'Dispatch & Processing',
        body: 'In-stock pieces are inspected, hand-wrapped in unbleached cotton-paper protective packaging, and dispatched within 2–4 business days. Small-batch woven textiles and brass castings may require up to 5 business days prior to dispatch.',
      },
      {
        heading: 'Shipping Rates Across India',
        body: 'Orders of ₹2,500 and above qualify for complimentary standard courier shipping across serviceable Indian PIN codes. Orders below ₹2,500 carry a flat standard shipping charge of ₹150.',
      },
      {
        heading: 'Estimated Transit Times',
        body: 'Metro and Tier-1 cities typically receive parcels within 3–5 business days after dispatch. Regional towns, hill districts, and remote PIN codes may require 5–8 business days depending on courier connectivity.',
      },
      {
        heading: 'Tracking & Damaged Parcels',
        body: 'Once a confirmed order ships, tracking details are shared via email. If an outer parcel arrives visibly damaged or tampered with, please capture photographs upon delivery and contact care@kainchidhamtemple.com within 48 hours.',
      },
    ],
  },
  returns: {
    path: '/return-policy',
    eyebrow: 'Returns & Refunds',
    title: 'Return & Refund Policy',
    description:
      '7-day return window, eligibility conditions for devotional items, and refund timelines at Kainchi Dham.',
    sections: [
      {
        heading: '7-Day Return Window',
        body: 'Unused, unwashed products in their original packaging with tags intact are eligible for return or exchange within 7 calendar days of delivery.',
      },
      {
        heading: 'Non-Returnable Devotional Items',
        body: 'Out of respect for personal devotional practice and hygiene, used prayer malas, unsealed incense/dhoop boxes, worn garments, and custom gift-wrapped items cannot be returned unless received defective or damaged in transit.',
      },
      {
        heading: 'Refund Processing',
        body: 'Once a returned item passes quality inspection at our studio, approved refunds are issued back to the original payment method within 5–7 business days (or adjusted toward an exchange upon request).',
      },
      {
        heading: 'How to Request a Return',
        body: 'Email care@kainchidhamtemple.com with your order reference number and brief reason for return. Our support team will coordinate pickup or provide clear return shipping instructions.',
      },
    ],
  },
  privacy: {
    path: '/privacy-policy',
    eyebrow: 'Data Protection',
    title: 'Privacy Policy',
    description:
      'How kainchidhamtemple.com collects, stores, and protects customer information responsibly.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you submit an order inquiry or contact our care desk, you voluntarily provide contact details such as your name, email address, phone number, and delivery address. Shopping bag and wishlist state are stored locally in your browser (localStorage).',
      },
      {
        heading: 'How Information Is Used',
        body: 'Customer contact and address information is used solely to confirm product availability, arrange shipping, respond to support requests, and comply with Indian tax and commerce regulations. We never sell or rent personal data to third parties.',
      },
      {
        heading: 'Payment Security',
        body: 'This storefront does not collect or store credit card, debit card, or UPI credentials directly. Once live payment gateway integration is enabled, all payment transactions will be processed exclusively by PCI-DSS compliant Indian payment processors.',
      },
      {
        heading: 'Your Choices',
        body: 'You may clear locally stored cart and wishlist entries via your browser settings at any time, or email care@kainchidhamtemple.com to request deletion of any correspondence.',
      },
    ],
  },
  terms: {
    path: '/terms',
    eyebrow: 'Legal & Compliance',
    title: 'Terms & Conditions',
    description:
      'Terms of use, independent commercial brand disclosure, pricing clarity, and intellectual property for kainchidhamtemple.com.',
    sections: [
      {
        heading: 'Independent Brand Disclosure',
        body: BRAND.disclaimerFull,
      },
      {
        heading: 'No Temple Bookings or Donations',
        body: 'We strictly do not collect religious donations on behalf of any temple trust, nor do we sell VIP darshan passes, ashram room reservations, or puja bookings.',
      },
      {
        heading: 'Handcrafted Variations & Pricing',
        body: 'All prices are listed in Indian Rupees (INR). Because our malas, handloom textiles, woollen blankets, and brass castings are crafted in small batches by independent artisans, subtle natural variations in wood grain, weave texture, or patina are inherent to handmade work.',
      },
      {
        heading: 'Order Inquiries & Acceptance',
        body: 'While live payment gateway integration is pending, submitting a checkout form records an Order Inquiry rather than a binding paid contract. Orders become confirmed only once availability is verified and payment is completed via an authorized payment link.',
      },
    ],
  },
};

export default function PolicyPage({ type }) {
  const policy = POLICIES[type] || POLICIES.terms;

  return (
    <>
      <PageMeta title={policy.title} description={policy.description} path={policy.path} />

      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <p className="eyebrow">{policy.eyebrow}</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-earth mt-2.5">{policy.title}</h1>
          <p className="text-xs text-earth-muted mt-3">
            Applies to Kainchi Dham ({BRAND.domain}) • Independent Commercial Entity
          </p>
        </div>
      </header>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        {policy.sections.map((section) => (
          <section key={section.heading} className="space-y-2.5 pb-8 border-b border-hairline last:border-b-0">
            <h2 className="font-serif text-2xl sm:text-3xl text-earth">{section.heading}</h2>
            <p className="text-sm sm:text-base text-earth-muted leading-[1.85]">{section.body}</p>
          </section>
        ))}

        <div className="pt-4 text-sm text-earth-muted">
          Questions? Visit our{' '}
          <Link to="/contact" className="text-saffron underline underline-offset-4">
            Contact page
          </Link>{' '}
          or email <span className="text-earth">{BRAND.contact.email}</span>.
        </div>
      </article>
    </>
  );
}
