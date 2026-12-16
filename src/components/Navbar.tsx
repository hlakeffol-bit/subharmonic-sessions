import { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';

export type PageRoute = 'home' | 'artists' | 'flyers';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onJumpToEmail: () => void;
}

const navItems: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Current / Vol. IV' },
  { id: 'artists', label: 'Previous Artists' },
  { id: 'flyers', label: 'Previous Flyers' },
];

export function Navbar({ currentPage, onNavigate, onJumpToEmail }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <button
            id="nav-brand-home"
            type="button"
            className="brand-mark"
            onClick={() => handleNav('home')}
            aria-label="Subharmonic Sessions Home"
          >
            <span className="brand-mark__icon" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="4" y="2.5" width="16" height="7" stroke="#f2eee4" strokeWidth="1.6" />
                <line x1="7.5" y1="6" x2="16.5" y2="6" stroke="#de1c1c" strokeWidth="1.8" />
                <rect x="4" y="11" width="16" height="10.5" stroke="#f2eee4" strokeWidth="1.6" />
                <circle cx="12" cy="16.25" r="3" stroke="#de1c1c" strokeWidth="1.6" />
              </svg>
            </span>
            <span className="brand-mark__text">
              <span className="brand-mark__title">Subharmonic</span>
              <span className="brand-mark__sub">Sessions • Lafayette LA</span>
            </span>
          </button>

          <nav className="nav-links" aria-label="Primary Navigation">
            {navItems.map((item) => (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                type="button"
                className={`nav-link ${currentPage === item.id ? 'nav-link--active' : ''}`}
                aria-current={currentPage === item.id ? 'page' : undefined}
                onClick={() => handleNav(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button
              id="nav-join-list-btn"
              type="button"
              className="btn btn--primary btn--sm"
              onClick={onJumpToEmail}
            >
              <Mail size={14} aria-hidden="true" />
              Join Email List
            </button>
            <button
              id="nav-mobile-toggle"
              type="button"
              className="mobile-menu-btn"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`} role="dialog" aria-label="Mobile menu">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${currentPage === item.id ? 'nav-link--active' : ''}`}
            onClick={() => handleNav(item.id)}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          className="btn btn--primary"
          style={{ marginTop: '0.5rem' }}
          onClick={() => {
            setMobileOpen(false);
            onJumpToEmail();
          }}
        >
          <Mail size={15} aria-hidden="true" />
          Join Email List
        </button>
      </div>
    </>
  );
}
