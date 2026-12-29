import { useLocation, useNavigate } from 'react-router-dom';
import { Icons } from './Icons';

export const BETA_SITE_URL = '/beta';
export const FEEDBACK_URL = '/website-feedback';

const ALLOWED_HOSTNAMES = new Set([
  'techmcarvscas.in',
  'www.techmcarvscas.in',
  'rvscasmcafsd2k25.in',
  'www.rvscasmcafsd2k25.in',
  'localhost',
  '127.0.0.1',
  '[::1]',
]);

const BLOCKED_HOSTNAMES = new Set([
  'mcatechspace.in',
  'www.mcatechspace.in',
]);

export function isBetaAnnouncementAllowed(hostname = window.location.hostname) {
  const host = String(hostname || '').toLowerCase();
  if (BLOCKED_HOSTNAMES.has(host)) return false;
  if (host.endsWith('.vercel.app') || host.endsWith('.netlify.app')) return true;
  return ALLOWED_HOSTNAMES.has(host);
}

export function BetaNavButton() {
  const { pathname } = useLocation();

  if (!isBetaAnnouncementAllowed() || pathname.toLowerCase().startsWith('/admin')) {
    return null;
  }

  return (
    <div className="beta-nav-wrap">
      <a
        href={BETA_SITE_URL}
        className="beta-nav-btn"
        aria-label="Open Beta website"
      >
        <span className="beta-status-dot" aria-hidden="true" />
        <span className="beta-nav-label-desktop">Beta</span>
        <span className="beta-nav-label-mobile">Beta</span>
        <Icons.ArrowUpRight size={14} className="beta-nav-chevron" aria-hidden="true" />
      </a>
    </div>
  );
}

export function BetaAnnouncementCard() {
  const navigate = useNavigate();

  if (!isBetaAnnouncementAllowed()) return null;

  const handleFeedbackClick = (e) => {
    e.preventDefault();
    navigate('/website-feedback');
  };

  return (
    <section className="beta-banner-section" aria-labelledby="beta-card-heading">
      <div className="container">
          <div className="beta-card">
            <div className="beta-card-icon" aria-hidden="true">
              <Icons.Rocket size={26} />
            </div>

            <div className="beta-card-content">
              <div className="beta-card-badge">
                <span className="beta-status-dot" aria-hidden="true" />
                <span>BETA RELEASE</span>
              </div>
              <h2 id="beta-card-heading" className="beta-card-title">
                Introducing MCA Tech Space
              </h2>
              <p className="beta-card-desc">
                Explore the beta version of our new website and share your valuable suggestions to help us improve.
              </p>
            </div>

            <div className="beta-card-actions">
              <a
                href={BETA_SITE_URL}
                className="beta-card-btn-primary"
              >
                <span>Explore Website</span>
                <Icons.ArrowUpRight size={16} />
              </a>
              <a
                href={FEEDBACK_URL}
                onClick={handleFeedbackClick}
                className="beta-card-btn-secondary"
              >
                <Icons.MessageSquare size={16} />
                <span>Give Feedback</span>
              </a>
            </div>
          </div>
      </div>
    </section>
  );
}
