import { useState } from 'react';
import {
  Train,
  Plane,
  Car,
  Clock,
  Mountain,
  ArrowUpRight,
  MapPin,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { SITE_META } from '../data/siteData';

const ORIGIN_TABS = [
  {
    id: 'delhi',
    label: 'From Delhi NCR',
    distance: '320 km',
    icon: Car,
    duration: '7 – 8.5 hours by road (or 5.5 hr train + 1.5 hr cab)',
    routeSummary: 'Delhi → Hapur → Moradabad → Rampur → Rudrapur / Bilaspur → Haldwani → Kathgodam → Bhimtal / Bhowali → Kainchi Dham',
    steps: [
      {
        mode: 'Option 1 — Overnight or Morning Train + Local Hill Cab (Recommended)',
        detail:
          'Board the Kathgodam Shatabdi Express (6:20 AM from NDLS, reaches 11:55 AM) or Ranikhet Express (overnight from Old Delhi, reaches ~5:05 AM). From Kathgodam station, take a pre-booked taxi directly up to Kainchi Dham (38 km, ~1.5 hrs).',
      },
      {
        mode: 'Option 2 — Direct Private Cab or Self-Drive via NH-9 & NH-109',
        detail:
          'Depart Delhi NCR before 5:00 AM to clear Ghaziabad and Hapur smoothly. The plains highway up to Rampur/Haldwani is fast and four-laned; the final 38 km from Kathgodam climbs winding Kumaon hill bends.',
      },
      {
        mode: 'Option 3 — Volvo / UPSRTC Bus to Haldwani or Nainital',
        detail:
          'Frequent overnight Volvo buses run from Anand Vihar ISBT to Haldwani/Kathgodam and Bhowali. Disembark at Bhowali (8 km from the temple) and take a shared jeep or local cab to the ashram gate.',
      },
    ],
    roadConditions:
      'Smooth expressway/highway up to Haldwani; gentle-to-moderate mountain climb from Kathgodam via Bhimtal–Bhowali. Watch for weekend congestion near Bhowali crossing (9:30 AM – 2:00 PM) and avoid driving hill stretches late at night in monsoon fog.',
    tip: 'If travelling with elderly family members from Delhi, taking the Shatabdi or Ranikhet Express to Kathgodam and switching to a hill-experienced taxi is far less tiring than an 8-hour continuous road journey.',
  },
  {
    id: 'kathgodam',
    label: 'From Kathgodam Station',
    distance: '38 km',
    icon: Train,
    duration: '1 hr 15 min – 1 hr 45 min (mountain climb)',
    routeSummary: 'Kathgodam Railway Station (KGM) → Ranibagh → Bhimtal Bypass / Jeolikote → Bhowali → Kainchi Dham (NH-109)',
    steps: [
      {
        mode: 'Step 1 — Exit Kathgodam Station (KGM)',
        detail:
          'Kathgodam is the closest broad-gauge railhead to Kainchi Dham, well-connected to New Delhi, Dehradun, Lucknow, Kolkata, and Jammu.',
      },
      {
        mode: 'Step 2 — Private Hill Taxi (Most Comfortable)',
        detail:
          'Private sedans (Dzire/Etios) and SUVs (Innova/Ertiga) are available right outside the station or via pre-booking. Pre-booking guarantees fixed return fares including waiting time at the temple.',
      },
      {
        mode: 'Step 3 — Shared Jeeps & Local Buses (Budget Option)',
        detail:
          'Shared Bolero/Maxx jeeps run frequently from Kathgodam/Haldwani stand toward Bhowali and Almora. Ask the driver to drop you directly at Kainchi Dham gate (or switch at Bhowali taxi stand).',
      },
    ],
    roadConditions:
      'Well-paved two-lane hill highway (NH-109) climbing from 550m to 1,400m altitude with scenic pine bends. The Bhimtal–Bhowali route is slightly wider than the Jeolikote–Nainital approach during peak Nainital tourist rush.',
    tip: 'If arriving on the 5:05 AM Ranikhet Express, freshen up briefly or head straight up—you can reach Kainchi Dham by 7:00 AM for peaceful morning darshan before day-trippers arrive.',
  },
  {
    id: 'pantnagar',
    label: 'From Pantnagar Airport',
    distance: '70 km',
    icon: Plane,
    duration: '2 hrs 15 min – 2 hrs 45 min',
    routeSummary: 'Pantnagar Airport (PGH) → Haldwani → Kathgodam → Bhimtal → Bhowali → Kainchi Dham',
    steps: [
      {
        mode: 'Step 1 — Arrive at Pantnagar Airport (PGH)',
        detail:
          'Pantnagar is the nearest domestic airport in the Kumaon foothills, with direct seasonal/daily regional flights from Delhi (DEL) and Dehradun (DED).',
      },
      {
        mode: 'Step 2 — Pre-Booked Airport Taxi to Kainchi Dham / Bhowali',
        detail:
          'Public transport directly from the small terminal gate is scarce. Pre-book a hill cab to meet your flight arrival; the first 32 km to Kathgodam crosses flat Terai plains, followed by 38 km of hill ascent.',
      },
      {
        mode: 'Step 3 — Overnight Halt Option',
        detail:
          'If your flight lands after 3:00 PM, consider staying overnight in Bhimtal or Bhowali and visiting Kainchi Dham fresh the next morning at 7:00 AM.',
      },
    ],
    roadConditions:
      'Flat highway from Pantnagar through Rudrapur/Haldwani bypass, transitioning to winding mountain roads after Ranibagh. Winter morning fog (Dec–Jan) occasionally delays early flights at Pantnagar—keep a 2-hour schedule buffer.',
    tip: 'Because app-based ride hailing (Uber/Ola) does not operate reliably in the Kumaon hills, confirm your Pantnagar airport pickup driver and phone number the evening before arrival.',
  },
];

export default function HowToReachPage() {
  const [activeTabId, setActiveTabId] = useState('delhi');
  const activeTab = ORIGIN_TABS.find((t) => t.id === activeTabId) || ORIGIN_TABS[0];

  return (
    <>
      <PageMeta
        title="How to Reach Kainchi Dham from Delhi, Kathgodam & Pantnagar"
        description="Step-by-step routes, distances, train & flight options, travel times, and mountain road conditions to reach Kainchi Dham (Neem Karoli Baba Ashram) from Delhi NCR (320 km), Kathgodam (38 km), and Pantnagar Airport (70 km)."
        path="/how-to-reach"
      />

      {/* Header */}
      <header className="bg-surface border-b border-border-warm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Routes &amp; Mountain Transit
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal mt-2 leading-tight">
            How to Reach Kainchi Dham
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Located on NH-109 along the Bhowali–Almora mountain highway (1,400m elevation), Kainchi
            Dham is straightforward to reach when you plan around Kumaon’s railhead and hill
            traffic patterns.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Interactive Origin Selector Tabs */}
        <section aria-labelledby="origin-selector-heading">
          <h2 id="origin-selector-heading" className="sr-only">
            Select your starting location
          </h2>

          <div
            role="tablist"
            aria-label="Origin city transit guides"
            className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8"
          >
            {ORIGIN_TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`text-left p-4 sm:p-5 rounded-xl border transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron ${
                    isSelected
                      ? 'bg-surface border-saffron shadow-card ring-1 ring-saffron/20'
                      : 'bg-surface/70 border-border-warm hover:border-saffron/40 hover:bg-surface'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`w-9 h-9 rounded-lg flex items-center justify-center ${
                        isSelected
                          ? 'bg-saffron text-white'
                          : 'bg-parchment text-muted border border-border-warm'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                        isSelected
                          ? 'bg-saffron-soft text-saffron'
                          : 'bg-parchment text-muted border border-border-warm'
                      }`}
                    >
                      {tab.distance}
                    </span>
                  </div>
                  <p className="font-serif text-base sm:text-lg font-semibold text-charcoal">
                    {tab.label}
                  </p>
                  <p className="text-xs text-muted mt-0.5">
                    {tab.id === 'delhi'
                      ? 'Road, Train & Volvo Options'
                      : tab.id === 'kathgodam'
                      ? 'Nearest Railway Station (KGM)'
                      : 'Nearest Domestic Airport (PGH)'}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Tab Content */}
          <div className="editorial-card p-6 sm:p-8 space-y-7">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-border-warm">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
                  Route Breakdown • {activeTab.distance}
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1">
                  {activeTab.label} to Kainchi Dham
                </h3>
              </div>
              <div className="editorial-badge-deodar w-fit">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{activeTab.duration}</span>
              </div>
            </div>

            {/* Corridor Map Line */}
            <div className="rounded-xl bg-parchment border border-border-warm p-4 flex items-start gap-2.5 text-sm">
              <MapPin className="w-4 h-4 text-saffron shrink-0 mt-1" aria-hidden="true" />
              <div>
                <span className="font-semibold text-charcoal">Primary Highway Corridor: </span>
                <span className="text-muted">{activeTab.routeSummary}</span>
              </div>
            </div>

            {/* Step-by-Step Options */}
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-semibold text-charcoal">
                Step-by-Step Transit Options
              </h4>
              <div className="space-y-3.5">
                {activeTab.steps.map((step, index) => (
                  <div
                    key={step.mode}
                    className="rounded-xl border border-border-warm bg-surface p-5 flex items-start gap-4"
                  >
                    <span className="w-7 h-7 rounded-full bg-saffron-soft border border-saffron/25 text-saffron text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <div>
                      <p className="font-serif font-semibold text-base text-charcoal">
                        {step.mode}
                      </p>
                      <p className="text-sm text-muted mt-1 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mountain Road Conditions & Pilgrim Tip */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-parchment border border-border-warm p-5">
                <div className="flex items-center gap-2 text-charcoal font-serif font-semibold text-base mb-2">
                  <Mountain className="w-4 h-4 text-deodar" aria-hidden="true" />
                  <span>Mountain Road Conditions</span>
                </div>
                <p className="text-sm text-muted leading-relaxed">{activeTab.roadConditions}</p>
              </div>

              <div className="rounded-xl bg-saffron-soft/70 border border-saffron/20 p-5">
                <div className="flex items-center gap-2 text-charcoal font-serif font-semibold text-base mb-2">
                  <CheckCircle2 className="w-4 h-4 text-saffron" aria-hidden="true" />
                  <span>Practical Pilgrim Tip</span>
                </div>
                <p className="text-sm text-muted leading-relaxed">{activeTab.tip}</p>
              </div>
            </div>

            {/* High-Trust Embedded CTA Card to kainchidhamcabs.com */}
            <div className="rounded-2xl bg-charcoal text-parchment p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-xl">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Verified Kumaon Mountain Drivers • Fixed Transparent Fares</span>
                </span>
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                  Need a reliable hill taxi from Kathgodam, Pantnagar, or Delhi?
                </h4>
                <p className="text-sm text-parchment/80 leading-relaxed">
                  Check point-to-point sedan, Ertiga, and Innova Crysta fares with local hill
                  drivers who know Bhowali bypasses and temple drop-off points.
                </p>
              </div>
              <a
                href={SITE_META.partnerLinks.cabs}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-saffron text-white font-medium text-sm hover:bg-saffron/90 transition-colors"
              >
                <span>View Verified Kathgodam &amp; Delhi Taxi Fares →</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Highway & Parking Advisory Note */}
        <section className="rounded-xl bg-surface border border-border-warm p-5 sm:p-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-sm text-muted leading-relaxed">
            <strong className="text-charcoal font-medium">Hill Driving &amp; Parking Note:</strong>{' '}
            Standard plains ride-hailing apps do not service the Kumaon hills. If self-driving on
            weekends or Tuesdays, keep an extra 45-minute buffer between Bhowali and Kainchi Dham
            and obey local traffic police parking markers strictly.
          </div>
        </section>
      </div>
    </>
  );
}
