import { Car, BedDouble, ArrowUpRight, Compass } from 'lucide-react';
import { SITE_META } from '../data/siteData';

export default function CrossDomainStrip({ compact = false }) {
  return (
    <section
      aria-label="Verified local travel concierge"
      className={compact ? 'my-10' : 'py-12 md:py-16'}
    >
      <div className="rounded-2xl bg-surface border border-border-warm p-6 sm:p-8 shadow-subtle">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-deodar">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Local Kumaon Yatra Concierge</span>
            </span>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal mt-1.5">
              Need reliable hill transport or a quiet stay near the ashram?
            </h2>
            <p className="text-sm text-muted mt-2 leading-relaxed">
              Because Kainchi Dham sits on a narrow mountain highway with limited parking and no
              online ashram room booking, we maintain dedicated sister directories for vetted hill
              taxis and peaceful nearby stays.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:w-[460px] shrink-0">
            <a
              href={SITE_META.partnerLinks.cabs}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border-warm bg-parchment/70 hover:bg-saffron-soft hover:border-saffron/30 p-4 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="w-8 h-8 rounded-lg bg-surface border border-border-warm flex items-center justify-center text-saffron">
                  <Car className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-muted group-hover:text-saffron transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-serif font-semibold text-sm text-charcoal group-hover:text-saffron transition-colors">
                  Verified Local Taxis
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Kathgodam, Pantnagar &amp; Delhi cabs at kainchidhamcabs.com
                </p>
              </div>
            </a>

            <a
              href={SITE_META.partnerLinks.stays}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-border-warm bg-parchment/70 hover:bg-saffron-soft hover:border-saffron/30 p-4 transition-colors flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="w-8 h-8 rounded-lg bg-surface border border-border-warm flex items-center justify-center text-saffron">
                  <BedDouble className="w-4 h-4" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="w-4 h-4 text-muted group-hover:text-saffron transition-colors"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-serif font-semibold text-sm text-charcoal group-hover:text-saffron transition-colors">
                  Curated Nearby Stays
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Bhowali, Bhimtal &amp; Nainital stays at staynearkainchidham.com
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
