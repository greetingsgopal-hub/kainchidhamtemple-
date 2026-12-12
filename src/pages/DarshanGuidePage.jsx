import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sun,
  Snowflake,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Clock,
  ArrowRight,
  Users,
  ShieldCheck,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import FaqAccordion from '../components/FaqAccordion';
import { DARSHAN_SEASONS, getCurrentDarshanSeason } from '../data/siteData';

const DOS_LIST = [
  {
    title: 'Wear modest, respectful attire',
    detail:
      'Choose traditional Indian wear or modest casual clothing covering shoulders and knees. Carry a light shawl or warm socks in winter, as shoes are left outside.',
  },
  {
    title: 'Use footwear & mobile lockers outside the gate',
    detail:
      'Small shops opposite the ashram entrance offer safe paid cloakroom tokens (₹10–₹30) for shoes, bags, and mobile phones.',
  },
  {
    title: 'Maintain quiet contemplation in the courtyard',
    detail:
      'Speak softly, sit peacefully for Hanuman Chalisa recitation if space permits, and follow volunteer queue guidance during busy hours.',
  },
  {
    title: 'Keep prasad simple & minimal',
    detail:
      'Traditional sweets (peda, laddoo, or malpua) or simple flowers are customary. Avoid heavy plastic bags inside the mountain valley.',
  },
];

const DONTS_LIST = [
  {
    title: 'No photography, reels, or videography inside',
    detail:
      'Strictly enforced throughout the ashram complex. Keep phones powered off or safely deposited outside the entrance.',
  },
  {
    title: 'Do not pay for "VIP darshan" or online passes',
    detail:
      'Entry is 100% free and equal for all devotees. Never pay touts or unofficial websites promising skip-the-line darshan.',
  },
  {
    title: 'Avoid leather items or loud phone ringtones',
    detail:
      'Leave leather belts/bags outside if practical, and avoid playing audio or taking calls near the sanctum steps.',
  },
  {
    title: 'Do not park illegally along the narrow highway',
    detail:
      'NH-109 near the ashram is narrow; follow police parking zones near Bhowali or designated bays to prevent severe traffic jams.',
  },
];

