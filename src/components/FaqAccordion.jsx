import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PILGRIM_FAQS } from '../data/faqData';

export default function FaqAccordion({
  heading = 'Frequently Asked Pilgrim Questions',
  subheading = 'Clear, honest answers to the most common questions first-time visitors ask before travelling to Kainchi Dham.',
  injectSchema = true,
}) {
  const [openId, setOpenId] = useState(PILGRIM_FAQS[0]?.id || null);

  useEffect(() => {
    if (!injectSchema) return;

    const schemaId = 'faq-page-json-ld';
    const existing = document.getElementById(schemaId);
    if (existing) existing.remove();

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PILGRIM_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };

    const script = document.createElement('script');
    script.id = schemaId;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(schemaId);
      if (cleanup) cleanup.remove();
    };
  }, [injectSchema]);

  return (
    <section aria-labelledby="faq-section-heading" className="py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Verified Guidance
          </span>
          <h2
            id="faq-section-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1.5"
          >
            {heading}
          </h2>
          {subheading && (
            <p className="text-sm sm:text-base text-muted mt-2 leading-relaxed">{subheading}</p>
          )}
        </div>

        <div className="divide-y divide-border-warm border border-border-warm rounded-xl bg-surface shadow-subtle overflow-hidden">
          {PILGRIM_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-parchment/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-saffron"
                  >
                    <span className="font-serif text-base sm:text-[17px] font-medium text-charcoal leading-snug">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-muted shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-saffron' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-0.5 text-sm sm:text-[15px] text-muted leading-relaxed bg-parchment/30 border-t border-border-warm/60"
                  >
                    <p className="pt-3">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
