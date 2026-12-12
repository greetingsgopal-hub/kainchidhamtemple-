import { useState } from 'react';
import {
  Compass,
  MapPin,
  Clock,
  ArrowUpRight,
  Mountain,
  CalendarDays,
  CheckCircle2,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { SITE_META } from '../data/siteData';

const CIRCUIT_TEMPLES = [
  {
    name: 'Kainchi Dham (Neem Karoli Baba Ashram)',
    location: 'Kshipra Valley, NH-109',
    highlight: 'Hanuman Ji sanctum consecrated in 1964; heart of the Kumaon pilgrimage.',
  },
  {
    name: 'Chitai Golu Devta Temple',
    location: 'Almora (55 km from Kainchi)',
    highlight:
      'Revered Kumaoni Temple of Justice famous for thousands of brass bells and handwritten prayers.',
  },
  {
    name: 'Kasar Devi Temple',
    location: 'Crank’s Ridge, Almora (58 km from Kainchi)',
    highlight:
      '2nd-century hilltop Shakti shrine situated along Earth’s Van Allen geomagnetic belt; meditated at by Swami Vivekananda.',
  },
  {
    name: 'Jageshwar Dham',
    location: 'Jataganga Valley (85 km from Kainchi)',
    highlight:
      'Ancient deodar-forest complex of 124 stone temples dedicated to Lord Shiva (Nagesha Jyotirlinga tradition).',
  },
];

const ITINERARIES = {
  twoDay: {
    id: 'twoDay',
    title: '2-Day Kainchi Dham & Almora Sacred Circuit',
    subtitle: 'Ideal for a calm weekend yatra starting and ending at Kathgodam Railway Station.',
    totalDrive: '~195 km round trip from Kathgodam',
    days: [
      {
        day: 'Day 1',
        heading: 'Kathgodam → Kainchi Dham Darshan → Almora / Kasar Devi',
        nightHalt: 'Overnight near Kasar Devi Ridge or Almora (or Bhowali for relaxed return)',
        schedule: [
          {
            time: '6:30 AM – 8:30 AM',
            activity: 'Drive from Kathgodam (38 km) to Kainchi Dham for calm morning darshan',
            note: 'Deposit footwear & mobile outside gate; sit quietly for Hanuman Chalisa.',
          },
          {
            time: '10:00 AM – 12:30 PM',
            activity: 'Scenic Kosi valley drive from Kainchi Dham to Almora (48 km)',
            note: 'Stop for simple Kumaoni tea or breakfast near Khairna / Garam Pani.',
          },
          {
            time: '2:30 PM – 4:00 PM',
            activity: 'Darshan at Chitai Golu Devta Temple (9 km from Almora)',
            note: 'Quiet cedar-forested courtyard; devotees tie brass bells and offer written petitions.',
          },
          {
            time: '4:45 PM – 6:15 PM',
            activity: 'Sunset meditation at Kasar Devi Temple (Crank’s Ridge)',
            note: 'Panoramic Himalayan views of Nanda Devi & Trishul on clear days.',
          },
        ],
      },
      {
        day: 'Day 2',
        heading: 'Kasar Devi → Bhimtal / Nainital Lakes → Kathgodam Drop',
        nightHalt: 'Evening train departure from Kathgodam (e.g., Shatabdi / Ranikhet Express)',
        schedule: [
          {
            time: '7:30 AM – 9:30 AM',
            activity: 'Unhurried morning walk along Kasar Devi pine ridge & breakfast',
            note: 'Enjoy calm mountain stillness before descending back toward Bhowali.',
          },
          {
            time: '11:30 AM – 1:30 PM',
            activity: 'Optional second brief darshan at Kainchi Dham or Ghorakhal Golu Devta (Bhowali)',
            note: 'Ghorakhal Temple sits just 3 km above Bhowali with sweeping valley views.',
          },
          {
            time: '2:00 PM – 4:00 PM',
            activity: 'Lunch by Bhimtal Lake & gentle descent to Kathgodam Station (22 km)',
            note: 'Reach station 45 minutes prior to evening train departure.',
          },
        ],
      },
    ],
  },
  threeDay: {
    id: 'threeDay',
    title: '3-Day Complete Kumaon Spiritual Circuit (with Jageshwar Dham)',
    subtitle:
      'A deeply restorative pilgrimage weaving together Kainchi Dham, Chitai Golu Devta, Kasar Devi, and the ancient deodar forests of Jageshwar Dham.',
    totalDrive: '~260 km round trip from Kathgodam',
    days: [
      {
        day: 'Day 1',
        heading: 'Kathgodam → Kainchi Dham Darshan → Bhowali / Bhimtal Rest',
        nightHalt: 'Overnight in Bhowali (8 km) or Bhimtal (18 km)',
        schedule: [
          {
            time: 'Morning',
            activity: 'Arrive at Kathgodam or Pantnagar & ascend into the Kumaon hills',
            note: 'Check into your Bhowali or Bhimtal stay to freshen up.',
          },
          {
            time: '3:30 PM – 6:30 PM',
            activity: 'Unhurried afternoon darshan & Evening Aarti at Kainchi Dham',
            note: 'Evening aarti by the Kshipra stream offers a deeply peaceful atmosphere.',
          },
        ],
      },
      {
        day: 'Day 2',
        heading: 'Bhowali → Chitai Golu Devta → Jageshwar Dham → Kasar Devi',
        nightHalt: 'Overnight near Kasar Devi / Almora or Jageshwar Valley',
        schedule: [
          {
            time: '7:30 AM – 10:30 AM',
            activity: 'Drive via Khairna & Almora to Chitai Golu Devta Temple (~55 km)',
            note: 'Morning light through pine hills makes this one of Kumaon’s prettiest drives.',
          },
          {
            time: '11:30 AM – 2:30 PM',
            activity: 'Proceed 28 km through dense cedar forests to Jageshwar Dham',
            note: 'Explore the 124 stone temples (9th–13th century), Mrityunjaya Mahadev, and Dandeshwar shrine along the Jataganga stream.',
          },
          {
            time: '4:30 PM – 6:00 PM',
            activity: 'Return to Kasar Devi Ridge for sunset darshan & quiet reflection',
            note: 'Rest comfortably near Crank’s Ridge with crisp mountain air.',
          },
        ],
      },
      {
        day: 'Day 3',
        heading: 'Kasar Devi Morning → Kainchi Dham Final Darshan → Kathgodam',
        nightHalt: 'Departure via Kathgodam Railway Station or Pantnagar Airport',
        schedule: [
          {
            time: '7:00 AM – 8:30 AM',
            activity: 'Morning silence at Kasar Devi Temple & hearty breakfast',
            note: 'Clear autumn and spring mornings reveal snow-capped Himalayan peaks.',
          },
          {
            time: '10:30 AM – 12:00 PM',
            activity: 'Stop at Kainchi Dham (or Naina Devi Temple, Nainital) en route down',
            note: 'Pick up fresh local Kumaon fruit preserves or bal mithai in Almora/Bhowali.',
          },
          {
            time: '1:30 PM – 3:30 PM',
            activity: 'Descend smoothly to Kathgodam Station or Pantnagar Airport',
            note: 'Allow an extra 45-minute buffer during summer weekends.',
          },
        ],
      },
    ],
  },
};

export default function KumaonCircuitPage() {
  const [selectedPlan, setSelectedPlan] = useState('twoDay');
  const activePlan = ITINERARIES[selectedPlan];

  return (
    <>
      <PageMeta
        title="Kumaon Spiritual Circuit — 2-Day & 3-Day Kainchi Dham, Kasar Devi & Jageshwar Itineraries"
        description="Structured 2-day and 3-day Kumaon temple circuit itineraries combining Kainchi Dham with Chitai Golu Devta Temple, Kasar Devi (Almora), and Jageshwar Dham."
        path="/kumaon-circuit"
      />

      {/* Header */}
      <header className="bg-surface border-b border-border-warm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Extended Pilgrimage
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal mt-2 leading-tight">
            Kumaon Spiritual Circuit Itineraries
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
            Turn your darshan at Kainchi Dham into a tranquil 2-day or 3-day Himalayan pilgrimage
            linking Maharaj-ji’s ashram with Chitai Golu Devta, Kasar Devi, and Jageshwar Dham.
          </p>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
        {/* Four Sacred Stops Overview */}
        <section aria-labelledby="four-shrines-heading">
          <div className="mb-6">
            <span className="text-xs font-semibold uppercase tracking-widest text-deodar">
              The Sacred Quartet
            </span>
            <h2
              id="four-shrines-heading"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mt-1"
            >
              Four Shrines Connected by One Scenic Mountain Corridor
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CIRCUIT_TEMPLES.map((temple, i) => (
              <div key={temple.name} className="editorial-card p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-saffron bg-saffron-soft border border-saffron/20 rounded-full px-2.5 py-0.5">
                    Stop 0{i + 1}
                  </span>
                  <Mountain className="w-4 h-4 text-muted" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-base font-semibold text-charcoal leading-snug">
                  {temple.name}
                </h3>
                <p className="text-xs text-deodar font-medium mt-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  <span>{temple.location}</span>
                </p>
                <p className="text-xs sm:text-sm text-muted mt-2.5 leading-relaxed">
                  {temple.highlight}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive 2-Day vs 3-Day Toggle */}
        <section aria-labelledby="itinerary-planner-heading" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2
                id="itinerary-planner-heading"
                className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
              >
                Day-by-Day Spiritual Itineraries
              </h2>
              <p className="text-sm text-muted mt-1">
                Choose a pace that fits your train or flight window from Kathgodam / Pantnagar.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Kumaon spiritual itinerary duration"
              className="inline-flex rounded-xl bg-surface border border-border-warm p-1 shadow-subtle w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlan === 'twoDay'}
                onClick={() => setSelectedPlan('twoDay')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPlan === 'twoDay'
                    ? 'bg-saffron text-white shadow-subtle'
                    : 'text-muted hover:text-charcoal'
                }`}
              >
                <CalendarDays className="w-4 h-4" aria-hidden="true" />
                <span>2-Day Itinerary</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedPlan === 'threeDay'}
                onClick={() => setSelectedPlan('threeDay')}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPlan === 'threeDay'
                    ? 'bg-saffron text-white shadow-subtle'
                    : 'text-muted hover:text-charcoal'
                }`}
              >
                <CalendarDays className="w-4 h-4" aria-hidden="true" />
                <span>3-Day Complete Circuit</span>
              </button>
            </div>
          </div>

          {/* Active Plan Details */}
          <div className="editorial-card p-6 sm:p-8 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 border-b border-border-warm">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-charcoal">
                  {activePlan.title}
                </h3>
                <p className="text-sm text-muted mt-1">{activePlan.subtitle}</p>
              </div>
              <span className="editorial-badge-deodar w-fit">{activePlan.totalDrive}</span>
            </div>

            <div className="space-y-8">
              {activePlan.days.map((dayObj) => (
                <div
                  key={dayObj.day}
                  className="rounded-xl border border-border-warm bg-parchment/60 p-5 sm:p-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 mb-4 border-b border-border-warm">
                    <div className="flex items-center gap-2.5">
                      <span className="px-2.5 py-1 rounded-md bg-saffron text-white text-xs font-semibold">
                        {dayObj.day}
                      </span>
                      <h4 className="font-serif text-lg font-semibold text-charcoal">
                        {dayObj.heading}
                      </h4>
                    </div>
                  </div>

                  <ol className="space-y-4">
                    {dayObj.schedule.map((slot) => (
                      <li key={slot.activity} className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron sm:w-40 shrink-0 pt-0.5">
                          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{slot.time}</span>
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-charcoal">{slot.activity}</p>
                          <p className="text-xs sm:text-sm text-muted mt-0.5 leading-relaxed">
                            {slot.note}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>

                  <div className="mt-5 pt-3.5 border-t border-border-warm flex items-center gap-2 text-xs text-deodar font-medium">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Night Halt / Logistics: {dayObj.nightHalt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Card linking to kainchidhamtrips.com */}
        <section className="rounded-2xl bg-charcoal text-parchment p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-card">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Private, Senior-Friendly &amp; Unhurried Kumaon Yatras</span>
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Want a calm, customized Kumaon spiritual circuit?
            </h2>
            <p className="text-sm text-parchment/80 leading-relaxed">
              Plan an end-to-end itinerary with Kathgodam or Delhi pickup, handpicked quiet stays,
              and respectful local drivers covering Kainchi Dham, Chitai Golu Devta, Kasar Devi,
              and Jageshwar Dham.
            </p>
          </div>
          <a
            href={SITE_META.partnerLinks.trips}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-saffron text-white font-medium text-sm hover:bg-saffron/90 transition-colors"
          >
            <span>Customize a Kumaon Spiritual Tour →</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>
      </div>
    </>
  );
}
