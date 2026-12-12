import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/ProductCard';
import NotFoundPage from './NotFoundPage';
import { COLLECTIONS, getCollectionBySlug, getProductsByCollection } from '../data/catalog';

export default function CollectionDetailPage() {
  const { slug } = useParams();
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return <NotFoundPage />;
  }

  const items = getProductsByCollection(collection.slug);
  const otherCollections = COLLECTIONS.filter((c) => c.slug !== collection.slug);

  return (
    <>
      <PageMeta
        title={collection.name}
        description={collection.shortDescription}
        path={`/collections/${collection.slug}`}
      />

      {/* Editorial Collection Banner */}
      <header className="border-b border-hairline bg-ivory-deep/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <Link
            to="/collections"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-earth-muted hover:text-earth mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Collections</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="eyebrow">Collection • {items.length} Pieces</p>
              <h1 className="font-serif text-4xl sm:text-6xl text-earth leading-tight">
                {collection.name}
              </h1>
              <p className="text-base text-earth-muted max-w-xl leading-relaxed">
                {collection.editorialIntro}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] overflow-hidden bg-ivory-deep">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Collection Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Other Collections Strip */}
      <section className="border-t border-hairline bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <p className="eyebrow mb-5">Continue Exploring</p>
          <div className="flex flex-wrap gap-3">
            {otherCollections.map((c) => (
              <Link
                key={c.slug}
                to={`/collections/${c.slug}`}
                className="px-4 py-2.5 bg-ivory border border-hairline text-xs uppercase tracking-[0.14em] text-earth hover:border-saffron hover:text-saffron transition-colors"
              >
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
