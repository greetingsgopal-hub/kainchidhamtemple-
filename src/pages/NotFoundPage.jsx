import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on Kainchi Dham Pilgrim Guide."
        path="/404"
      />
      <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="w-12 h-12 rounded-xl bg-saffron-soft border border-saffron/20 flex items-center justify-center text-saffron mx-auto mb-5">
          <Compass className="w-6 h-6" aria-hidden="true" />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-charcoal">
          This path leads outside the valley
        </h1>
        <p className="mt-3 text-base text-muted leading-relaxed">
          The page you are looking for may have moved. Return to our pilgrim home page to explore
          Kainchi Dham timings, routes, and stay guides.
        </p>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-saffron text-white text-sm font-medium hover:bg-saffron/90 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Return to Pilgrim Home</span>
          </Link>
        </div>
      </section>
    </>
  );
}
