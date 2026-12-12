import { Link } from 'react-router-dom';
import { ExternalLink, FileText, MapPin, ShieldAlert } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteData';

export default function Footer({ onOpenChecklist }) {
  return (
    <footer className="no-print bg-surface border-t border-border-warm mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        {/* Mandatory Transparency Banner */}
        <div className="mb-10 p-4 sm:p-5 rounded-xl bg-parchment border border-border-warm flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-muted leading-relaxed">
            <p className="font-semibold text-charcoal mb-0.5">{SITE_META.legalNotice}</p>
            <p>
              kainchidhamtemple.com is an independent devotional information portal and travel
              concierge built to help devotees prepare thoughtfully for their yatra to Shri Neem
              Karoli Baba Ashram. Darshan at Kainchi Dham is completely free; we do not sell temple
              tickets or accept donations on behalf of the Ashram Trust.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: Editorial Identity */}
          <div className="md:col-span-5 space-y-3">
            <h2 className="font-serif text-xl font-semibold text-charcoal">
              {SITE_META.brandName}
            </h2>
            <p className="text-sm text-muted leading-relaxed max-w-md">
              A calm, verified pilgrimage companion for devotees travelling to Maharaj-ji’s
              sanctuary in the Kshipra river valley of Nainital district, Uttarakhand.
            </p>
            <div className="flex items-start gap-2 text-xs text-muted pt-1">
              <MapPin className="w-4 h-4 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                NH-109, Kainchi Village, Bhowali–Almora Highway, District Nainital, Uttarakhand
                263132
              </span>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenChecklist}
                className="inline-flex items-center gap-2 text-sm font-medium text-saffron hover:underline"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Print / Save 1-Page Pilgrim Checklist</span>
              </button>
            </div>
          </div>

          {/* Column 2: Pilgrim Guides */}
          <div className="md:col-span-3">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-charcoal mb-4">
              Pilgrim Guides
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-muted hover:text-saffron transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Verified Travel Concierge */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-charcoal mb-4">
              Yatra Support &amp; Partners
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_META.partnerLinks.cabs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-charcoal hover:text-saffron font-medium transition-colors"
                >
                  <span>Verified Kathgodam &amp; Delhi Cabs</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-saffron" aria-hidden="true" />
                </a>
                <p className="text-xs text-muted mt-0.5">
                  kainchidhamcabs.com — Hill-experienced drivers &amp; transparent fares
                </p>
              </li>
              <li>
                <a
                  href={SITE_META.partnerLinks.stays}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-charcoal hover:text-saffron font-medium transition-colors"
                >
                  <span>Curated Stays Near Kainchi Dham</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-saffron" aria-hidden="true" />
                </a>
                <p className="text-xs text-muted mt-0.5">
                  staynearkainchidham.com — Vetted Bhowali, Bhimtal &amp; Nainital stays
                </p>
              </li>
              <li>
                <a
                  href={SITE_META.partnerLinks.trips}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-charcoal hover:text-saffron font-medium transition-colors"
                >
                  <span>Kumaon Spiritual Tour Packages</span>
                  <ExternalLink className="w-3.5 h-3.5 text-muted group-hover:text-saffron" aria-hidden="true" />
                </a>
                <p className="text-xs text-muted mt-0.5">
                  kainchidhamtrips.com — Kainchi, Chitai, Kasar Devi &amp; Jageshwar
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-border-warm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted">
          <p>© {new Date().getFullYear()} kainchidhamtemple.com — Independent Pilgrim Guide.</p>
          <p className="font-serif italic text-charcoal/80">
            “Love everyone, serve everyone, remember God.”
          </p>
        </div>
      </div>
    </footer>
  );
}
