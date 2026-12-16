import { useEffect, useRef, useState } from 'react';
import { Navbar, type PageRoute } from './components/Navbar';
import { Footer } from './components/Footer';
import { FlyerLightbox, type LightboxItem } from './components/FlyerLightbox';
import { LandingPortal } from './pages/LandingPortal';
import { HomePage } from './pages/HomePage';
import { PastSessionsPage } from './pages/PastSessionsPage';
import { ResidentsPage } from './pages/ResidentsPage';
import { AboutPage } from './pages/AboutPage';
import { TeamPage } from './pages/TeamPage';
import { pastSessions, type PastSessionId } from './data/pastSessions';

function parseHashState(): { page: PageRoute; pastId: PastSessionId } {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();

  if (
    hash === 'current' ||
    hash === 'home' ||
    hash === 'sessions' ||
    hash === 'current-djs' ||
    hash === 'email-signup'
  ) {
    return { page: 'home', pastId: 'vol-3' };
  }

  if (hash === 'residents' || hash === 'resident-djs' || hash === 'resident') {
    return { page: 'residents', pastId: 'vol-3' };
  }

  if (hash === 'about') {
    return { page: 'about', pastId: 'vol-3' };
  }

  if (hash === 'team' || hash === 'meet-the-team') {
    return { page: 'team', pastId: 'vol-3' };
  }

  if (hash === 'past/vol-1' || hash === 'vol-1') {
    return { page: 'past', pastId: 'vol-1' };
  }
  if (hash === 'past/vol-2' || hash === 'vol-2') {
    return { page: 'past', pastId: 'vol-2' };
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
    return { page: 'past', pastId: 'vol-3' };
  }

  return { page: 'portal', pastId: 'vol-3' };
}

export function App() {
  const initial = parseHashState();
  const [page, setPage] = useState<PageRoute>(initial.page);
  const [activePastSession, setActivePastSession] = useState<PastSessionId>(initial.pastId);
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
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const isFirstRoute = useRef(true);

  useEffect(() => {
    if (page === 'portal') {
      document.title = 'SUB HARMONIC SESSIONS';
    } else if (page === 'residents') {
      document.title = 'Resident DJs — SUB HARMONIC SESSIONS';
    } else if (page === 'about') {
      document.title = 'About — SUB HARMONIC SESSIONS';
    } else if (page === 'team') {
      document.title = 'Meet the Team — SUB HARMONIC SESSIONS';
    } else if (page === 'home') {
      document.title = 'SUB HARMONIC SESSIONS IV — Current Flyer & Lineup';
    } else {
      const currentPast = pastSessions.find((s) => s.id === activePastSession);
      document.title = `${currentPast?.title ?? 'Past Sessions'} — SUB HARMONIC SESSIONS`;
    }

    if (isFirstRoute.current) {
      isFirstRoute.current = false;
      return;
    }

    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (typeof gtag === 'function') {
      const routePath =
        page === 'portal'
          ? '/'
          : page === 'past'
            ? `/past/${activePastSession}`
            : `/${page === 'home' ? 'current' : page}`;
      gtag('event', 'page_view', {
        page_path: routePath,
        page_title: document.title,
      });
    }
  }, [page, activePastSession]);

  const navigateTo = (nextPage: PageRoute) => {
    setPage(nextPage);
    const nextHash =
      nextPage === 'portal'
        ? '#/'
        : nextPage === 'home'
          ? '#/current'
          : nextPage === 'residents'
            ? '#/residents'
            : nextPage === 'about'
              ? '#/about'
              : nextPage === 'team'
                ? '#/team'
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
      : page === 'residents' || page === 'about' || page === 'team'
        ? 'theme-shell session-theme-vol1'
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

      {page === 'residents' && (
        <ResidentsPage
          onNavigate={navigateTo}
          onOpenPastSession={openPastSession}
          onOpenLightbox={openLightbox}
        />
      )}

      {page === 'about' && <AboutPage onNavigate={navigateTo} />}

      {page === 'team' && <TeamPage onNavigate={navigateTo} onOpenLightbox={openLightbox} />}

      {page === 'past' && (
        <PastSessionsPage
          activeSessionId={activePastSession}
          onSelectSession={selectPastSession}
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
