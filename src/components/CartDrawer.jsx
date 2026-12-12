import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../data/catalog';
import { BRAND } from '../data/brand';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateQuantity,
    removeFromCart,
    bagOpen,
    setBagOpen,
  } = useStore();

  useEffect(() => {
    if (!bagOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setBagOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [bagOpen, setBagOpen]);

  if (!bagOpen) return null;

  const remainingForFreeShipping = Math.max(0, BRAND.shipping.freeThresholdInr - cartSubtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-earth/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) setBagOpen(false);
      }}
    >
      <div className="w-full max-w-md bg-ivory h-full flex flex-col shadow-drawer border-l border-hairline">
        {/* Header */}
        <div className="px-6 py-5 border-b border-hairline flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-earth">
              Shopping Bag{' '}
              <span className="text-base text-earth-muted font-sans font-normal">
                ({cartCount})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-earth-muted hover:text-earth transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shipping Threshold Strip */}
        {cart.length > 0 && (
          <div className="px-6 py-2.5 bg-ivory-deep/70 border-b border-hairline text-xs text-earth-muted">
            {remainingForFreeShipping === 0 ? (
              <span className="text-olive font-medium">
                Complimentary standard shipping across India unlocked.
              </span>
            ) : (
              <span>
                Add <strong className="text-earth">{formatInr(remainingForFreeShipping)}</strong>{' '}
                more for complimentary India shipping.
              </span>
            )}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-9 h-9 text-earth-muted/60 stroke-[1.25] mb-4" />
              <p className="font-serif text-2xl text-earth">Your bag is currently empty</p>
              <p className="text-sm text-earth-muted mt-2 max-w-xs">
                Explore hand-knotted malas, handloom khadi clothing, Himalayan wool blankets, and
                devotional books.
              </p>
              <Link
                to="/shop"
                onClick={() => setBagOpen(false)}
                className="btn-primary mt-7"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {cart.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="py-5 first:pt-0 flex gap-4">
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setBagOpen(false)}
                    className="w-20 h-24 bg-ivory-deep shrink-0 overflow-hidden"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setBagOpen(false)}
                          className="font-serif text-lg leading-snug text-earth hover:text-saffron transition-colors"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-earth-muted hover:text-saffron p-1 -mr-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-earth-muted mt-0.5">{product.collectionName}</p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-hairline bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-earth hover:bg-ivory-deep transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3 text-xs font-medium text-earth">{quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-earth hover:bg-ivory-deep transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-medium text-earth">{formatInr(lineTotal)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-hairline bg-white space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-earth-muted">
                <span>Subtotal</span>
                <span>{formatInr(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-earth-muted">
                <span>Estimated Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : formatInr(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-medium text-earth pt-2 border-t border-hairline">
                <span>Total (INR)</span>
                <span>{formatInr(cartTotal)}</span>
              </div>
            </div>

            <p className="text-[11px] text-earth-muted leading-relaxed">
              Online payment gateway activation is pending—checkout records your Order Inquiry with
              no payment charged today.
            </p>

            <Link
              to="/checkout"
              onClick={() => setBagOpen(false)}
              className="btn-primary w-full"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
