import { useEffect, useState } from 'react';
import { Navbar, type PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { FlyerLightbox, type LightboxItem } from './components/FlyerLightbox';
import { LandingPortal } from './pages/LandingPortal';
import { HomePage } from './pages/HomePage';
import { PastSessionsPage } from './pages/PastSessionsPage';
import { PhotosPage } from './pages/PhotosPage';
import { pastSessions, type PastSessionId } from './data/pastSessions';
import { photoGalleries, type PhotoGalleryId } from './data/photoGalleries';

function parseHashState(): {
  page: PageRoute;
  pastId: PastSessionId;
  photoGalleryId: PhotoGalleryId;
} {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();

  if (
    hash === 'current' ||
    hash === 'home' ||
    hash === 'sessions' ||
    hash === 'current-djs' ||
    hash === 'email-signup'
  ) {
    return { page: 'home', pastId: 'vol-3', photoGalleryId: 'vol-2' };
  }

  if (hash === 'photos' || hash === 'gallery' || hash === 'photos/vol-2') {
    return { page: 'photos', pastId: 'vol-3', photoGalleryId: 'vol-2' };
  }
  if (hash === 'photos/vol-1') {
    return { page: 'photos', pastId: 'vol-3', photoGalleryId: 'vol-1' };
  }
  if (hash === 'photos/vol-3') {
    return { page: 'photos', pastId: 'vol-3', photoGalleryId: 'vol-3' };
  }
  if (hash === 'photos/other-nights') {
    return { page: 'photos', pastId: 'vol-3', photoGalleryId: 'other-nights' };
  }

  if (hash === 'past/vol-1' || hash === 'vol-1') {
    return { page: 'past', pastId: 'vol-1', photoGalleryId: 'vol-2' };
  }
  if (hash === 'past/vol-2' || hash === 'vol-2') {
    return { page: 'past', pastId: 'vol-2', photoGalleryId: 'vol-2' };
  }
  if (
    hash === 'past' ||
    hash === 'past/vol-3' ||
    hash === 'vol-3' ||
    hash === 'artists' ||
    hash === 'previous-artists' ||
    hash === 'flyers' ||
    hash === 'previous-flyers'
  ) {
    return { page: 'past', pastId: 'vol-3', photoGalleryId: 'vol-2' };
  }

  return { page: 'portal', pastId: 'vol-3', photoGalleryId: 'vol-2' };
}

export function App() {
  const initial = parseHashState();
  const [page, setPage] = useState<PageRoute>(initial.page);
  const [activePastSession, setActivePastSession] = useState<PastSessionId>(initial.pastId);
  const [activePhotoGallery, setActivePhotoGallery] = useState<PhotoGalleryId>(
    initial.photoGalleryId
  );
  const [lightbox, setLightbox] = useState<{
    items: LightboxItem[];
    index: number;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHashState();
      setPage(next.page);
      if (next.page === 'past') {
        setActivePastSession(next.pastId);
      } else if (next.page === 'photos') {
        setActivePhotoGallery(next.photoGalleryId);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (page === 'portal') {
      document.title = 'SUBHARMONIC SESSIONS';
    } else if (page === 'home') {
      document.title = 'SUBHARMONIC SESSIONS IV — Current Flyer & Lineup';
    } else if (page === 'photos') {
      const currentGallery = photoGalleries.find((g) => g.id === activePhotoGallery);
      document.title = `${currentGallery?.tabLabel ?? 'Photos'} — SUBHARMONIC SESSIONS`;
    } else {
      const currentPast = pastSessions.find((s) => s.id === activePastSession);
      document.title = `${currentPast?.title ?? 'Past Sessions'} — SUBHARMONIC SESSIONS`;
    }
  }, [page, activePastSession, activePhotoGallery]);

  const navigateTo = (nextPage: PageRoute) => {
    setPage(nextPage);
    const nextHash =
      nextPage === 'portal'
        ? '#/'
        : nextPage === 'home'
          ? '#/current'
          : nextPage === 'photos'
            ? `#/photos/${activePhotoGallery}`
            : `#/past/${activePastSession}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPastSession = (sessionId: PastSessionId) => {
    setActivePastSession(sessionId);
    setPage('past');
    const nextHash = `#/past/${sessionId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectPastSession = (sessionId: PastSessionId) => {
    setActivePastSession(sessionId);
    const nextHash = `#/past/${sessionId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  };

  const selectPhotoGallery = (galleryId: PhotoGalleryId) => {
    setActivePhotoGallery(galleryId);
    const nextHash = `#/photos/${galleryId}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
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

  const activeSessionObj =
    pastSessions.find((s) => s.id === activePastSession) ?? pastSessions[0];
  const themeClass =
    page === 'past'
      ? `theme-shell ${activeSessionObj.themeClass}`
      : 'theme-shell session-theme-current';

  return (
    <div className={themeClass}>
      <Navbar
        currentPage={page}
        onNavigate={navigateTo}
        onJumpToEmail={jumpToEmail}
      />

      {page === 'home' && (
        <HomePage
          onOpenPastSession={openPastSession}
          onJumpToEmail={jumpToEmail}
          onOpenLightbox={openLightbox}
        />
      )}

      {page === 'past' && (
        <PastSessionsPage
          activeSessionId={activePastSession}
          onSelectSession={selectPastSession}
          onNavigate={navigateTo}
          onOpenLightbox={openLightbox}
        />
      )}

      {page === 'photos' && (
        <PhotosPage
          activeGalleryId={activePhotoGallery}
          onSelectGallery={selectPhotoGallery}
          onOpenPastSession={openPastSession}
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
