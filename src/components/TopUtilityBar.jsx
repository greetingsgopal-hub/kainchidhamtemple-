import { Clock, AlertCircle, ShieldCheck } from 'lucide-react';
import { SITE_META, getTempleLiveStatus } from '../data/siteData';

export default function TopUtilityBar() {
  const { isOpen, seasonKey } = getTempleLiveStatus();

  return (
    <div className="no-print bg-charcoal text-parchment/90 border-b border-charcoal">
      {/* Subtle Transparency Notice Strip */}
      <div className="border-b border-white/10 bg-black/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex items-center justify-center text-center">
          <p className="text-[11px] sm:text-xs text-parchment/80 tracking-wide flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-saffron shrink-0" aria-hidden="true" />
            <span>{SITE_META.legalNotice}</span>
          </p>
        </div>
      </div>

      {/* Live Darshan Window & Crowd Advisory */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <span
                className={`w-2 h-2 rounded-full ${
                  isOpen ? 'bg-emerald-400' : 'bg-amber-400'
                }`}
                aria-hidden="true"
              />
              <span>{isOpen ? 'Darshan Open (IST)' : 'Outside Darshan Hours (IST)'}</span>
            </span>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 text-parchment/85">
              <Clock className="w-3.5 h-3.5 text-saffron shrink-0" aria-hidden="true" />
              <span>
                <strong className={seasonKey === 'summer' ? 'text-white font-semibold' : 'font-normal text-parchment/75'}>
                  Summer: 6:30 AM – 6:30 PM
                </strong>
                <span className="mx-1.5 text-white/30">|</span>
                <strong className={seasonKey === 'winter' ? 'text-white font-semibold' : 'font-normal text-parchment/75'}>
                  Winter: 7:00 AM – 6:00 PM
                </strong>
              </span>
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-white/10 border border-white/15 rounded-full px-2.5 py-0.5 text-[11px] text-amber-200 w-fit">
            <AlertCircle className="w-3.5 h-3.5 text-saffron shrink-0" aria-hidden="true" />
            <span>High Footfall on Tuesdays, Saturdays &amp; June 15 Bhandara</span>
          </div>
        </div>
      </div>
    </div>
  );
}
