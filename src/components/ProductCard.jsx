import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { formatInr } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export default function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);

  return (
    <article className="group flex flex-col">
      {/* Studio Photography */}
      <div className="editorial-image-wrap aspect-[3/4] relative mb-4">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
        >
          <img
            src={product.images[0]}
            alt={product.name}
            loading="lazy"
            className="editorial-image"
          />
        </Link>

        {/* Availability Tag */}
        <span className="absolute top-3 left-3 bg-ivory/92 backdrop-blur-sm text-earth text-[10px] uppercase tracking-[0.16em] px-2.5 py-1 border border-hairline/80">
          {product.availability}
        </span>

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={saved ? `Remove ${product.name} from saved items` : `Save ${product.name}`}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-ivory/92 backdrop-blur-sm border border-hairline/80 transition-colors ${
            saved ? 'text-saffron' : 'text-earth-muted hover:text-earth'
          }`}
        >
          <Heart className={`w-3.5 h-3.5 ${saved ? 'fill-saffron' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-olive">
            {product.collectionName}
          </p>
          <h3 className="font-serif text-xl sm:text-[22px] text-earth leading-snug mt-1">
            <Link
              to={`/product/${product.slug}`}
              className="hover:text-saffron transition-colors"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-sm font-medium text-earth mt-2">{formatInr(product.priceInr)}</p>
        </div>

        {/* Actions */}
        <div className="mt-4 pt-3.5 border-t border-hairline/80 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, true)}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-earth hover:text-saffron transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
            <span>Add to Bag</span>
          </button>

          <Link
            to={`/product/${product.slug}`}
            className="text-[11px] uppercase tracking-[0.14em] text-earth-muted hover:text-earth transition-colors underline underline-offset-4 decoration-hairline hover:decoration-earth"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}
