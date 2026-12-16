import { useState } from 'react';
import { Menu, X, Mail } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export type PageRoute = 'portal' | 'home' | 'residents' | 'past' | 'about' | 'team';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onJumpToEmail: () => void;
}

const navItems: { id: Exclude<PageRoute, 'portal'>; label: string }[] = [
  { id: 'home', label: 'Current / Vol. IV' },
  { id: 'residents', label: 'Residents' },
  { id: 'past', label: 'Past Sessions' },
  { id: 'about', label: 'About' },
  { id: 'team', label: 'Team' },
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
        <div className="container site-header__centered">
          {/* Centered Sub Harmonic Sessions Wordmark Over the Top */}
          <div className="site-header__brand-row">
            <button
              id="nav-brand-portal"
              type="button"
              className="brand-mark brand-mark--centered"
              onClick={() => handleNav('home')}
              aria-label="Sub Harmonic Sessions — Current Session IV"
            >
              <img
                src={siteConfig.logoWordmark}
                alt="Sub Harmonic Sessions"
                className="brand-mark__logo"
              />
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

          {/* Centered Navigation Bar Below */}
          <nav className="nav-links nav-links--centered" aria-label="Primary Navigation">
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
            <button
              id="nav-join-list-btn"
              type="button"
              className="btn btn--primary btn--sm"
              onClick={onJumpToEmail}
            >
              <Mail size={13} aria-hidden="true" />
              Email List
            </button>
          </nav>
        </div>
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
      </header>
    </>
  );
}
