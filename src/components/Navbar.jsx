import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, FileText, Mountain } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/siteData';

export default function Navbar({ onOpenChecklist }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="no-print sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-border-warm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded-md"
          >
            <div className="w-9 h-9 rounded-lg bg-saffron-soft border border-saffron/25 flex items-center justify-center text-saffron group-hover:bg-saffron group-hover:text-white transition-colors">
              <Mountain className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="leading-tight">
              <span className="block font-serif font-semibold text-base sm:text-lg text-charcoal tracking-tight">
                {SITE_META.brandName}
              </span>
              <span className="block text-[11px] text-muted font-sans">
                Shri Neem Karoli Baba Ashram • Uttarakhand
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'text-saffron bg-saffron-soft'
                      : 'text-muted hover:text-charcoal hover:bg-parchment'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Checklist Trigger + Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenChecklist}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium bg-saffron text-white hover:bg-saffron/90 transition-colors shadow-subtle focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron focus-visible:ring-offset-2"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Free Checklist</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-charcoal hover:bg-parchment border border-border-warm focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="lg:hidden border-t border-border-warm bg-surface shadow-card"
        >
          <nav aria-label="Mobile navigation" className="max-w-6xl mx-auto px-4 py-4 space-y-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-saffron-soft text-saffron border-l-2 border-saffron'
                      : 'text-charcoal hover:bg-parchment'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-3 border-t border-border-warm">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenChecklist();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-saffron text-white hover:bg-saffron/90 transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Download Free Pilgrim Checklist</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
