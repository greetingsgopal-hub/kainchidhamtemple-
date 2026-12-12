import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { BRAND, PRIMARY_NAV } from '../data/brand';
import { useStore } from '../context/StoreContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { cartCount, setBagOpen, setSearchOpen } = useStore();
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40">
      {/* Restrained Independent Brand Bar */}
      <div className="bg-earth text-ivory/85 text-[11px] tracking-[0.08em] px-4 py-1.5 text-center border-b border-white/10">
        <span className="hidden sm:inline">
          Independent Devotional Commerce Brand • Complimentary India Shipping Above ₹2,500 • Not
          affiliated with the official Kainchi Dham Temple Trust
        </span>
        <span className="sm:hidden">
          Independent Devotional Brand • Not affiliated with Temple Trust
        </span>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-colors duration-300 border-b ${
          scrolled
            ? 'bg-ivory/95 backdrop-blur-md border-hairline shadow-soft'
            : 'bg-ivory/92 backdrop-blur-sm border-hairline/70'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="h-16 md:h-20 flex items-center justify-between gap-4">
            {/* Left: Mobile Trigger + Brand Logo & Wordmark */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-panel"
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                className="lg:hidden p-2 -ml-2 text-earth hover:text-saffron transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link
                to="/"
                className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
              >
                <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 text-earth group-hover:text-saffron transition-colors" />
                <div className="leading-none">
                  <span className="block font-serif text-xl sm:text-[23px] font-semibold tracking-[0.04em] text-earth">
                    {BRAND.name}
                  </span>
                  <span className="hidden sm:block text-[9px] uppercase tracking-[0.24em] text-earth-muted mt-1">
                    Devotional Heritage
                  </span>
                </div>
              </Link>
            </div>

            {/* Center: Primary Navigation */}
            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-8">
              {PRIMARY_NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
                      isActive ? 'text-saffron' : 'text-earth/80 hover:text-earth'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="absolute left-0 right-0 -bottom-1 h-[1.5px] bg-saffron"
                          aria-hidden="true"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Right: Search, Account, Shopping Bag */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search store"
                className="p-2.5 text-earth hover:text-saffron transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
              >
                <Search className="w-[18px] h-[18px] stroke-[1.6]" aria-hidden="true" />
              </button>

              <Link
                to="/account"
                aria-label="Customer account"
                className="p-2.5 text-earth hover:text-saffron transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
              >
                <User className="w-[18px] h-[18px] stroke-[1.6]" aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setBagOpen(true)}
                aria-label={`Shopping bag, ${cartCount} items`}
                className="relative p-2.5 text-earth hover:text-saffron transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded flex items-center gap-1.5"
              >
                <ShoppingBag className="w-[18px] h-[18px] stroke-[1.6]" aria-hidden="true" />
                {cartCount > 0 && (
                  <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-saffron text-white text-[10px] font-medium flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden bg-ivory border-b border-hairline shadow-soft"
        >
          <nav aria-label="Mobile navigation" className="px-5 py-6 space-y-1">
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block py-3 text-sm font-medium uppercase tracking-[0.16em] border-b border-hairline/60 transition-colors ${
                    isActive ? 'text-saffron' : 'text-earth hover:text-saffron'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-earth-muted">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchOpen(true);
                }}
                className="inline-flex items-center gap-2 py-2 hover:text-earth"
              >
                <Search className="w-4 h-4" />
                <span>Search</span>
              </button>
              <Link to="/account" className="inline-flex items-center gap-2 py-2 hover:text-earth">
                <User className="w-4 h-4" />
                <span>Account</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setBagOpen(true);
                }}
                className="inline-flex items-center gap-2 py-2 text-saffron font-medium"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Bag ({cartCount})</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
