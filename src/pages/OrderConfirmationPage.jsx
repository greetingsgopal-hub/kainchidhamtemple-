import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Mail, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import { useStore } from '../context/StoreContext';
import { formatInr } from '../data/catalog';
import { BRAND } from '../data/brand';

export default function OrderConfirmationPage() {
  const [params] = useSearchParams();
  const location = useLocation();
  const { inquiries } = useStore();

  const ref = params.get('ref');
  const order =
    location.state?.order ||
    inquiries.find((entry) => entry.referenceId === ref) ||
    inquiries[0] ||
    null;

  if (!order) {
    return (
      <>
        <PageMeta title="Order Inquiry" description="Order inquiry confirmation." path="/order-confirmation" />
        <div className="max-w-xl mx-auto px-4 py-24 text-center">
          <h1 className="font-serif text-3xl text-earth">No order inquiry found</h1>
          <p className="text-sm text-earth-muted mt-2">
            Start exploring our collections to build your shopping bag.
          </p>
          <Link to="/shop" className="btn-primary mt-8">
            Explore Collection
          </Link>
        </div>
      </>
    );
  }

  const mailtoSubject = `Order Inquiry ${order.referenceId} — Kainchi Dham`;
  const mailtoBody = `Hello,\n\nI have submitted an Order Inquiry (${order.referenceId}) on kainchidhamtemple.com:\n\n${order.items
    .map((i) => `- ${i.name} × ${i.quantity} (${formatInr(i.lineTotal)})`)
    .join('\n')}\n\nEstimated Total: ${formatInr(order.total)}\nDelivery City: ${order.customer.city} (${order.customer.pincode})\nPhone: ${order.customer.phone}\n\nPlease confirm availability and share the payment link.`;

  return (
    <>
      <PageMeta
        title={`Order Inquiry ${order.referenceId}`}
        description="Your Kainchi Dham order inquiry has been recorded."
        path="/order-confirmation"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="bg-white border border-hairline p-7 sm:p-12 space-y-8">
          <div className="space-y-3 border-b border-hairline pb-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-olive font-medium">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Inquiry Recorded — Payment Pending</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-earth">
              Reference #{order.referenceId}
            </h1>
            <p className="text-sm text-earth-muted leading-relaxed">
              Thank you, <strong className="text-earth">{order.customer.fullName}</strong>. Your
              order inquiry has been saved to this browser session. Because online payment gateway
              integration is currently pending, <strong className="text-earth">no payment has been charged</strong>.
            </p>
          </div>

          {/* Items */}
          <div>
            <p className="eyebrow mb-4">Requested Pieces</p>
            <ul className="divide-y divide-hairline">
              {order.items.map((item) => (
                <li key={item.productId} className="py-3.5 flex items-center justify-between gap-4 text-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-15 object-cover bg-ivory-deep"
                    />
                    <div>
                      <p className="font-serif text-base text-earth">{item.name}</p>
                      <p className="text-xs text-earth-muted">Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <span className="font-medium text-earth">{formatInr(item.lineTotal)}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 mt-2 border-t border-hairline flex justify-between text-base font-medium text-earth">
              <span>Estimated Total (INR)</span>
              <span>{formatInr(order.total)}</span>
            </div>
          </div>

          {/* Delivery Summary */}
          <div className="bg-ivory/60 border border-hairline p-5 text-xs sm:text-sm text-earth-muted space-y-1">
            <p className="font-medium text-earth">Delivery Details</p>
            <p>{order.customer.fullName}</p>
            <p>
              {order.customer.address}, {order.customer.city} {order.customer.state}{' '}
              {order.customer.pincode}
            </p>
            <p>
              {order.customer.email} • {order.customer.phone}
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={`mailto:${BRAND.contact.email}?subject=${encodeURIComponent(
                mailtoSubject
              )}&body=${encodeURIComponent(mailtoBody)}`}
              className="btn-saffron flex-1"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span>Email Inquiry to Customer Care</span>
            </a>
            <Link to="/shop" className="btn-outline flex-1">
              <span>Continue Exploring</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
