import { useEffect, useState } from 'react';
import { X, Printer, MessageCircle, CheckSquare, Square, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { SITE_META } from '../data/siteData';

const CHECKLIST_ITEMS = [
  'Carry modest, temple-appropriate clothing covering shoulders and knees',
  'Keep ₹500–₹1,000 in small cash notes for prasad, shoe/mobile cloakroom & local taxis',
  'Carry warm socks & a light shawl/jacket (stone courtyard gets cold early morning & winter)',
  'Leave DSLR/cameras at your hotel; switch mobile off or deposit at gate locker before entry',
  'Aim to reach before 8:00 AM on weekdays (and before 5:30 AM on June 15 Bhandara)',
  'Pre-book nearby stay in Bhowali (8 km), Bhimtal (18 km), or Nainital (17 km) — no online ashram booking',
  'Download offline Google Maps for Haldwani → Kathgodam → Bhowali → Kainchi Dham (NH-109)',
  'Keep basic motion-sickness tablets & drinking water for the 38 km mountain climb from Kathgodam',
];

export default function ChecklistModal({ isOpen, onClose }) {
  const [checked, setChecked] = useState({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleItem = (idx) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const whatsappUrl = `https://wa.me/${SITE_META.whatsappNumber}?text=${encodeURIComponent(
    SITE_META.whatsappPrefill
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-charcoal/55 backdrop-blur-[2px] print:static print:inset-auto print:block print:p-0 print:bg-white"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checklist-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="print-only-sheet relative w-full max-w-3xl max-h-[100dvh] sm:max-h-[90vh] flex flex-col bg-surface sm:rounded-2xl border border-border-warm shadow-xl overflow-hidden print:max-h-none print:rounded-none print:border-none print:shadow-none">
        {/* Modal Header (Screen Only) */}
        <div className="no-print flex items-center justify-between px-5 sm:px-6 py-4 border-b border-border-warm bg-parchment">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-saffron">
              Free Printable Pilgrim Resource
            </p>
            <h2
              id="checklist-modal-title"
              className="font-serif text-lg sm:text-xl font-semibold text-charcoal"
            >
              Kainchi Dham 1-Page Darshan &amp; Route Checklist
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checklist modal"
            className="p-2 rounded-lg text-muted hover:text-charcoal hover:bg-surface border border-transparent hover:border-border-warm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable A4 Sheet Content */}
        <div className="overflow-y-auto p-5 sm:p-7 space-y-5 print:overflow-visible print:p-0 print:space-y-4">
          {/* Print Header */}
          <div className="border-b border-border-warm pb-3.5 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-saffron">
                kainchidhamtemple.com • Independent Pilgrim Guide
              </span>
              <h3 className="font-serif text-2xl font-bold text-charcoal mt-0.5 print:text-xl">
                Kainchi Dham 1-Page Darshan &amp; Route Checklist
              </h3>
              <p className="text-xs text-muted mt-0.5">
                Shri Neem Karoli Baba Ashram, NH-109, Kshipra Valley, District Nainital, Uttarakhand
              </p>
            </div>
            <div className="text-xs text-deodar font-medium bg-deodar/10 border border-deodar/20 px-2.5 py-1 rounded-md w-fit">
              Free Entry • No Online Ticket Required
            </div>
          </div>

          {/* 2-Column Quick Reference Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 print:grid-cols-2 print:gap-3">
            {/* Darshan Hours */}
            <div className="print-avoid-break rounded-xl border border-border-warm bg-parchment/70 p-4 print:p-3">
              <h4 className="font-serif text-sm font-semibold text-charcoal flex items-center gap-1.5 mb-2">
                <Clock className="w-4 h-4 text-saffron" aria-hidden="true" />
                <span>Darshan &amp; Aarti Timings</span>
              </h4>
              <div className="space-y-2 text-xs text-muted">
                <div className="flex justify-between gap-2 border-b border-border-warm/80 pb-1.5">
                  <span className="font-medium text-charcoal">Summer (Apr – Oct)</span>
                  <span>6:30 AM – 6:30 PM</span>
                </div>
                <div className="flex justify-between gap-2 border-b border-border-warm/80 pb-1.5">
                  <span className="font-medium text-charcoal">Winter (Nov – Mar)</span>
                  <span>7:00 AM – 6:00 PM</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="font-medium text-charcoal">Morning / Evening Aarti</span>
                  <span>~7:00 AM / ~6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Key Distance Markers */}
            <div className="print-avoid-break rounded-xl border border-border-warm bg-parchment/70 p-4 print:p-3">
              <h4 className="font-serif text-sm font-semibold text-charcoal flex items-center gap-1.5 mb-2">
                <MapPin className="w-4 h-4 text-saffron" aria-hidden="true" />
                <span>Key Distance Markers (NH-109)</span>
              </h4>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-muted">
                <div><strong className="text-charcoal">Bhowali:</strong> 8 km (20 min)</div>
                <div><strong className="text-charcoal">Nainital:</strong> 17 km (45 min)</div>
                <div><strong className="text-charcoal">Bhimtal:</strong> 18 km (45 min)</div>
                <div><strong className="text-charcoal">Kathgodam:</strong> 38 km (1.5 hr)</div>
                <div><strong className="text-charcoal">Pantnagar:</strong> 70 km (2.5 hr)</div>
                <div><strong className="text-charcoal">Delhi NCR:</strong> 320 km (7–8 hr)</div>
              </div>
            </div>
          </div>

          {/* Interactive / Printable Pre-Yatra Checklist */}
          <div className="print-avoid-break rounded-xl border border-border-warm bg-surface p-4 print:p-3">
            <h4 className="font-serif text-sm font-semibold text-charcoal mb-2.5">
              Essential Pre-Departure &amp; Gate Checklist
            </h4>
            <ul className="space-y-2 print:space-y-1.5">
              {CHECKLIST_ITEMS.map((item, idx) => {
                const isChecked = !!checked[idx];
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleItem(idx)}
                      className="w-full text-left flex items-start gap-2.5 text-xs sm:text-sm print:text-xs text-charcoal hover:text-saffron transition-colors"
                    >
                      {isChecked ? (
                        <CheckSquare
                          className="w-4 h-4 text-deodar shrink-0 mt-0.5 print:text-charcoal"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="w-4 h-4 text-muted shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span className={isChecked ? 'line-through text-muted print:no-underline print:text-charcoal' : ''}>
                        {item}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* High-Footfall & Temple Sanctity Reminder */}
          <div className="print-avoid-break rounded-xl bg-saffron-soft border border-saffron/20 p-3.5 text-xs text-charcoal space-y-1">
            <p className="font-semibold text-saffron">
              Temple Sanctity &amp; Peak-Day Advisory
            </p>
            <p className="text-muted leading-relaxed">
              Observe silence inside the courtyard. Strictly no photography or reels inside the
              ashram. Heavy footfall occurs on Tuesdays, Saturdays, long weekends, and June 15
              (Foundation Day Bhandara, when traffic is diverted at Bhowali &amp; Khairna).
            </p>
          </div>

          {/* Print Footer Transparency Note */}
          <div className="pt-2 border-t border-border-warm flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-deodar shrink-0" aria-hidden="true" />
              <span>{SITE_META.legalNotice}</span>
            </span>
            <span>Cabs: kainchidhamcabs.com • Stays: staynearkainchidham.com</span>
          </div>
        </div>

        {/* Modal Action Bar (Screen Only) */}
        <div className="no-print px-5 sm:px-6 py-4 border-t border-border-warm bg-parchment flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <p className="text-xs text-muted">
            Formats cleanly onto a single A4 page when printed or saved as PDF.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-deodar/30 bg-surface text-deodar hover:bg-deodar/5 transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Concierge</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-saffron text-white hover:bg-saffron/90 transition-colors shadow-subtle"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save A4 PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