export default function DarshanGuidePage() {
  const [selectedSeason, setSelectedSeason] = useState(() => getCurrentDarshanSeason());
  const current = DARSHAN_SEASONS[selectedSeason];

  return (
    <>
      <PageMeta
        title="Kainchi Dham Darshan Timings, Aarti Schedule, Rules & June 15 Bhandara"
        description="Verified summer (Apr–Oct) and winter (Nov–Mar) darshan & aarti timings at Kainchi Dham Ashram, temple Do's & Don'ts, mobile/camera locker rules, and June 15 Foundation Day Bhandara survival guide."
        path="/darshan-guide"
      />

      {/* Page Header */}
      <header className="bg-surface border-b border-border-warm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Darshan Planning
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal mt-2 leading-tight">
            Timings, Temple Etiquette &amp; June 15 Bhandara
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Everything you need for an unhurried, respectful darshan at Shri Neem Karoli Baba
            Ashram—without confusion, touts, or last-minute surprises.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Interactive Season Toggle Section */}
        <section aria-labelledby="seasonal-timings-heading">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2
                id="seasonal-timings-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
              >
                Seasonal Darshan &amp; Aarti Timings
              </h2>
              <p className="text-sm text-muted mt-1">
                Toggle between Summer and Winter schedules to plan your morning or evening visit.
              </p>
            </div>

            {/* Season Toggle Control */}
            <div
              role="tablist"
              aria-label="Darshan timing seasons"
              className="inline-flex rounded-xl bg-surface border border-border-warm p-1 shadow-subtle w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSeason === 'summer'}
                onClick={() => setSelectedSeason('summer')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedSeason === 'summer'
                    ? 'bg-saffron text-white shadow-subtle'
                    : 'text-muted hover:text-charcoal'
                }`}
              >
                <Sun className="w-4 h-4" aria-hidden="true" />
                <span>Summer (Apr–Oct)</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedSeason === 'winter'}
                onClick={() => setSelectedSeason('winter')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedSeason === 'winter'
                    ? 'bg-saffron text-white shadow-subtle'
                    : 'text-muted hover:text-charcoal'
                }`}
              >
                <Snowflake className="w-4 h-4" aria-hidden="true" />
                <span>Winter (Nov–Mar)</span>
              </button>
            </div>
          </div>

          {/* Timing Cards */}
          <div className="editorial-card p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-6 border-b border-border-warm">
              <div>
                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  {current.label}{' '}
                  <span className="text-muted font-normal">({current.months})</span>
                </h3>
                <p className="text-xs text-muted mt-0.5">
                  All timings are in Indian Standard Time (IST) and may adjust slightly during
                  special festivals.
                </p>
              </div>
              <span className="editorial-badge-deodar">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Open Daily: {current.window}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl bg-parchment border border-border-warm p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-saffron">
                  Morning Aarti
                </span>
                <p className="font-serif text-2xl font-semibold text-charcoal mt-1.5">
                  {current.morningAarti}
                </p>
                <p className="text-xs text-muted mt-1.5">
                  Gates open at {current.gateOpen}. Arrive 20–30 minutes early for calm seating.
                </p>
              </div>

              <div className="rounded-xl bg-parchment border border-border-warm p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-deodar">
                  General Darshan
                </span>
                <p className="font-serif text-2xl font-semibold text-charcoal mt-1.5">
                  {current.window}
                </p>
                <p className="text-xs text-muted mt-1.5">
                  Continuous open darshan through the day; weekday mornings are quietest.
                </p>
              </div>

              <div className="rounded-xl bg-parchment border border-border-warm p-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-saffron">
                  Evening Aarti
                </span>
                <p className="font-serif text-2xl font-semibold text-charcoal mt-1.5">
                  {current.eveningAarti}
                </p>
                <p className="text-xs text-muted mt-1.5">
                  Courtyard closes shortly after evening aarti (around {current.gateClose}).
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-saffron-soft/70 border border-saffron/20 p-4 text-sm text-charcoal flex items-start gap-2.5">
              <ShieldCheck className="w-5 h-5 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed text-muted">
                <strong className="text-charcoal font-medium">Seasonal Tip:</strong> {current.notes}
              </p>
            </div>
          </div>
        </section>

        {/* Do's & Don'ts Grid */}
        <section aria-labelledby="etiquette-heading">
          <div className="mb-7">
            <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
              Ashram Sanctity
            </span>
            <h2
              id="etiquette-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1.5"
            >
              Pilgrim Do’s &amp; Don’ts
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Do's */}
            <div className="editorial-card p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-border-warm">
                <CheckCircle2 className="w-5 h-5 text-deodar" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  Recommended Etiquette (Do’s)
                </h3>
              </div>
              <ul className="space-y-4">
                {DOS_LIST.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-deodar mt-2 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-charcoal">{item.title}</p>
                      <p className="text-sm text-muted mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Don'ts */}
            <div className="editorial-card p-6 sm:p-7">
              <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-border-warm">
                <XCircle className="w-5 h-5 text-saffron" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-charcoal">
                  Strictly Avoid (Don’ts)
                </h3>
              </div>
              <ul className="space-y-4">
                {DONTS_LIST.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-saffron mt-2 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-charcoal">{item.title}</p>
                      <p className="text-sm text-muted mt-0.5 leading-relaxed">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* June 15 Foundation Day (Bhandara) Survival Guide */}
        <section
          aria-labelledby="bhandara-heading"
          className="rounded-2xl bg-surface border border-saffron/30 p-6 sm:p-8 shadow-subtle"
        >
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="editorial-badge-saffron">
              <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Annual High-Footfall Advisory</span>
            </span>
          </div>

          <h2
            id="bhandara-heading"
            className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
          >
            June 15 Foundation Day (Bhandara) Survival Guide
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-muted leading-relaxed max-w-3xl">
            Every June 15, devotees commemorate the 1964 Prana Pratishtha with a grand malpua
            Bhandara. Attendance regularly crosses 1–2 lakh pilgrims on a single narrow hill
            corridor. Plan carefully if you choose to visit on this sacred date:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <div className="rounded-xl bg-parchment border border-border-warm p-5">
              <h3 className="font-serif text-base font-semibold text-charcoal">
                Traffic Diversions (Bhowali &amp; Khairna)
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Private cars are routinely halted at Bhowali (from Nainital/Haldwani side) and
                Khairna (from Almora side) from June 14 evening through June 15 night. Official
                shuttle jeeps operate from designated holding zones.
              </p>
            </div>

            <div className="rounded-xl bg-parchment border border-border-warm p-5">
              <h3 className="font-serif text-base font-semibold text-charcoal">
                Early Arrival Window (Before 5:30 AM)
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Queue formation begins well before dawn. Aim to arrive at Bhowali and enter the
                shuttle/foot approach before <strong className="text-charcoal">5:30 AM</strong> for
                the smoothest darshan and fresh malpua prasad distribution.
              </p>
            </div>

            <div className="rounded-xl bg-parchment border border-border-warm p-5">
              <h3 className="font-serif text-base font-semibold text-charcoal flex items-center gap-1.5">
                <Users className="w-4 h-4 text-saffron" aria-hidden="true" />
                <span>Senior-Citizen Advisory</span>
              </h3>
              <p className="text-sm text-muted mt-2 leading-relaxed">
                Elderly devotees or those with knee/cardiac conditions are strongly advised to visit
                a few days before or after June 15, as Bhandara day involves 2–4 hours of slow
                standing and uphill walking under June heat.
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-border-warm flex flex-wrap items-center justify-between gap-3 text-sm">
            <span className="text-muted">
              Planning your drive from Kathgodam or Delhi? Review hill route conditions next.
            </span>
            <Link
              to="/how-to-reach"
              className="inline-flex items-center gap-1.5 font-medium text-saffron hover:underline"
            >
              <span>How to Reach Kainchi Dham</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* FAQ Accordion with FAQPage JSON-LD */}
        <div className="border-t border-border-warm">
          <FaqAccordion
            heading="Darshan & Visit FAQs"
            subheading="Direct answers on free darshan, photography rules, parking, senior access, and cash/network readiness."
          />
        </div>
      </div>
    </>
  );
}
