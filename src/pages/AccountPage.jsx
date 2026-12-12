import { Link } from 'react-router-dom';
import { Heart, Package, User, ShoppingBag } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { useStore } from '../context/StoreContext';
import { PRODUCTS, formatInr } from '../data/catalog';

export default function AccountPage() {
  const { wishlist, toggleWishlist, addToCart, inquiries } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <>
      <PageMeta
        title="Customer Account"
        description="View your saved devotional essentials and recorded order inquiries on Kainchi Dham."
        path="/account"
      />

      <header className="border-b border-hairline bg-ivory-deep/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
          <p className="eyebrow">Customer Space</p>
          <h1 className="font-serif text-4xl sm:text-5xl text-earth mt-2">Your Account</h1>
          <p className="text-sm text-earth-muted mt-3 max-w-2xl leading-relaxed">
            Your saved pieces and order inquiries are stored privately on this device. Cloud
            account sign-in is pending backend commerce integration.
          </p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 space-y-16">
        {/* Account Integration Notice */}
        <div className="bg-white border border-hairline p-6 flex items-start gap-3.5 text-sm text-earth-muted">
          <User className="w-5 h-5 text-olive shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium text-earth">Guest Mode Active (Backend Auth Pending)</p>
            <p className="mt-1 leading-relaxed">
              We do not simulate fake logins. You can freely save items to your wishlist, maintain a
              persistent shopping bag, and track order inquiries recorded on this browser.
            </p>
          </div>
        </div>

        {/* Saved Wishlist */}
        <section aria-labelledby="saved-items-heading">
          <div className="flex items-center gap-2.5 mb-6">
            <Heart className="w-4 h-4 text-saffron" aria-hidden="true" />
            <h2 id="saved-items-heading" className="font-serif text-3xl text-earth">
              Saved Pieces ({savedProducts.length})
            </h2>
          </div>

          {savedProducts.length === 0 ? (
            <div className="bg-white border border-hairline p-10 text-center">
              <p className="font-serif text-2xl text-earth">No saved pieces yet</p>
              <p className="text-sm text-earth-muted mt-1.5">
                Tap the heart icon on any product to keep it here for later.
              </p>
              <Link to="/shop" className="btn-outline mt-6">
                Browse Catalog
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white border border-hairline p-4 flex flex-col justify-between gap-4"
                >
                  <div className="flex gap-4">
                    <Link to={`/product/${product.slug}`} className="w-20 h-24 bg-ivory-deep shrink-0">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </Link>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-olive">
                        {product.collectionName}
                      </p>
                      <Link
                        to={`/product/${product.slug}`}
                        className="font-serif text-lg text-earth hover:text-saffron leading-snug block mt-0.5"
                      >
                        {product.name}
                      </Link>
                      <p className="text-sm font-medium text-earth mt-1.5">
                        {formatInr(product.priceInr)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-hairline">
                    <button
                      type="button"
                      onClick={() => addToCart(product.id, 1, true)}
                      className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-earth hover:text-saffron font-medium"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Add to Bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(product.id)}
                      className="text-xs text-earth-muted hover:text-saffron"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recorded Inquiries */}
        <section aria-labelledby="inquiries-heading">
          <div className="flex items-center gap-2.5 mb-6">
            <Package className="w-4 h-4 text-saffron" aria-hidden="true" />
            <h2 id="inquiries-heading" className="font-serif text-3xl text-earth">
              Order Inquiries ({inquiries.length})
            </h2>
          </div>

          {inquiries.length === 0 ? (
            <div className="bg-white border border-hairline p-10 text-center">
              <p className="font-serif text-2xl text-earth">No order inquiries recorded</p>
              <p className="text-sm text-earth-muted mt-1.5">
                Any order inquiries submitted via Checkout will appear here with their reference
                numbers.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {inquiries.map((inq) => (
                <div
                  key={inq.referenceId}
                  className="bg-white border border-hairline p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-xs uppercase tracking-[0.15em] text-olive">
                      Ref #{inq.referenceId} • {new Date(inq.createdAt).toLocaleDateString('en-IN')}
                    </p>
                    <p className="font-serif text-xl text-earth mt-1">
                      {inq.items.length} {inq.items.length === 1 ? 'item' : 'items'} —{' '}
                      {formatInr(inq.total)}
                    </p>
                    <p className="text-xs text-earth-muted mt-1">{inq.status}</p>
                  </div>
                  <Link
                    to={`/order-confirmation?ref=${encodeURIComponent(inq.referenceId)}`}
                    className="btn-outline py-2.5 px-5"
                  >
                    View Summary
                  </Link>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
