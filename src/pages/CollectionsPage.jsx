import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { COLLECTIONS, getProductsByCollection } from '../data/catalog';

export default function CollectionsPage() {
  const activeCollections = COLLECTIONS.filter(
    (col) => getProductsByCollection(col.slug).length > 0
  );

  return (
    <>
      <PageMeta
        title="Collections"
        description="Explore all six curated devotional collections: Mala & Beads, Devotional Clothing, Blankets & Textiles, Books & Spiritual Reading, Hanuman Devotional Items, and Sacred-Inspired Accessories."
        path="/collections"
      />

      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="eyebrow">Curated Categories</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-earth mt-2.5 leading-tight">
            Collections
          </h1>
          <p className="mt-4 text-sm sm:text-base text-earth-muted max-w-2xl leading-relaxed">
            Six restrained chapters of Indian craftsmanship—each bringing together honest natural
            materials suited for daily prayer, reflection, and quiet living.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {activeCollections.map((col, idx) => {
            const count = getProductsByCollection(col.slug).length;
            return (
              <Link
                key={col.slug}
                to={`/collections/${col.slug}`}
                className="group grid grid-cols-1 sm:grid-cols-12 gap-6 items-center border-b border-hairline pb-12"
              >
                <div className="sm:col-span-5 editorial-image-wrap aspect-[3/4]">
                  <img
                    src={col.image}
                    alt={col.name}
                    loading="lazy"
                    className="editorial-image"
                  />
                </div>
                <div className="sm:col-span-7 space-y-3">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-olive">
                    0{idx + 1} • {count} {count === 1 ? 'Piece' : 'Pieces'}
                  </p>
                  <h2 className="font-serif text-3xl text-earth group-hover:text-saffron transition-colors">
                    {col.name}
                  </h2>
                  <p className="text-sm text-earth-muted leading-relaxed">{col.editorialIntro}</p>
                  <span className="pt-2 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-saffron">
                    <span>Explore Collection</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
