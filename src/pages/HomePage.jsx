import { Link, useOutletContext } from 'react-router-dom';
import {
  Clock,
  Route,
  BedDouble,
  Compass,
  ArrowRight,
  FileText,
  Calendar,
  CameraOff,
  MapPin,
  BookOpen,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import CrossDomainStrip from '../components/CrossDomainStrip';
import FaqAccordion from '../components/FaqAccordion';

const PILLAR_CARDS = [
  {
    title: 'Darshan & Temple Rules',
    description:
      'Summer & winter aarti timings, footwear/phone cloakroom etiquette, prasad norms, and June 15 Bhandara advisories.',
    to: '/darshan-guide',
    icon: Clock,
    tag: 'Timings & Etiquette',
  },
  {
    title: 'How to Reach',
    description:
      'Step-by-step routes from Delhi NCR (320 km), Kathgodam Railway Station (38 km), and Pantnagar Airport (70 km).',
    to: '/how-to-reach',
    icon: Route,
    tag: 'Kathgodam & Delhi',
  },
  {
    title: 'Ashram & Nearby Stays',
    description:
      'Honest clarity on Ashram accommodation rules versus peaceful hotels and homestays in Bhowali, Bhimtal, and Nainital.',
    to: '/where-to-stay',
    icon: BedDouble,
    tag: 'Stay Planning',
  },
  {
    title: 'Kumaon Temple Circuit',
    description:
      'Calm 2-day and 3-day spiritual itineraries pairing Kainchi Dham with Golu Devta (Chitai), Kasar Devi, and Jageshwar Dham.',
    to: '/kumaon-circuit',
    icon: Compass,
    tag: '2 & 3-Day Yatras',
  },
];

export default function HomePage() {
  const { openChecklist } = useOutletContext();

  const scrollToPillars = () => {
    const el = document.getElementById('pilgrim-pillars');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <PageMeta
        title="Kainchi Dham Temple Guide — Darshan Timings, History & Travel"
        description="A serene, independent editorial pilgrim guide to Shri Neem Karoli Baba Ashram (Kainchi Dham, Uttarakhand). Verified summer/winter timings, etiquette, routes from Delhi & Kathgodam, nearby stays, and Kumaon itineraries."
        path="/"
      />

      {/* Hero Section — The Digital Sanctuary */}
      <section className="relative bg-parchment border-b border-border-warm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20 sm:pt-24 sm:pb-28 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-surface border border-border-warm px-3.5 py-1.5 text-xs font-medium text-muted mb-7 shadow-subtle">
            <span className="w-1.5 h-1.5 rounded-full bg-saffron" aria-hidden="true" />
            <span>Shri Neem Karoli Baba Ashram • Kshipra Valley, Uttarakhand</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-[54px] font-semibold text-charcoal leading-[1.16] tracking-tight">
            A Peaceful Journey to Maharaj-ji’s Sanctuary in the Kumaon Hills
          </h1>

          <p className="mt-6 text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
            An uncluttered, verified editorial companion for devotees planning darshan at Kainchi
            Dham—covering seasonal temple timings, ashram etiquette, mountain routes from
            Kathgodam and Delhi, and honest stay guidance.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={scrollToPillars}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-medium bg-saffron text-white hover:bg-saffron/90 transition-colors shadow-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2"
            >
              <span>Plan Your Darshan</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={openChecklist}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm sm:text-base font-medium bg-surface text-charcoal border border-border-warm hover:border-saffron/40 hover:bg-saffron-soft/60 transition-colors shadow-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2"
            >
              <FileText className="w-4 h-4 text-saffron" aria-hidden="true" />
              <span>Download Free Pilgrim Checklist</span>
            </button>
          </div>

          <p className="mt-7 font-serif italic text-sm text-muted">
            “Sub Ek — All is One.” • Free entry for all devotees; no online darshan tickets exist.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Quick-Access Pillar Grid (4 Cards) */}
        <section id="pilgrim-pillars" aria-labelledby="pillars-heading" className="py-14 md:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
                Essential Yatra Pillars
              </span>
              <h2
                id="pillars-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1.5"
              >
                Prepare Every Detail of Your Visit
              </h2>
            </div>
            <Link
              to="/history"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal hover:text-saffron transition-colors"
            >
              <BookOpen className="w-4 h-4 text-saffron" aria-hidden="true" />
              <span>Read the 1964 Ashram History</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PILLAR_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <Link
                  key={card.to}
                  to={card.to}
                  className="editorial-card group p-6 flex flex-col justify-between hover:border-saffron/50 hover:shadow-card focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-10 h-10 rounded-lg bg-saffron-soft border border-saffron/20 flex items-center justify-center text-saffron group-hover:bg-saffron group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[11px] font-medium text-muted bg-parchment border border-border-warm rounded-full px-2.5 py-0.5">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-charcoal group-hover:text-saffron transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted leading-relaxed">{card.description}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border-warm/80 flex items-center justify-between text-xs font-semibold text-saffron">
                    <span>Read Guide</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Essential First-Timer Snapshot (3 Columns) */}
        <section
          aria-labelledby="snapshot-heading"
          className="py-12 md:py-16 border-t border-border-warm"
        >
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-deodar">
              First-Timer Snapshot
            </span>
            <h2
              id="snapshot-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1.5"
            >
              Three Things Every Pilgrim Should Know Before Leaving
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Column 1: Best Months */}
            <article className="editorial-card p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-lg bg-deodar/10 text-deodar flex items-center justify-center">
                  <Calendar className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  Best Months to Visit
                </h3>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                <strong className="text-charcoal font-medium">March – Mid-May</strong> and{' '}
                <strong className="text-charcoal font-medium">Late Sept – November</strong> bring
                clear mountain skies and unhurried darshan. Aim for Monday, Wednesday, or Thursday
                mornings to bypass weekend &amp; Tuesday rush.
              </p>
              <div className="mt-4 pt-3 border-t border-border-warm text-xs text-deodar font-medium">
                Tip: Monsoon (Jul–Aug) may bring hill road delays.
              </div>
            </article>

            {/* Column 2: Mobile & Camera Rules */}
            <article className="editorial-card p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-lg bg-saffron-soft text-saffron flex items-center justify-center">
                  <CameraOff className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  Mobile &amp; Camera Rules
                </h3>
              </div>
              <p className="text-sm text-muted leading-relaxed">
                Photography, selfies, and video recording are{' '}
                <strong className="text-charcoal font-medium">strictly prohibited</strong> inside
                the ashram. Keep phones switched off or deposit both footwear and devices at the
                small cloakroom counters directly outside the main gate.
              </p>
              <div className="mt-4 pt-3 border-t border-border-warm text-xs text-saffron font-medium">
                Carry ₹50–₹100 in cash for cloakroom tokens &amp; prasad.
              </div>
            </article>

            {/* Column 3: Distance Markers */}
            <article className="editorial-card p-6">
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-9 h-9 rounded-lg bg-parchment border border-border-warm text-charcoal flex items-center justify-center">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-lg font-semibold text-charcoal">
                  Key Distance Markers
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-muted">
                <li className="flex items-center justify-between border-b border-border-warm/60 pb-1.5">
                  <span>Kathgodam Railway Station</span>
                  <strong className="text-charcoal font-semibold">38 km</strong>
                </li>
                <li className="flex items-center justify-between border-b border-border-warm/60 pb-1.5">
                  <span>Nainital (Tallital)</span>
                  <strong className="text-charcoal font-semibold">17 km</strong>
                </li>
                <li className="flex items-center justify-between border-b border-border-warm/60 pb-1.5">
                  <span>Bhimtal Lake</span>
                  <strong className="text-charcoal font-semibold">18 km</strong>
                </li>
                <li className="flex items-center justify-between">
                  <span>Bhowali Town</span>
                  <strong className="text-charcoal font-semibold">8 km</strong>
                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Cross-Domain Concierge Strip */}
        <div className="border-t border-border-warm">
          <CrossDomainStrip />
        </div>

        {/* FAQ Accordion with FAQPage JSON-LD */}
        <div className="border-t border-border-warm">
          <FaqAccordion />
        </div>
      </div>
    </>
  );
}
