import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import ProductCard from '../components/ProductCard';
import { COLLECTIONS, PRODUCTS } from '../data/catalog';

export default function ShopPage() {
  const [selectedCollection, setSelectedCollection] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCol = selectedCollection === 'all' || p.collectionSlug === selectedCollection;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.collectionName.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q);
      return matchesCol && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.priceInr - b.priceInr);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.priceInr - a.priceInr);
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return list;
  }, [selectedCollection, searchQuery, sortBy]);

  return (
    <>
      <PageMeta
        title="Shop All Devotional Essentials"
        description="Browse hand-knotted Tulsi & Rudraksha malas, handspun khadi devotional clothing, Kumaon wool blankets, linen-bound spiritual books, and antique brass crafts."
        path="/shop"
      />

      {/* Editorial Header */}
      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="eyebrow">The Complete Catalog</p>
          <h1 className="font-serif text-4xl sm:text-6xl text-earth mt-2.5 leading-tight">
            Devotional Essentials
          </h1>
          <p className="mt-4 text-sm sm:text-base text-earth-muted max-w-2xl leading-relaxed">
            Small-batch devotional objects crafted independently across India using natural wool,
            khadi cotton, seasoned wood, cotton paper, and solid brass.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {/* Filter & Search Toolbar */}
        <div className="space-y-5 pb-8 mb-10 border-b border-hairline">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search input */}
            <div className="relative w-full md:max-w-sm">
              <Search
                className="w-4 h-4 text-earth-muted absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter by material, item, or craft..."
                aria-label="Filter catalog products"
                className="w-full pl-10 pr-9 py-2.5 bg-white border border-hairline text-sm text-earth placeholder:text-earth-muted/70 focus:outline-none focus:border-saffron"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-earth-muted hover:text-earth"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Count & Sort */}
            <div className="flex items-center justify-between md:justify-end gap-4 text-xs text-earth-muted">
              <span>
                Showing <strong className="text-earth">{filteredProducts.length}</strong> of{' '}
                {PRODUCTS.length} pieces
              </span>
              <div className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
                <label htmlFor="shop-sort" className="sr-only">
                  Sort products
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-hairline px-3 py-2 text-xs text-earth focus:outline-none focus:border-saffron"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>

          {/* Collection Filter Chips */}
          <div
            role="tablist"
            aria-label="Filter by collection"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCollection === 'all'}
              onClick={() => setSelectedCollection('all')}
              className={`shrink-0 px-4 py-2 text-[11px] uppercase tracking-[0.15em] border transition-colors ${
                selectedCollection === 'all'
                  ? 'bg-earth text-ivory border-earth'
                  : 'bg-white text-earth border-hairline hover:border-earth'
              }`}
            >
              All ({PRODUCTS.length})
            </button>
            {COLLECTIONS.map((col) => (
              <button
                key={col.slug}
                type="button"
                role="tab"
                aria-selected={selectedCollection === col.slug}
                onClick={() => setSelectedCollection(col.slug)}
                className={`shrink-0 px-4 py-2 text-[11px] uppercase tracking-[0.15em] border transition-colors ${
                  selectedCollection === col.slug
                    ? 'bg-earth text-ivory border-earth'
                    : 'bg-white text-earth border-hairline hover:border-earth'
                }`}
              >
                {col.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="font-serif text-2xl text-earth">No matching pieces found</p>
            <p className="text-sm text-earth-muted mt-2">
              Try clearing your search term or viewing all collections.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCollection('all');
                setSearchQuery('');
              }}
              className="btn-outline mt-6"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
