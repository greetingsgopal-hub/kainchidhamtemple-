import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTIONS, PRODUCTS, formatInr } from '../data/catalog';
import { JOURNAL_ARTICLES } from '../data/journal';

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!searchOpen) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [searchOpen, setSearchOpen]);

  const trimmed = query.trim().toLowerCase();

  const matchedProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS.filter((p) => p.featured).slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.collectionName.toLowerCase().includes(trimmed) ||
        p.shortDescription.toLowerCase().includes(trimmed) ||
        p.materials.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  const matchedArticles = useMemo(() => {
    if (!trimmed) return [];
    return JOURNAL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(trimmed) ||
        a.category.toLowerCase().includes(trimmed) ||
        a.excerpt.toLowerCase().includes(trimmed)
    );
  }, [trimmed]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-earth/50 backdrop-blur-[2px] flex items-start justify-center pt-0 sm:pt-14 px-0 sm:px-6"
      role="dialog"
      aria-modal="true"
      aria-label="Search Kainchi Dham store"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="w-full max-w-3xl bg-ivory border border-hairline shadow-soft max-h-[100dvh] sm:max-h-[82vh] flex flex-col overflow-hidden">
        {/* Search Bar */}
        <div className="px-5 sm:px-7 py-5 border-b border-hairline flex items-center gap-3 bg-white">
          <Search className="w-5 h-5 text-earth-muted shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search malas, khadi kurtas, Himalayan wool blankets, Hanuman Chalisa..."
            className="w-full bg-transparent text-sm sm:text-base text-earth placeholder:text-earth-muted/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-earth-muted hover:text-earth"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-7">
          {/* Quick Collection Pills */}
          {!trimmed && (
            <div>
              <p className="eyebrow mb-3">Browse Collections</p>
              <div className="flex flex-wrap gap-2">
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    to={`/collections/${col.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="px-3.5 py-1.5 bg-white border border-hairline text-xs text-earth hover:border-saffron hover:text-saffron transition-colors"
                  >
                    {col.name}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Products */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <p className="eyebrow">
                {trimmed ? `Products (${matchedProducts.length})` : 'Curated Essentials'}
              </p>
              <Link
                to="/shop"
                onClick={() => setSearchOpen(false)}
                className="text-xs uppercase tracking-[0.14em] text-saffron hover:underline inline-flex items-center gap-1"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {matchedProducts.length === 0 ? (
              <p className="text-sm text-earth-muted py-4">
                No products matched “{query}”. Try searching for Tulsi, Khadi, Wool, Brass, or
                Chalisa.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {matchedProducts.slice(0, 6).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="group flex items-center gap-3.5 p-2.5 bg-white border border-hairline hover:border-saffron/50 transition-colors"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-16 h-20 object-cover bg-ivory-deep shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] text-olive uppercase tracking-wider">
                        {product.collectionName}
                      </p>
                      <p className="font-serif text-base text-earth group-hover:text-saffron transition-colors line-clamp-2 leading-snug">
                        {product.name}
                      </p>
                      <p className="text-xs font-medium text-earth mt-1">
                        {formatInr(product.priceInr)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Journal Matches */}
          {matchedArticles.length > 0 && (
            <div className="pt-4 border-t border-hairline">
              <p className="eyebrow mb-3">Journal Articles</p>
              <div className="space-y-2.5">
                {matchedArticles.map((art) => (
                  <Link
                    key={art.slug}
                    to={`/journal/${art.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="block p-3 bg-white border border-hairline hover:border-saffron/50 transition-colors"
                  >
                    <p className="text-[11px] uppercase tracking-wider text-olive">
                      {art.category}
                    </p>
                    <p className="font-serif text-lg text-earth mt-0.5">{art.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
