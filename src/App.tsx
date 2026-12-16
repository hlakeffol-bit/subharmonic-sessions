import { useEffect, useState } from 'react';
import { Navbar, type PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { FlyerLightbox, type LightboxItem } from './components/FlyerLightbox';
import { LandingPortal } from './pages/LandingPortal';
import { HomePage } from './pages/HomePage';
import { PreviousArtistsPage } from './pages/PreviousArtistsPage';
import { PreviousFlyersPage } from './pages/PreviousFlyersPage';

function parseHashRoute(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (
    hash === 'current' ||
    hash === 'home' ||
    hash === 'sessions' ||
    hash === 'current-djs' ||
    hash === 'email-signup'
  ) {
    return 'home';
  }
  if (hash === 'artists' || hash === 'previous-artists') return 'artists';
  if (hash === 'flyers' || hash === 'previous-flyers') return 'flyers';
  return 'portal';
}

export function App() {
  const [page, setPage] = useState<PageRoute>(() => parseHashRoute());
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setPage(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const titles: Record<PageRoute, string> = {
      portal: 'SUBHARMONIC SESSIONS',
      home: 'SUBHARMONIC SESSIONS IV — Current Flyer & Lineup',
      artists: 'Previous Artists — SUBHARMONIC SESSIONS',
      flyers: 'Previous Flyers — SUBHARMONIC SESSIONS',
    };
    document.title = titles[page];
  }, [page]);

  const navigateTo = (nextPage: PageRoute) => {
    setPage(nextPage);
    const hashMap: Record<PageRoute, string> = {
      portal: '#/',
      home: '#/current',
      artists: '#/artists',
      flyers: '#/flyers',
    };
    const nextHash = hashMap[nextPage];
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToEmail = () => {
    const el = document.getElementById('email-signup');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const input = document.getElementById('signup-email') as HTMLInputElement | null;
        input?.focus({ preventScroll: true });
      }, 450);
    }
  };

  const openLightbox = (items: LightboxItem[], startIndex: number) => {
    setLightbox({ items, index: startIndex });
  };

  if (page === 'portal') {
    return <LandingPortal onEnter={() => navigateTo('home')} />;
  }

  return (
    <div className="session-theme-current">
      <Navbar
        currentPage={page}
        onNavigate={navigateTo}
        onJumpToEmail={jumpToEmail}
      />

      {page === 'home' && (
        <HomePage
          onNavigate={navigateTo}
          onJumpToEmail={jumpToEmail}
          onOpenLightbox={openLightbox}
        />
      )}

      {page === 'artists' && (
        <PreviousArtistsPage
          onNavigate={navigateTo}
          onOpenLightbox={openLightbox}
        />
      )}

      {page === 'flyers' && (
        <PreviousFlyersPage
          onNavigate={navigateTo}
          onOpenLightbox={openLightbox}
        />
      )}

      <Footer onNavigate={navigateTo} onJumpToEmail={jumpToEmail} />

      {lightbox && (
        <FlyerLightbox
          items={lightbox.items}
          activeIndex={lightbox.index}
          onClose={() => setLightbox(null)}
          onChangeIndex={(index) => setLightbox((prev) => (prev ? { ...prev, index } : null))}
        />
      )}
    </div>
  );
}

export default App;
