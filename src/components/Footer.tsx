import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onJumpToEmail: () => void;
}

export function Footer({ onNavigate, onJumpToEmail }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="mono-label mono-label--red">{siteConfig.tagline}</div>
            <img
              src={siteConfig.logoWordmark}
              alt={siteConfig.brandName}
              className="footer-wordmark"
            />
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', maxWidth: '42ch', marginTop: '0.6rem' }}>
              {siteConfig.subtitle}
            </p>
            <div className="footer-logos">
              <img
                src={siteConfig.partnerLogos[0].src}
                alt="Little Sounds"
                className="footer-logo-ls"
              />
              <img
                src={siteConfig.partnerLogos[1].src}
                alt="Duck N' Moose Productions"
                className="footer-logo-dnm"
              />
            </div>
          </div>

          <div>
            <h4 className="footer-col-title">Pages</h4>
            <ul className="footer-links">
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('portal')}
                >
                  Entrance Screen
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('home')}
                >
                  Current Session IV &amp; DJs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('residents')}
                >
                  Resident DJs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('past')}
                >
                  Past Sessions (Vol. 1 – Vol. 3)
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('about')}
                >
                  About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => onNavigate('team')}
                >
                  Meet the Team
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={onJumpToEmail}
                >
                  Email List
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Links</h4>
            <ul className="footer-links">
              {siteConfig.socialLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noreferrer">
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="https://maps.google.com/?q=130+N+Ambassador+Caffery+Pkwy+Scott+LA+70583"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>The Pit — Scott / Lafayette, LA</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Sub Harmonic Sessions • Little Sounds × Duck N’ Moose Productions</span>
          <span>Lafayette, LA • {siteConfig.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
