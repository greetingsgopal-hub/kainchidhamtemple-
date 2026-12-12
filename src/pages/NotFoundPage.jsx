import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Page Not Found"
        description="The requested page could not be found on Kainchi Dham."
        path="/404"
      />
      <section className="max-w-2xl mx-auto px-4 py-28 text-center">
        <p className="eyebrow">404</p>
        <h1 className="font-serif text-4xl sm:text-5xl text-earth mt-3">
          This page could not be found
        </h1>
        <p className="mt-4 text-sm sm:text-base text-earth-muted leading-relaxed">
          The item or essay you are looking for may have moved. Return home to browse our curated
          devotional collections.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            <span>Return Home</span>
          </Link>
          <Link to="/shop" className="btn-outline">
            Explore Collection
          </Link>
        </div>
      </section>
    </>
  );
}
