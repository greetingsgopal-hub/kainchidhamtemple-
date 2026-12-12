import { useState } from 'react';
import { Mail, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { BRAND } from '../data/brand';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', topic: 'Product Inquiry', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact Kainchi Dham customer care for product sizing, material details, bulk gifting, or order inquiries."
        path="/contact"
      />

      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="eyebrow">Customer Care</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-earth mt-2.5 leading-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-sm sm:text-base text-earth-muted max-w-2xl leading-relaxed">
            Reach our studio team regarding craft materials, garment sizing, shipping across India,
            or thoughtful gifting.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <Mail className="w-4 h-4 text-saffron mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-earth font-medium">Email</p>
                  <a
                    href={`mailto:${BRAND.contact.email}`}
                    className="text-sm text-earth-muted hover:text-saffron mt-0.5 inline-block"
                  >
                    {BRAND.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-4 h-4 text-saffron mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-earth font-medium">
                    Support Hours
                  </p>
                  <p className="text-sm text-earth-muted mt-0.5">{BRAND.contact.hours}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-4 h-4 text-saffron mt-1 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-earth font-medium">
                    Operations
                  </p>
                  <p className="text-sm text-earth-muted mt-0.5">{BRAND.contact.location}</p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white border border-hairline text-xs text-earth-muted leading-relaxed">
              <strong className="text-earth uppercase tracking-wider block mb-1.5">
                Please Note
              </strong>
              {BRAND.disclaimerFull}
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-7 bg-white border border-hairline p-7 sm:p-10">
            {submitted ? (
              <div className="py-10 text-center space-y-4">
                <CheckCircle2 className="w-9 h-9 text-olive mx-auto stroke-[1.5]" />
                <h2 className="font-serif text-3xl text-earth">Ready to Send Your Message</h2>
                <p className="text-sm text-earth-muted max-w-md mx-auto leading-relaxed">
                  Direct web-form delivery requires backend mail integration. Click below to send
                  your prepared note straight from your email client to {BRAND.contact.email}.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
                  <a
                    href={`mailto:${BRAND.contact.email}?subject=${encodeURIComponent(
                      `${form.topic} — ${form.name}`
                    )}&body=${encodeURIComponent(form.message)}`}
                    className="btn-saffron"
                  >
                    Open Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-outline"
                  >
                    Edit Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h2 className="font-serif text-3xl text-earth pb-3 border-b border-hairline">
                  Write to Customer Care
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                      Your Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                      Email Address *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="c-topic" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                    Subject
                  </label>
                  <select
                    id="c-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                  >
                    <option>Product &amp; Material Inquiry</option>
                    <option>Order Inquiry Follow-up</option>
                    <option>Shipping &amp; Delivery</option>
                    <option>Returns &amp; Exchanges</option>
                    <option>Thoughtful Gifting / Bulk Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="c-message" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                    Message *
                  </label>
                  <textarea
                    id="c-message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                  />
                </div>

                <button type="submit" className="btn-primary">
                  Prepare Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
