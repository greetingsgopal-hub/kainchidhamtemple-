import { Link } from 'react-router-dom';
import BrandMark from './BrandMark';
import { BRAND } from '../data/brand';
import { COLLECTIONS } from '../data/catalog';

export default function Footer() {
  return (
    <footer className="bg-earth text-ivory/85 border-t border-earth mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Introduction */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <BrandMark className="w-9 h-9 text-ivory" />
              <div className="leading-none">
                <span className="block font-serif text-2xl font-medium tracking-[0.04em] text-ivory">
                  {BRAND.name}
                </span>
                <span className="block text-[9px] uppercase tracking-[0.24em] text-gold mt-1">
                  {BRAND.philosophy}
                </span>
              </div>
            </Link>

            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              An independent Indian devotional commerce house crafting meaningful everyday
              essentials inspired by Himalayan stillness, natural materials, and quiet faith.
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs uppercase tracking-[0.16em] text-ivory/70">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Instagram
              </a>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                Pinterest
              </a>
              <span className="text-white/20" aria-hidden="true">
                /
              </span>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold transition-colors"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Product Categories */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold mb-5">
              Collections
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <Link
                    to={`/collections/${col.slug}`}
                    className="hover:text-ivory transition-colors"
                  >
                    {col.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore & Support */}
          <div className="md:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold mb-5">
              House
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li>
                <Link to="/our-story" className="hover:text-ivory transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-ivory transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link to="/journal" className="hover:text-ivory transition-colors">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-ivory transition-colors">
                  Account
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-ivory transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-gold mb-5">
              Policies &amp; Care
            </h3>
            <ul className="space-y-3 text-sm text-ivory/75">
              <li>
                <Link to="/shipping-policy" className="hover:text-ivory transition-colors">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/return-policy" className="hover:text-ivory transition-colors">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-ivory transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-ivory transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
            <p className="mt-6 text-xs text-ivory/55 leading-relaxed">
              Customer Care: {BRAND.contact.email}
              <br />
              {BRAND.contact.hours}
            </p>
          </div>
        </div>

        {/* Independent Brand Disclaimer */}
        <div className="py-6 border-b border-white/10">
          <p className="text-xs text-ivory/65 leading-relaxed max-w-5xl">
            <strong className="text-ivory font-medium uppercase tracking-[0.12em] mr-2">
              Independent Brand Notice:
            </strong>
            {BRAND.disclaimerFull}
          </p>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-ivory/50">
          <p>© {new Date().getFullYear()} Kainchi Dham (kainchidhamtemple.com). All rights reserved.</p>
          <p className="font-serif italic text-sm text-ivory/70">“{BRAND.philosophy}”</p>
        </div>
      </div>
    </footer>
  );
}
