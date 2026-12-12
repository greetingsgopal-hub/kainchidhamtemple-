import { useEffect, useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { TRUST_FAQS } from '../data/brand';

export default function FaqAccordion({ injectSchema = true }) {
  const [openId, setOpenId] = useState(TRUST_FAQS[0]?.id || null);

  useEffect(() => {
    if (!injectSchema) return;
    const id = 'faq-page-structured-data';
    const existing = document.getElementById(id);
    if (existing) existing.remove();

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: TRUST_FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    };

    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const cleanup = document.getElementById(id);
      if (cleanup) cleanup.remove();
    };
  }, [injectSchema]);

  return (
    <div className="divide-y divide-hairline border-t border-b border-hairline">
      {TRUST_FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : item.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${item.id}`}
                className="w-full py-5 text-left flex items-center justify-between gap-6 group focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                <span className="font-serif text-xl sm:text-2xl text-earth group-hover:text-saffron transition-colors">
                  {item.question}
                </span>
                <span className="text-earth-muted shrink-0">
                  {isOpen ? (
                    <Minus className="w-4 h-4 text-saffron" aria-hidden="true" />
                  ) : (
                    <Plus className="w-4 h-4 group-hover:text-earth" aria-hidden="true" />
                  )}
                </span>
              </button>
            </h3>
            {isOpen && (
              <div
                id={`faq-answer-${item.id}`}
                className="pb-6 pr-8 text-sm sm:text-[15px] text-earth-muted leading-relaxed"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
