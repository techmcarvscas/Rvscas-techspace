import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import rvsLogo from '../assets/rvs-logo.png';
import newYearBanner from '../assets/newyear-2027-banner.jpg';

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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1016]/75 backdrop-blur-sm p-3.5 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[510px] rounded-2xl overflow-hidden bg-rvscream-soft shadow-[0_28px_70px_rgba(0,0,0,0.55)] ring-1 ring-rvsgold/45 my-auto"
          >
            {/* Top Branded Header Strip */}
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
                    New Year 2027 Edition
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

            {/* Warm Editorial Body + Action Buttons + Rich Custom Artwork Banner */}
            <div className="relative p-4 sm:p-6 bg-gradient-to-b from-white via-rvscream-soft to-rvscream space-y-4 sm:space-y-5 text-center">
              <div className="space-y-2 px-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rvsmaroon/20 bg-rvsmaroon/5 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-rvsmaroon">
                  Season&apos;s Greetings · 2027
                </span>
                <h3 className="font-display text-xl sm:text-[1.55rem] font-extrabold text-rvsslate tracking-tight leading-snug">
                  New Year. New Code. New Horizons.
                </h3>
                <p className="text-xs sm:text-sm text-zinc-700 leading-relaxed max-w-md mx-auto">
                  Warm wishes from the{' '}
                  <span className="font-semibold text-rvsmaroon">Department of MCA</span>, RVS
                  College of Arts and Science. May 2027 spark fearless ideas, collaborative
                  engineering, and impactful Android launches.
                </p>
              </div>

              {/* Dual Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={handleExplore}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rvsmaroon px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-rvsmaroon-dark transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsmaroon"
                >
                  <span>Explore Apps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#FBE28B] via-rvsgold to-[#E89B3C] px-5 py-2.5 text-xs sm:text-sm font-bold text-rvsslate shadow-md hover:brightness-95 transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-rvsslate"
                >
                  Continue to Site
                </button>
              </div>

              {/* Rich Illustrated Celebration Banner Artwork */}
              <div className="group relative rounded-xl overflow-hidden border border-rvsslate/20 ring-1 ring-rvsgold/45 shadow-lg bg-rvsslate">
                <img
                  src={newYearBanner}
                  alt="Happy New Year 2027 — MCA Tech Space Innovate and Build celebration banner"
                  className="w-full aspect-video object-cover block transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
