import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, Sparkles } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import CrossDomainStrip from '../components/CrossDomainStrip';

const COMPLEX_SHRINES = [
  {
    name: 'Shri Hanuman Ji Main Mandir',
    detail:
      'Consecrated on June 15, 1964, this sanctum forms the spiritual heart of the ashram. Devotees offer simple prasad and sit quietly reciting the Hanuman Chalisa in the courtyard.',
  },
  {
    name: 'Maharaj-ji’s Kutia & Takht',
    detail:
      'The modest room and wooden bed (takht) where Neem Karoli Baba rested and met devotees while staying in the Kumaon hills during the summer months.',
  },
  {
    name: 'Maa Vaishno Devi & Maa Durga Shrines',
    detail:
      'Dedicated to the Divine Mother, reflecting Maharaj-ji’s deep reverence for Shakti and the harmony of Vaishnava, Shaiva, and Shakta traditions.',
  },
  {
    name: 'Shri Radha-Krishna & Vindhyavasini Devi Mandirs',
    detail:
      'Peaceful side sanctums nestled along the hillside terrace overlooking the flowing Kshipra stream.',
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageMeta
        title="History of Kainchi Dham & Neem Karoli Baba (1964 Ashram)"
        description="Explore the sacred history of Shri Neem Karoli Baba Ashram at Kainchi Dham: Maharaj-ji’s 1962 arrival, the June 15, 1964 Prana Pratishtha of Hanuman Ji, global seekers, and shrines inside the complex."
        path="/history"
      />

      {/* Editorial Header */}
      <header className="bg-surface border-b border-border-warm">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <span className="text-xs font-semibold uppercase tracking-widest text-saffron">
            Heritage &amp; Lineage
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal mt-2 leading-tight">
            Neem Karoli Baba &amp; The 1964 Ashram at Kainchi
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            How a quiet bend along the Kshipra river in Uttarakhand became a timeless sanctuary of
            devotion, simplicity, and unconditional grace.
          </p>
        </div>
      </header>

      {/* Long-form Editorial Body */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="space-y-12 text-[16px] sm:text-[17px] text-charcoal/90 leading-[1.8]">
          {/* Section 1 */}
          <section aria-labelledby="arrival-1962" className="space-y-4">
            <h2
              id="arrival-1962"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
            >
              1. The Arrival of Maharaj-ji at Kainchi (1962)
            </h2>
            <p className="text-muted">
              Long before the ashram walls rose beside the Bhowali–Almora road, the valley was
              known locally as <strong className="text-charcoal font-medium">Kainchi</strong>—the
              Hindi word for scissors—named after two sharp, scissor-like hairpin bends carved by
              the mountain highway above the Kshipra river.
            </p>
            <p className="text-muted">
              In <strong className="text-charcoal font-medium">1962</strong>, Shri Neem Karoli Baba
              (affectionately called <em>Maharaj-ji</em>), accompanied by his close devotee Purna
              Nand Tiwari, paused along this quiet hillside. Maharaj-ji recognized the ground as an
              ancient seat of spiritual tapasya where earlier Kumaoni saints—including Sombari
              Maharaj and Sadhu Premi Baba—had performed sacred fire rituals (yajnas) decades
              earlier.
            </p>

            <blockquote className="my-8 pl-6 border-l-2 border-saffron py-1">
              <p className="font-serif italic text-xl sm:text-2xl text-charcoal leading-relaxed">
                “Love everyone, serve everyone, remember God, and tell the truth.”
              </p>
              <footer className="mt-2 text-xs font-sans uppercase tracking-wider text-muted">
                — Core teaching remembered by devotees of Shri Neem Karoli Baba
              </footer>
            </blockquote>

            <p className="text-muted">
              At Maharaj-ji’s quiet suggestion, a modest raised platform (<em>chabutra</em>) was
              built around the exact spot of the earlier yajna kund. Soon, local families and hill
              villagers gathered to clear the wooded slope and raise a simple, whitewashed Hanuman
              sanctuary cradled between steep pine-clad ridges.
            </p>
          </section>

          {/* Section 2 */}
          <section
            aria-labelledby="prana-pratishtha-1964"
            className="space-y-4 pt-8 border-t border-border-warm"
          >
            <h2
              id="prana-pratishtha-1964"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
            >
              2. The June 15, 1964 Prana Pratishtha of Hanuman Ji
            </h2>
            <p className="text-muted">
              On <strong className="text-charcoal font-medium">June 15, 1964</strong>, the
              consecration (<em>Prana Pratishtha</em>) of the main idol of Lord Hanuman took place
              at Kainchi Dham. Devotees recall that Maharaj-ji personally oversaw the feeding of
              every guest—saints, local farmers, children, and travellers alike—ensuring that
              abundant prasad of <em>malpua</em> and simple sattvic food reached every hand.
            </p>
            <p className="text-muted">
              From that day onward, <strong className="text-charcoal font-medium">June 15</strong>{' '}
              has been observed every year as the Ashram’s Foundation Day (<em>Pratishtha Diwas</em>
              ), marked by one of Uttarakhand’s largest devotional <em>Bhandaras</em> (community
              feasts), drawing hundreds of thousands of pilgrims into the narrow valley.
            </p>
          </section>

          {/* Section 3 */}
          <section
            aria-labelledby="global-seekers"
            className="space-y-4 pt-8 border-t border-border-warm"
          >
            <h2
              id="global-seekers"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
            >
              3. Why Global Seekers Visit Kainchi Dham
            </h2>
            <p className="text-muted">
              During the late 1960s and early 1970s, a wave of Western spiritual seekers found
              their way to Kainchi Dham. Most notably, Harvard psychologist Richard Alpert—later
              known around the world as <strong className="text-charcoal font-medium">Ram Dass</strong>
              —met Maharaj-ji in 1967 and wrote <em>Be Here Now</em>, introducing generations of
              readers to Neem Karoli Baba’s disarming humour, blanket-wrapped humility, and
              spontaneous compassion. Epidemiologist{' '}
              <strong className="text-charcoal font-medium">Dr. Larry Brilliant</strong>, who later
              helped lead the WHO smallpox eradication campaign, also credited Maharaj-ji’s
              encouragement for his public health service.
            </p>
            <p className="text-muted">
              In <strong className="text-charcoal font-medium">1974</strong>, a nineteen-year-old{' '}
              <strong className="text-charcoal font-medium">Steve Jobs</strong> travelled to India
              hoping to meet Maharaj-ji; though Baba had left his physical body in Vrindavan in
              September 1973, Jobs spent time in the quiet hills around Kainchi, an experience he
              later credited with sharpening his clarity and intuition. Decades later, on Jobs’s
              advice during a difficult crossroads,{' '}
              <strong className="text-charcoal font-medium">Mark Zuckerberg</strong> visited Kainchi
              Dham in 2008 to reflect and reconnect with purpose.
            </p>

            <blockquote className="my-8 p-6 rounded-xl bg-saffron-soft/70 border border-saffron/20">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-saffron mb-2">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>A Quiet Reminder for Modern Visitors</span>
              </div>
              <p className="font-serif italic text-lg sm:text-xl text-charcoal leading-relaxed">
                “Kainchi Dham is not a monument to fame—it is a living sanctuary of stillness.
                Maharaj-ji avoided grand titles, kept no personal possessions, and welcomed the
                village shepherd and the global traveller with the exact same warmth.”
              </p>
            </blockquote>
          </section>

          {/* Section 4 */}
          <section
            aria-labelledby="key-temples"
            className="space-y-5 pt-8 border-t border-border-warm"
          >
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-deodar">
              <Landmark className="w-4 h-4" aria-hidden="true" />
              <span>Inside the Ashram Complex</span>
            </div>
            <h2
              id="key-temples"
              className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal"
            >
              4. Key Shrines Inside Kainchi Dham
            </h2>
            <p className="text-muted">
              Once you cross the stone bridge over the Kshipra stream and step past the main archway,
              the noise of the highway softens into the sound of flowing water and quiet chanting.
              The complex comprises several serene white-marble shrines arranged along terraced
              courtyards:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {COMPLEX_SHRINES.map((shrine) => (
                <div key={shrine.name} className="editorial-card p-5">
                  <h3 className="font-serif text-lg font-semibold text-charcoal">{shrine.name}</h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">{shrine.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Next Step Navigation */}
          <div className="pt-8 border-t border-border-warm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted font-medium">Next Step</p>
              <p className="font-serif text-lg font-semibold text-charcoal">
                Check seasonal aarti timings &amp; temple etiquette
              </p>
            </div>
            <Link
              to="/darshan-guide"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-saffron text-white text-sm font-medium hover:bg-saffron/90 transition-colors"
            >
              <span>Open Darshan Guide</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <CrossDomainStrip compact />
      </div>
    </>
  );
}
