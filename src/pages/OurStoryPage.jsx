import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { BRAND } from '../data/brand';

export default function OurStoryPage() {
  return (
    <>
      <PageMeta
        title="Our Story"
        description="Learn the philosophy behind Kainchi Dham (kainchidhamtemple.com): an independent Indian devotional house inspired by Himalayan simplicity, natural materials, and timeless craftsmanship."
        path="/our-story"
      />

      {/* Editorial Header */}
      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 text-center">
          <p className="eyebrow">Our Story</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-earth mt-3 leading-[1.12]">
            Inspired by Faith. Rooted in Simplicity.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-earth-muted max-w-2xl mx-auto leading-relaxed">
            Why we founded an independent Indian devotional house devoted to honest materials,
            quiet dignity, and objects made to be lived with for years.
          </p>
        </div>
      </header>

      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24 space-y-24">
        {/* Chapter 1 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <img
              src="/images/hero-himalaya.jpg"
              alt="Misty Kumaon Himalayan pine ridges in early morning light"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-5">
            <p className="eyebrow">01 • The Inspiration</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-earth leading-tight">
              Stillness Carried Home from the Hills
            </h2>
            <p className="text-sm sm:text-base text-earth-muted leading-[1.85]">
              Anyone who has spent an early morning in the Kumaon hills of Uttarakhand remembers
              the feeling long after returning to the city: crisp air smelling of deodar cedar,
              quiet mountain paths, and an unhurried devotion that asks for nothing loud or ornate.
            </p>
            <p className="text-sm sm:text-base text-earth-muted leading-[1.85]">
              <strong className="text-earth font-medium">Kainchi Dham (kainchidhamtemple.com)</strong>{' '}
              was created as an independent devotional commerce brand inspired by that spirit—offering
              meaningful, tactile essentials that bring a measure of quiet remembrance into daily
              home life.
            </p>
          </div>
        </section>

        {/* Chapter 2 */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-5">
            <p className="eyebrow">02 • Craftsmanship &amp; Restraint</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-earth leading-tight">
              Natural Materials Over Synthetic Ornament
            </h2>
            <p className="text-sm sm:text-base text-earth-muted leading-[1.85]">
              We believe objects used in personal prayer deserve care and permanence. Rather than
              factory-moulded plastics or artificial glazes, every piece in our collection is
              developed alongside independent Indian artisan clusters:
            </p>
            <ul className="space-y-2.5 text-sm text-earth-muted pt-1">
              <li className="flex gap-3">
                <span className="text-gold font-serif text-lg leading-none">—</span>
                <span>Seasoned Tulsi wood and natural five-mukhi Rudraksha beads, knotted by hand.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-serif text-lg leading-none">—</span>
                <span>Undyed handspun khadi cotton and pure Himalayan wool woven in small runs.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-serif text-lg leading-none">—</span>
                <span>Heavy solid sand-cast brass finished in a calm matte patina that ages gracefully.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-gold font-serif text-lg leading-none">—</span>
                <span>Linen-bound devotional editions printed on glare-free archival cream paper.</span>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <img
              src="/images/story-packaging.jpg"
              alt="Unbleached handmade cotton-paper packaging and folded natural wool"
              className="w-full aspect-[16/10] object-cover"
            />
          </div>
        </section>

        {/* Chapter 3: Independent Transparency */}
        <section className="max-w-3xl mx-auto bg-white border border-hairline p-8 sm:p-12 space-y-5">
          <p className="eyebrow">03 • Transparency &amp; Integrity</p>
          <h2 className="font-serif text-3xl text-earth">An Independent Commercial House</h2>
          <p className="text-sm sm:text-base text-earth-muted leading-[1.85]">
            {BRAND.disclaimerFull}
          </p>
          <p className="text-sm text-earth-muted leading-[1.85]">
            We never claim spiritual endorsement, never label independent craft merchandise as
            temple-origin, and never accept religious donations or sell temple bookings.
          </p>

          <div className="pt-4">
            <Link to="/shop" className="btn-primary">
              <span>Explore Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </article>
    </>
  );
}
