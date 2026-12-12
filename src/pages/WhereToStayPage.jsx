import {
  ShieldAlert,
  BedDouble,
  MapPin,
  Clock,
  ArrowUpRight,
  CheckCircle2,
  Trees,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { SITE_META } from '../data/siteData';

const STAY_HUBS = [
  {
    name: 'Bhowali',
    distance: '8 km from Ashram',
    driveTime: '15 – 25 mins',
    bestFor: 'Budget stays, families & early-morning darshan',
    vibe: 'Quiet Kumaon hill junction surrounded by pine forests and fruit orchards.',
    highlights: [
      'Closest town with reliable ATMs, pharmacies, and simple vegetarian eateries',
      'Easiest early-morning departure to reach the ashram before 7:00 AM',
      'Direct road hub connecting Kainchi Dham, Nainital, Bhimtal, and Almora',
    ],
    priceRange: '₹1,400 – ₹4,000 / night',
  },
  {
    name: 'Bhimtal',
    distance: '18 km from Ashram',
    driveTime: '40 – 45 mins',
    bestFor: 'Serene lakefront resorts, homestays & unhurried retreats',
    vibe: 'Open, tranquil lake valley with noticeably less traffic than Nainital Mall Road.',
    highlights: [
      'Wide selection of peaceful boutique homestays and lake-view family properties',
      'Easy car parking and clean mountain air ideal for 2–3 night spiritual stays',
      'Smooth drive via Bhimtal–Bhowali road avoiding steep Nainital town bottlenecks',
    ],
    priceRange: '₹2,500 – ₹7,500 / night',
  },
  {
    name: 'Mehragaon & Nainital',
    distance: '14 – 17 km from Ashram',
    driveTime: '35 – 50 mins',
    bestFor: 'Heritage hotels, family sightseeing & full dining options',
    vibe: 'Mehragaon offers leafy hillside cottages just below Bhowali; Nainital offers iconic lake town amenities.',
    highlights: [
      'Broadest range of hotels from comfortable guesthouses to heritage resorts',
      'Great for families combining Kainchi darshan with Naina Devi Temple & Naini Lake',
      'Keep extra buffer time when exiting Nainital on summer weekends (May–June)',
    ],
    priceRange: '₹2,200 – ₹9,000+ / night',
  },
];

export default function WhereToStayPage() {
  return (
    <>
      <PageMeta
        title="Where to Stay Near Kainchi Dham — Ashram Rules vs Bhowali, Bhimtal & Nainital"
        description="Honest breakdown of Kainchi Dham Ashram stay rules (no online booking exists) and comparison of the best nearby stay hubs: Bhowali (8 km), Bhimtal (18 km), and Mehragaon/Nainital (17 km)."
        path="/where-to-stay"
      />

      {/* Header */}
      <header className="bg-surface border-b border-border-warm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Accommodation Clarity
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal mt-2 leading-tight">
            Ashram Stay Rules vs. Nearby Hotels &amp; Homestays
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Clear, honest guidance so you never fall for fake ashram booking sites—and choose the
            calmest nearby Kumaon valley base for your visit.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Honest Ashram Stay Breakdown */}
        <section
          aria-labelledby="ashram-stay-rules-heading"
          className="rounded-2xl bg-surface border border-saffron/30 p-6 sm:p-8 shadow-subtle"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-saffron-soft border border-saffron/25 flex items-center justify-center text-saffron shrink-0 mt-0.5">
              <ShieldAlert className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-3">
              <span className="editorial-badge-saffron">Important Clarity for Devotees</span>
              <h2
                id="ashram-stay-rules-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
              >
                Can You Stay Inside Kainchi Dham Ashram?
              </h2>
              <p className="text-sm sm:text-base text-muted leading-relaxed">
                <strong className="text-charcoal font-semibold">
                  No online booking exists for Kainchi Dham Ashram rooms.
                </strong>{' '}
                The ashram maintains only a very small number of simple rooms inside the premises,
                intended strictly for serious, long-standing devotees who observe the ashram’s
                morning and evening routine.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl bg-parchment border border-border-warm p-4 text-sm">
                  <p className="font-serif font-semibold text-charcoal mb-1.5">
                    How Ashram Permission Works
                  </p>
                  <p className="text-muted leading-relaxed">
                    Permission requires a formal{' '}
                    <strong className="text-charcoal font-medium">prior written request</strong>{' '}
                    addressed to the Ashram Manager well in advance (often accompanied by a
                    reference from an existing devotee). Walk-in rooms are almost never available,
                    and stays are typically limited to 1–3 days.
                  </p>
                </div>

                <div className="rounded-xl bg-saffron-soft/70 border border-saffron/20 p-4 text-sm">
                  <p className="font-serif font-semibold text-saffron mb-1.5">
                    Beware of Fake Booking Portals
                  </p>
                  <p className="text-muted leading-relaxed">
                    Do not transfer UPI or advance deposits to websites, WhatsApp numbers, or
                    listing portals claiming to book "Official Kainchi Dham Ashram Rooms". Always
                    book a verified hotel or homestay in nearby Bhowali, Bhimtal, or Nainital
                    instead.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Nearby Stay Hubs Comparison Table + Cards */}
        <section aria-labelledby="nearby-hubs-heading" className="space-y-8">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-deodar">
              Recommended Bases
            </span>
            <h2
              id="nearby-hubs-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1.5"
            >
              Best Nearby Stay Hubs Around Kainchi Dham
            </h2>
            <p className="text-sm sm:text-base text-muted mt-2 max-w-2xl">
              Because Kainchi Village itself has very limited highway lodging and minimal parking,
              95% of pilgrims stay in one of these three serene Kumaon hubs:
            </p>
          </div>

          {/* Quick Comparison Table */}
          <div className="editorial-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-parchment border-b border-border-warm text-xs uppercase tracking-wider text-muted">
                    <th className="py-3.5 px-5 font-semibold">Stay Hub</th>
                    <th className="py-3.5 px-5 font-semibold">Distance</th>
                    <th className="py-3.5 px-5 font-semibold">Drive Time</th>
                    <th className="py-3.5 px-5 font-semibold">Ideal For</th>
                    <th className="py-3.5 px-5 font-semibold">Typical Tariff</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-warm">
                  {STAY_HUBS.map((hub) => (
                    <tr key={hub.name} className="hover:bg-parchment/50 transition-colors">
                      <td className="py-4 px-5 font-serif font-semibold text-charcoal">
                        {hub.name}
                      </td>
                      <td className="py-4 px-5 text-charcoal font-medium">{hub.distance}</td>
                      <td className="py-4 px-5 text-muted">{hub.driveTime}</td>
                      <td className="py-4 px-5 text-muted">{hub.bestFor}</td>
                      <td className="py-4 px-5 text-deodar font-medium whitespace-nowrap">
                        {hub.priceRange}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Detailed Hub Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STAY_HUBS.map((hub) => (
              <article key={hub.name} className="editorial-card p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-saffron bg-saffron-soft border border-saffron/20 rounded-full px-2.5 py-0.5">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      <span>{hub.distance}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span>{hub.driveTime}</span>
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-charcoal">{hub.name}</h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{hub.vibe}</p>

                  <ul className="mt-4 pt-4 border-t border-border-warm space-y-2.5">
                    {hub.highlights.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-muted">
                        <CheckCircle2
                          className="w-4 h-4 text-deodar shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-border-warm flex items-center justify-between text-xs">
                  <span className="text-muted">Indicative range</span>
                  <span className="font-semibold text-charcoal">{hub.priceRange}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Direct CTA Card to staynearkainchidham.com */}
        <section className="rounded-2xl bg-charcoal text-parchment p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-card">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <Trees className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Peaceful, Clean &amp; Family-Friendly Properties</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Looking for quiet, vetted stays near Kainchi Dham?
            </h2>
            <p className="text-sm text-parchment/80 leading-relaxed">
              Explore handpicked hotels, pine-valley cottages, and family homestays across Bhowali,
              Bhimtal, Mehragaon, and Nainital—filtered by real driving distance to the ashram gate
              and parking availability.
            </p>
          </div>
          <a
            href={SITE_META.partnerLinks.stays}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-saffron text-white font-medium text-sm hover:bg-saffron/90 transition-colors"
          >
            <BedDouble className="w-4 h-4" aria-hidden="true" />
            <span>Browse Vetted Stays Near Kainchi Dham →</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </>
  );
}
