import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import rvsLogo from '../assets/rvs-logo.png';

const STORAGE_KEY = 'mca_lab_newyear_2027_dismissed';

interface NewYearPopupProps {
  blocked?: boolean;
  onExploreApps: () => void;
}

export const NewYearPopup: React.FC<NewYearPopupProps> = ({
  blocked = false,
  onExploreApps,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== '1') {
        const timer = window.setTimeout(() => setOpen(true), 240);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setOpen(true);
    }
    return undefined;
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore private-browsing storage limits
    }
  };

  useEffect(() => {
    if (!open || blocked) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, blocked]);

  const handleExplore = () => {
    dismiss();
    onExploreApps();
  };

  return (
    <AnimatePresence>
      {open && !blocked && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={dismiss}
          role="dialog"
          aria-modal="true"
          aria-labelledby="ny2027-beta-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3.5 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[490px] rounded-2xl overflow-hidden bg-white shadow-2xl border border-rvsslate/20 my-auto"
          >
            {/* Top Branded Header Bar (matching popup layout) */}
            <div className="relative bg-gradient-to-r from-rvsslate via-[#232F3E] to-rvsmaroon-dark px-4 sm:px-5 py-3.5 border-b-[3px] border-rvsgold flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-11 w-11 sm:h-12 sm:w-12 rounded-xl bg-white p-1.5 shadow-md flex items-center justify-center shrink-0">
                  <img
                    src={rvsLogo}
                    alt="RVS College of Arts and Science"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="h-9 w-px bg-white/25 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-rvsgold truncate">
                    New Year 2027 Celebration
                  </p>
                  <h2
                    id="ny2027-beta-title"
                    className="font-display text-base sm:text-lg font-bold text-white leading-tight truncate"
                  >
                    Welcome to MCA Tech Space
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={dismiss}
                aria-label="Close New Year greeting"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/85 hover:bg-white/15 hover:text-white transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsgold"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Greeting Body + Action Buttons + Attractive Festive Banner Card */}
            <div className="p-4 sm:p-6 bg-white space-y-4 sm:space-y-5 text-center">
              <div className="space-y-2 px-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-rvsslate tracking-tight">
                  Wishing You a Happy New Year 2027!
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed max-w-md mx-auto">
                  Warm wishes from the{' '}
                  <span className="font-semibold text-rvsmaroon">Department of MCA</span>, RVS
                  College of Arts and Science. May 2027 bring fresh ideas, fearless innovation, and
                  real-world software built together.
                </p>
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={handleExplore}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rvsmaroon px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-rvsmaroon-dark transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
                >
                  <span>Explore Apps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="inline-flex items-center justify-center rounded-lg bg-rvsgold px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-bold text-rvsslate shadow-sm hover:bg-rvsgold-dim transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsslate"
                >
                  Continue to Site
                </button>
              </div>

              {/* Festive Three-Column / Visual Celebration Banner Card */}
              <div className="relative rounded-xl overflow-hidden border border-rvsslate/15 shadow-md text-left">
                <div className="relative grid grid-cols-12 items-stretch bg-rvsslate text-white">
                  {/* Left Dark Maroon Accent Wing */}
                  <div className="col-span-3 hidden sm:flex flex-col justify-between p-3 bg-gradient-to-br from-[#3A0505] via-rvsmaroon to-[#1B242F] relative overflow-hidden">
                    <svg
                      viewBox="0 0 120 140"
                      className="absolute inset-0 h-full w-full opacity-25 pointer-events-none"
                      aria-hidden="true"
                    >
                      <circle cx="28" cy="34" r="24" stroke="#FAAE53" strokeWidth="1" fill="none" strokeDasharray="3 4" />
                      <circle cx="86" cy="108" r="32" stroke="#FFFFFF" strokeWidth="1" fill="none" />
                    </svg>
                    <span className="relative z-10 text-[9px] font-bold uppercase tracking-[0.14em] text-rvsgold">
                      RVS CAS
                    </span>
                    <span className="relative z-10 text-[10px] font-semibold text-white/90 leading-snug">
                      School of Computer Studies
                    </span>
                  </div>

                  {/* Center Hero Golden Festival Panel */}
                  <div className="col-span-12 sm:col-span-6 bg-gradient-to-b from-[#FBE28B] via-rvsgold to-[#E89B3C] text-rvsslate px-4 py-4 sm:py-5 flex flex-col items-center justify-center text-center relative overflow-hidden">
                    <svg
                      viewBox="0 0 220 150"
                      className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M25 32 L28 40 L36 43 L28 46 L25 54 L22 46 L14 43 L22 40 Z" fill="#7C0201" />
                      <path d="M190 24 L192 30 L198 32 L192 34 L190 40 L188 34 L182 32 L188 30 Z" fill="#7C0201" />
                      <circle cx="110" cy="75" r="58" stroke="#7C0201" strokeWidth="1" strokeDasharray="4 6" fill="none" />
                    </svg>
                    <span className="relative z-10 inline-block rounded-full bg-rvsmaroon px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] text-white">
                      Happy New Year
                    </span>
                    <div className="relative z-10 mt-1.5 font-display text-4xl sm:text-[2.6rem] font-black tracking-tight leading-none text-rvsslate">
                      2027
                    </div>
                    <p className="relative z-10 mt-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-rvsmaroon-dark">
                      Think · Engineer · Ship
                    </p>
                    <p className="relative z-10 mt-1.5 text-[10px] font-semibold text-rvsslate/85 leading-snug">
                      New Ideas · Campus Apps · Live Impact
                    </p>
                  </div>

                  {/* Right Midnight Celebration Wing */}
                  <div className="col-span-3 hidden sm:flex flex-col justify-between p-3 bg-gradient-to-bl from-[#111820] via-rvsslate to-[#2C1810] text-right relative overflow-hidden">
                    <svg
                      viewBox="0 0 120 140"
                      className="absolute inset-0 h-full w-full opacity-35 pointer-events-none"
                      aria-hidden="true"
                    >
                      <g stroke="#FAAE53" strokeWidth="1.2" strokeLinecap="round">
                        <line x1="78" y1="36" x2="78" y2="20" />
                        <line x1="78" y1="36" x2="92" y2="28" />
                        <line x1="78" y1="36" x2="94" y2="42" />
                        <line x1="78" y1="36" x2="64" y2="26" />
                        <line x1="78" y1="36" x2="62" y2="42" />
                      </g>
                    </svg>
                    <span className="relative z-10 text-[9px] font-bold uppercase tracking-[0.14em] text-rvsgold">
                      MCA Lab
                    </span>
                    <span className="relative z-10 text-[10px] font-semibold text-zinc-200 leading-snug">
                      Sulur, Coimbatore
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
