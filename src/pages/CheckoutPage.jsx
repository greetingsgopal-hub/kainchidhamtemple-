import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Lock, ShoppingBag } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../data/catalog';
import { BRAND } from '../data/brand';

export default function CheckoutPage() {
  const { cart, cartSubtotal, shippingFee, cartTotal, saveOrderInquiry } = useStore();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    notes: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim() || !form.pincode.trim()) {
      setError('Please complete all required shipping and contact fields.');
      return;
    }
    const record = saveOrderInquiry(form);
    navigate(`/order-confirmation?ref=${encodeURIComponent(record.referenceId)}`, {
      state: { order: record },
    });
  };

  if (cart.length === 0) {
    return (
      <>
        <PageMeta title="Checkout" description="Review your shopping bag and submit an order inquiry." path="/checkout" />
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
          <ShoppingBag className="w-10 h-10 text-earth-muted/60 mx-auto mb-4 stroke-[1.25]" />
          <h1 className="font-serif text-3xl text-earth">Your shopping bag is empty</h1>
          <p className="text-sm text-earth-muted mt-2">
            Add devotional essentials to your bag before proceeding to checkout.
          </p>
          <Link to="/shop" className="btn-primary mt-8">
            Explore Collection
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title="Checkout & Order Inquiry"
        description="Complete your shipping details and submit an order inquiry for Kainchi Dham devotional essentials."
        path="/checkout"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-16">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-earth-muted hover:text-earth mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Browsing</span>
        </Link>

        <h1 className="font-serif text-4xl sm:text-5xl text-earth mb-3">Checkout</h1>
        <p className="text-sm text-earth-muted max-w-2xl mb-8">
          Provide your delivery details below to reserve your selected items and receive an official
          payment link once merchant payment gateway onboarding completes.
        </p>

        {/* Honest Payment Pending Banner */}
        <div className="mb-10 p-5 bg-white border border-saffron/40 flex items-start gap-3.5">
          <AlertCircle className="w-5 h-5 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
          <div className="text-xs sm:text-sm text-earth-muted leading-relaxed">
            <p className="font-medium text-earth mb-0.5">
              Online Payment Gateway Integration Pending ({BRAND.paymentStatus.providerPlanned})
            </p>
            <p>{BRAND.paymentStatus.notice}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Shipping & Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-6 bg-white border border-hairline p-6 sm:p-9">
            <h2 className="font-serif text-2xl text-earth pb-3 border-b border-hairline">
              Delivery &amp; Contact Information
            </h2>

            {error && (
              <div className="p-3.5 bg-saffron/10 border border-saffron/30 text-xs text-saffron">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="fullName" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                  Phone Number (India) *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91"
                  className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                Street Address / House &amp; Locality *
              </label>
              <textarea
                id="address"
                name="address"
                rows={2}
                required
                value={form.address}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label htmlFor="city" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                  City *
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  required
                  value={form.city}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                />
              </div>
              <div>
                <label htmlFor="state" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                  State
                </label>
                <input
                  id="state"
                  name="state"
                  type="text"
                  value={form.state}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                />
              </div>
              <div>
                <label htmlFor="pincode" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                  PIN Code *
                </label>
                <input
                  id="pincode"
                  name="pincode"
                  type="text"
                  required
                  value={form.pincode}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
                />
              </div>
            </div>

            <div>
              <label htmlFor="notes" className="block text-xs uppercase tracking-[0.14em] text-earth mb-2">
                Apparel Size / Gifting Notes (Optional)
              </label>
              <textarea
                id="notes"
                name="notes"
                rows={2}
                value={form.notes}
                onChange={handleChange}
                placeholder="e.g., Kurta size M, or gift note preference"
                className="w-full px-3.5 py-2.5 bg-ivory/40 border border-hairline text-sm text-earth focus:outline-none focus:border-saffron"
              />
            </div>

            {/* Payment Method Status */}
            <div className="pt-4 border-t border-hairline">
              <p className="text-xs uppercase tracking-[0.14em] text-earth font-medium mb-2 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-olive" aria-hidden="true" />
                <span>Payment Method</span>
              </p>
              <div className="p-4 bg-ivory/60 border border-hairline text-xs text-earth-muted leading-relaxed">
                <strong className="text-earth">Pay via Verified Payment Link (Pending Gateway):</strong>{' '}
                No card or UPI details are collected on this page. Submitting records your Order
                Inquiry locally and provides a reference number to confirm stock and payment with{' '}
                {BRAND.contact.email}.
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-4">
              Record Order Inquiry (No Payment Charged)
            </button>
          </form>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 bg-white border border-hairline p-6 sm:p-8 space-y-6">
            <h2 className="font-serif text-2xl text-earth pb-3 border-b border-hairline">
              Order Summary
            </h2>

            <ul className="divide-y divide-hairline">
              {cart.map(({ product, quantity, lineTotal }) => (
                <li key={product.id} className="py-3.5 first:pt-0 flex items-center gap-3.5">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-14 h-18 object-cover bg-ivory-deep shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-base text-earth leading-snug">{product.name}</p>
                    <p className="text-xs text-earth-muted">Qty: {quantity}</p>
                  </div>
                  <span className="text-sm font-medium text-earth">{formatInr(lineTotal)}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-hairline space-y-2 text-sm">
              <div className="flex justify-between text-earth-muted">
                <span>Subtotal</span>
                <span>{formatInr(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-earth-muted">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Complimentary' : formatInr(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-medium text-earth pt-3 border-t border-hairline">
                <span>Estimated Total</span>
                <span>{formatInr(cartTotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
