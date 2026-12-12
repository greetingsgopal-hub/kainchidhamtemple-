import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Plus,
  Minus,
  Heart,
  ShoppingBag,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/ProductCard';
import NotFoundPage from './NotFoundPage';
import {
  formatInr,
  getProductBySlug,
  getRelatedProducts,
} from '../data/catalog';
import { BRAND } from '../data/brand';
import { useStore } from '../context/StoreContext';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(slug);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setActiveImageIdx(0);
    setQuantity(1);
  }, [slug]);

  if (!product) {
    return <NotFoundPage />;
  }

  const saved = isWishlisted(product.id);
  const related = getRelatedProducts(product, 3);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map((img) => `${BRAND.domain}${img}`),
    description: product.description,
    brand: {
      '@type': 'Brand',
      name: BRAND.name,
    },
    offers: {
      '@type': 'Offer',
      url: `${BRAND.domain}/product/${product.slug}`,
      priceCurrency: 'INR',
      price: product.priceInr,
      availability: product.inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <PageMeta
        title={product.name}
        description={product.shortDescription}
        path={`/product/${product.slug}`}
        structuredData={productSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs text-earth-muted mb-8"
        >
          <Link to="/" className="hover:text-earth">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <Link to={`/collections/${product.collectionSlug}`} className="hover:text-earth">
            {product.collectionName}
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="text-earth">{product.name}</span>
        </nav>

        {/* Main 2-Column Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="aspect-[3/4] sm:aspect-[4/4] bg-ivory-deep overflow-hidden">
              <img
                src={product.images[activeImageIdx]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    aria-label={`View photograph ${idx + 1} of ${product.name}`}
                    className={`aspect-[4/3] overflow-hidden bg-ivory-deep border transition-colors ${
                      idx === activeImageIdx
                        ? 'border-saffron ring-1 ring-saffron'
                        : 'border-hairline opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Details & Purchase Controls */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div>
              <Link
                to={`/collections/${product.collectionSlug}`}
                className="eyebrow hover:text-saffron transition-colors"
              >
                {product.collectionName}
              </Link>
              <h1 className="font-serif text-3xl sm:text-4xl text-earth leading-[1.16] mt-2">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center justify-between gap-4 pb-5 border-b border-hairline">
                <div>
                  <p className="text-2xl font-medium text-earth">{formatInr(product.priceInr)}</p>
                  <p className="text-[11px] text-earth-muted mt-0.5">
                    Inclusive of all taxes • Transparent pricing
                  </p>
                </div>
                <span className="px-3 py-1 bg-olive-soft text-olive border border-olive/20 text-[11px] uppercase tracking-[0.14em] font-medium">
                  {product.availability}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] text-earth-muted leading-[1.8]">
              {product.description}
            </p>

            {/* Quantity & Add to Bag */}
            <div className="space-y-3 pt-2">
              <div className="flex items-stretch gap-3">
                <div
                  className="inline-flex items-center border border-hairline bg-white"
                  aria-label="Quantity selector"
                >
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3.5 py-3 text-earth hover:bg-ivory-deep transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium text-earth">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="px-3.5 py-3 text-earth hover:bg-ivory-deep transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity, true)}
                  className="btn-primary flex-1"
                >
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Bag — {formatInr(product.priceInr * quantity)}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className="btn-outline w-full"
              >
                <Heart
                  className={`w-4 h-4 ${saved ? 'fill-saffron text-saffron' : ''}`}
                  aria-hidden="true"
                />
                <span>{saved ? 'Saved in Account Wishlist' : 'Save for Later'}</span>
              </button>
            </div>

            {/* Verified Specifications */}
            <div className="pt-5 border-t border-hairline space-y-3.5 text-sm">
              <h2 className="text-[11px] uppercase tracking-[0.18em] text-earth font-medium">
                Craft &amp; Material Specifications
              </h2>
              <dl className="space-y-3 text-xs sm:text-sm">
                <div className="grid grid-cols-12 gap-2 pb-2.5 border-b border-hairline/70">
                  <dt className="col-span-4 text-earth-muted">Materials</dt>
                  <dd className="col-span-8 text-earth">{product.materials}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2 pb-2.5 border-b border-hairline/70">
                  <dt className="col-span-4 text-earth-muted">Dimensions</dt>
                  <dd className="col-span-8 text-earth">{product.dimensions}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2 pb-2.5 border-b border-hairline/70">
                  <dt className="col-span-4 text-earth-muted">Artisan Origin</dt>
                  <dd className="col-span-8 text-earth">{product.origin}</dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-earth-muted">Care</dt>
                  <dd className="col-span-8 text-earth">{product.care}</dd>
                </div>
              </dl>
            </div>

            {/* Shipping, Returns & Independence Note */}
            <div className="bg-white border border-hairline p-5 space-y-3.5 text-xs text-earth-muted leading-relaxed">
              <div className="flex items-start gap-2.5">
                <Truck className="w-4 h-4 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-earth font-medium">Shipping:</strong> Dispatched in{' '}
                  {BRAND.shipping.dispatchWindow}. Complimentary across India above ₹2,500.
                </span>
              </div>
              <div className="flex items-start gap-2.5">
                <RotateCcw className="w-4 h-4 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-earth font-medium">Returns:</strong> 7-day return window
                  for unused items in original packaging.{' '}
                  <Link to="/return-policy" className="text-saffron underline underline-offset-2">
                    Read policy
                  </Link>
                </span>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-hairline/80">
                <ShieldCheck className="w-4 h-4 text-olive shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  Crafted independently by Indian artisans—not a temple-issued or ashram-affiliated
                  product.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section
          aria-labelledby="related-products-heading"
          className="mt-24 pt-16 border-t border-hairline"
        >
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow">Thoughtful Pairings</p>
              <h2
                id="related-products-heading"
                className="font-serif text-3xl sm:text-4xl text-earth mt-1.5"
              >
                You May Also Consider
              </h2>
            </div>
            <Link
              to="/shop"
              className="text-xs uppercase tracking-[0.16em] text-earth hover:text-saffron"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
