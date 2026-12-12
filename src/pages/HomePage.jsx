import { Link } from 'react-router-dom';
import { ArrowRight, Truck, RotateCcw, ShieldCheck, Headphones } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/ProductCard';
import FaqAccordion from '../components/FaqAccordion';
import { BRAND } from '../data/brand';
import { COLLECTIONS, PRODUCTS, getProductsByCollection } from '../data/catalog';
import { JOURNAL_ARTICLES } from '../data/journal';

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: BRAND.name,
  url: BRAND.domain,
  description: BRAND.disclaimerFull,
  contactPoint: {
    '@type': 'ContactPoint',
    email: BRAND.contact.email,
    contactType: 'customer service',
  },
};

export default function HomePage() {
  // Only display collections that contain actual products
  const activeCollections = COLLECTIONS.filter(
    (col) => getProductsByCollection(col.slug).length > 0
  );
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <>
      <PageMeta
        title="Devotion, Carried With You"
        description="Discover meaningful devotional essentials inspired by the spiritual heritage of Kainchi Dham—hand-knotted malas, handspun khadi clothing, Himalayan wool blankets, spiritual books, and brass crafts."
        path="/"
        structuredData={ORG_SCHEMA}
      />

      {/* SECTION 2 — HERO */}
      <section className="relative min-h-[78vh] sm:min-h-[84vh] flex items-end sm:items-center overflow-hidden bg-earth">
        <img
          src="/images/hero-himalaya.jpg"
          alt="Mist-draped Kumaon Himalayan pine and deodar cedar ridges at dawn"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Restrained atmospheric scrim for high contrast typography */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-earth/85 via-earth/40 to-earth/25 sm:bg-gradient-to-r sm:from-earth/80 sm:via-earth/45 sm:to-transparent"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-24">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.26em] text-ivory/80 mb-5">
              Himalayan Devotional Heritage • Independent Craft House
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] font-medium text-white leading-[1.08] tracking-tight">
              Devotion,
              <br />
              Carried With You.
            </h1>
            <p className="mt-6 text-base sm:text-lg text-ivory/90 max-w-xl leading-relaxed font-light">
              Discover meaningful devotional essentials inspired by the spiritual heritage of
              Kainchi Dham.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-ivory text-earth text-xs font-medium uppercase tracking-[0.18em] hover:bg-saffron hover:text-white transition-colors duration-300"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link to="/our-story" className="btn-outline-light py-4 px-8">
                Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 — BRAND INTRODUCTION */}
      <section
        aria-labelledby="brand-intro-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="editorial-image-wrap aspect-[3/4]">
              <img
                src="/images/brand-craft.jpg"
                alt="Handwoven ivory wool blanket, Tulsi prayer mala, antique brass vessel, and deodar sprig in morning light"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 lg:pl-6 max-w-xl">
            <p className="eyebrow">The Brand Philosophy</p>
            <h2
              id="brand-intro-heading"
              className="font-serif text-3xl sm:text-5xl text-earth mt-3 leading-[1.14]"
            >
              Inspired by Faith. Rooted in Simplicity.
            </h2>
            <div className="w-12 h-[1px] bg-gold my-7" aria-hidden="true" />
            <div className="space-y-5 text-sm sm:text-base text-earth-muted leading-[1.8]">
              <p>
                Born from a deep admiration for the quiet stillness of the Kumaon hills and India’s
                living craft traditions, <strong className="text-earth font-medium">Kainchi Dham</strong>{' '}
                is an independent devotional house dedicated to creating honest, enduring objects
                for everyday remembrance.
              </p>
              <p>
                We work directly with skilled Indian weaver cooperatives, traditional beadmakers,
                bookbinders, and brass casters—choosing natural khadi cotton, warm Himalayan wool,
                seasoned Tulsi wood, and matte bell-metal brass over mass-produced ornament.
              </p>
              <p className="text-xs text-earth-muted/90 border-l-2 border-gold pl-4 py-0.5">
                {BRAND.disclaimerShort}
              </p>
            </div>

            <div className="mt-9">
              <Link
                to="/our-story"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-saffron hover:text-earth transition-colors"
              >
                <span>Read Our Story</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 — SHOP BY COLLECTION */}
      <section
        aria-labelledby="collections-heading"
        className="bg-ivory-deep/55 border-y border-hairline py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <p className="eyebrow">Curated Categories</p>
              <h2
                id="collections-heading"
                className="font-serif text-3xl sm:text-5xl text-earth mt-2.5 leading-tight"
              >
                Shop by Collection
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-earth hover:text-saffron transition-colors"
            >
              <span>All Collections</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {activeCollections.map((collection) => (
              <Link
                key={collection.slug}
                to={`/collections/${collection.slug}`}
                className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                <div className="editorial-image-wrap aspect-[3/4] mb-5">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    loading="lazy"
                    className="editorial-image"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl sm:text-[26px] text-earth group-hover:text-saffron transition-colors">
                    {collection.name}
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 text-earth-muted group-hover:text-saffron group-hover:translate-x-1 transition-all shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-sm text-earth-muted leading-relaxed">
                  {collection.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — FEATURED PRODUCTS */}
      <section
        aria-labelledby="featured-products-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="eyebrow">Signature Essentials</p>
            <h2
              id="featured-products-heading"
              className="font-serif text-3xl sm:text-5xl text-earth mt-2.5 leading-tight"
            >
              Thoughtfully Made Objects
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-earth hover:text-saffron transition-colors"
          >
            <span>Explore Full Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* SECTION 6 — BRAND STORY */}
      <section
        aria-labelledby="brand-story-heading"
        className="bg-earth text-ivory py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                Craft, Restraint &amp; Meaning
              </p>
              <h2
                id="brand-story-heading"
                className="font-serif text-3xl sm:text-5xl text-white leading-[1.14]"
              >
                Objects Chosen for Stillness, Not Spectacle
              </h2>
              <div className="space-y-4 text-sm sm:text-base text-ivory/80 leading-[1.8] font-light">
                <p>
                  Too often, devotional goods are rushed through factories—plastic beads, synthetic
                  dyes, and disposable packaging that diminish the quiet dignity of daily prayer.
                </p>
                <p>
                  Our curation begins with a single question: does this piece belong in a calm
                  morning ritual five years from now? Every mala is knotted by hand; every blanket
                  is woven in small runs from natural mountain wool; every parcel arrives wrapped in
                  unbleached cotton paper without excess plastic.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/15">
                <div>
                  <p className="font-serif text-2xl text-gold">Natural</p>
                  <p className="text-xs text-ivory/65 mt-1">
                    Pure wool, khadi cotton, seasoned wood &amp; brass
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-gold">Small-Batch</p>
                  <p className="text-xs text-ivory/65 mt-1">
                    Crafted with independent Indian artisan guilds
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-gold">Honest</p>
                  <p className="text-xs text-ivory/65 mt-1">
                    Clear materials, origin &amp; independent identity
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link to="/our-story" className="btn-outline-light">
                  Discover Our Ethos
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden bg-earth">
                <img
                  src="/images/story-packaging.jpg"
                  alt="Unbleached handmade cotton-paper gift box tied with muted deep saffron ribbon beside folded wool textile"
                  loading="lazy"
                  className="w-full h-full object-cover aspect-[16/10]"
                />
              </div>
              <p className="text-xs text-ivory/55 mt-3 tracking-wide">
                Every order is packed in unbleached handmade cotton paper and natural woven cord.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 — JOURNAL */}
      <section
        aria-labelledby="journal-heading"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 sm:py-28"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="eyebrow">The Editorial Journal</p>
            <h2
              id="journal-heading"
              className="font-serif text-3xl sm:text-5xl text-earth mt-2.5 leading-tight"
            >
              Reflections on Heritage &amp; Devotion
            </h2>
          </div>
          <Link
            to="/journal"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-earth hover:text-saffron transition-colors"
          >
            <span>Read All Essays</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {JOURNAL_ARTICLES.map((article) => (
            <article key={article.slug} className="group flex flex-col">
              <Link to={`/journal/${article.slug}`} className="block">
                <div className="editorial-image-wrap aspect-[4/3] mb-4">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="editorial-image"
                  />
                </div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-olive">
                  {article.category} • {article.readTime}
                </p>
                <h3 className="font-serif text-2xl text-earth leading-snug mt-2 group-hover:text-saffron transition-colors">
                  {article.title}
                </h3>
                <p className="mt-2.5 text-sm text-earth-muted leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 8 — TRUST & SERVICE */}
      <section
        aria-labelledby="trust-service-heading"
        className="bg-white border-t border-hairline py-20 sm:py-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="eyebrow">Service &amp; Transparency</p>
            <h2
              id="trust-service-heading"
              className="font-serif text-3xl sm:text-5xl text-earth mt-2.5 leading-tight"
            >
              Clarity at Every Step
            </h2>
            <p className="text-sm sm:text-base text-earth-muted mt-3 leading-relaxed">
              Trust begins with plain honesty—transparent pricing in INR, clear artisan origins,
              respectful packaging, and straightforward policies.
            </p>
          </div>

          {/* 4 Service Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-16 border-b border-hairline">
            <div className="space-y-3">
              <Truck className="w-5 h-5 text-saffron stroke-[1.5]" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-earth">Careful India Shipping</h3>
              <p className="text-sm text-earth-muted leading-relaxed">
                Dispatched within {BRAND.shipping.dispatchWindow} in protective cotton-paper
                packaging. Complimentary above ₹2,500.
              </p>
            </div>

            <div className="space-y-3">
              <RotateCcw className="w-5 h-5 text-saffron stroke-[1.5]" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-earth">7-Day Returns</h3>
              <p className="text-sm text-earth-muted leading-relaxed">
                Unused items in original packaging are eligible for straightforward return or
                replacement within 7 days of delivery.
              </p>
            </div>

            <div className="space-y-3">
              <ShieldCheck className="w-5 h-5 text-saffron stroke-[1.5]" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-earth">Payment Transparency</h3>
              <p className="text-sm text-earth-muted leading-relaxed">
                Online gateway (UPI &amp; Cards) integration is pending merchant activation. Submit
                order inquiries freely without upfront payment.
              </p>
            </div>

            <div className="space-y-3">
              <Headphones className="w-5 h-5 text-saffron stroke-[1.5]" aria-hidden="true" />
              <h3 className="font-serif text-2xl text-earth">Dedicated Support</h3>
              <p className="text-sm text-earth-muted leading-relaxed">
                Reach our team at {BRAND.contact.email} ({BRAND.contact.hours}) for sizing,
                gifting, or material inquiries.
              </p>
            </div>
          </div>

          {/* FAQs */}
          <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Frequently Asked</p>
              <h3 className="font-serif text-3xl text-earth mt-2 leading-tight">
                Questions &amp; Honest Answers
              </h3>
              <p className="text-sm text-earth-muted mt-3 leading-relaxed">
                Have a question about materials, shipping, or our independent brand status? Reach
                out directly via our{' '}
                <Link to="/contact" className="text-saffron underline underline-offset-4">
                  Contact page
                </Link>
                .
              </p>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
