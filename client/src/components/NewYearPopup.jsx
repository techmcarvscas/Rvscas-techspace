import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from './Icons';

const STORAGE_KEY = 'rvscas_techspace_newyear_2027_dismissed';

export function NewYearPopup({ disabled = false }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (disabled) return undefined;
    try {
      if (sessionStorage.getItem(STORAGE_KEY) !== '1') {
        const timer = window.setTimeout(() => setOpen(true), 240);
        return () => window.clearTimeout(timer);
      }
    } catch {
      setOpen(true);
    }
    return undefined;
  }, [disabled]);

  const dismiss = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore private-browsing storage restrictions
    }
  };

  useEffect(() => {
    if (!open || disabled) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        dismiss();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, disabled]);

  if (!open || disabled) return null;

  const handleExploreProjects = () => {
    dismiss();
    navigate('/projects');
  };

  return (
    <div
      className="ny-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ny2027-main-title"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) dismiss();
      }}
    >
      <div className="ny-modal">
        {/* Top Branded Header Strip (matching reference popup design) */}
        <div className="ny-head">
          <div className="ny-head-brand">
            <div className="ny-logo-box">
              <img src="/rvscas-logo-128.png" alt="RVS College of Arts and Science" />
            </div>
            <div className="ny-divider" aria-hidden="true" />
            <div className="ny-head-copy">
              <span className="ny-overline">New Year 2027 Celebration</span>
              <h2 id="ny2027-main-title">Welcome to RVSCAS Tech Space</h2>
            </div>
          </div>

          <button
            type="button"
            className="ny-close"
            onClick={dismiss}
            aria-label="Close New Year greeting"
          >
            <Icons.Close size={19} />
          </button>
        </div>

        {/* Center Greeting Body & Dual CTA Buttons */}
        <div className="ny-body">
          <div className="ny-copy">
            <h3>Wishing You a Happy New Year 2027!</h3>
            <p>
              Warm New Year wishes from the <strong>Department of MCA</strong>, RVS College of Arts
              and Science. May 2027 spark bold ideas, collaborative engineering, and impactful
              software projects.
            </p>
          </div>

          <div className="ny-actions">
            <button type="button" className="btn ny-btn-primary" onClick={handleExploreProjects}>
              <span>Explore Projects</span>
              <Icons.ArrowUpRight size={16} />
            </button>
            <button type="button" className="btn ny-btn-gold" onClick={dismiss}>
              Continue to Website
            </button>
          </div>

          {/* Festive Celebration Poster Banner */}
          <div className="ny-poster">
            <div className="ny-poster-wing ny-poster-left" aria-hidden="true">
              <span className="ny-wing-tag">RVS CAS</span>
              <span className="ny-wing-sub">School of Computer Studies</span>
            </div>

            <div className="ny-poster-center">
              <svg viewBox="0 0 220 150" className="ny-poster-svg" aria-hidden="true">
                <path d="M25 32 L28 40 L36 43 L28 46 L25 54 L22 46 L14 43 L22 40 Z" fill="#7C0201" />
                <path d="M190 24 L192 30 L198 32 L192 34 L190 40 L188 34 L182 32 L188 30 Z" fill="#7C0201" />
                <circle cx="110" cy="75" r="58" stroke="#7C0201" strokeWidth="1" strokeDasharray="4 6" fill="none" />
              </svg>
              <span className="ny-poster-pill">Happy New Year</span>
              <div className="ny-poster-year">2027</div>
              <p className="ny-poster-motto">Think · Engineer · Ship</p>
              <p className="ny-poster-note">New Ideas · Student Innovation · Live Impact</p>
            </div>

            <div className="ny-poster-wing ny-poster-right" aria-hidden="true">
              <span className="ny-wing-tag">MCA Tech Space</span>
              <span className="ny-wing-sub">Sulur, Coimbatore</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
