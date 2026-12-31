import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icons } from './Icons';
import newYearBanner from '../assets/newyear-2027-banner.jpg';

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
        {/* Top Branded Header Strip */}
        <div className="ny-head">
          <div className="ny-head-brand">
            <div className="ny-logo-box">
              <img src="/rvscas-logo-128.png" alt="RVS College of Arts and Science" />
            </div>
            <div className="ny-divider" aria-hidden="true" />
            <div className="ny-head-copy">
              <span className="ny-overline">New Year 2027 Edition</span>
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

        {/* Editorial Body + Action Buttons + Rich Artwork Banner */}
        <div className="ny-body">
          <div className="ny-copy">
            <h3>New Year. New Code. New Horizons.</h3>
            <p className="ny-copy-lead">
              Warm wishes from the <strong>Department of MCA</strong>, RVS College of Arts and
              Science.
            </p>
            <p className="ny-copy-sub">
              May 2027 spark fearless ideas, collaborative engineering, and impactful software
              projects.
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

          {/* Rich Custom Celebration Artwork Banner */}
          <div className="ny-banner-frame">
            <img
              src={newYearBanner}
              alt="Happy New Year 2027 — MCA Tech Space Innovate and Build celebration banner"
              className="ny-banner-img"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
