import { ArrowLeft, ArrowUpRight, Maximize2, MapPin, Calendar, Clock } from 'lucide-react';
import { pastSessions, type PastSessionId } from '../data/pastSessions';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';
import type { PageRoute } from '../components/Navbar';

interface PastSessionsPageProps {
  activeSessionId: PastSessionId;
  onSelectSession: (id: PastSessionId) => void;
  onNavigate: (page: PageRoute) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function PastSessionsPage({
  activeSessionId,
  onSelectSession,
  onNavigate,
  onOpenLightbox,
}: PastSessionsPageProps) {
  const session =
    pastSessions.find((s) => s.id === activeSessionId) ?? pastSessions[0];

  const openSessionFlyerGallery = (startIndex = 0) => {
    const items: LightboxItem[] = [
      {
        id: `${session.id}-flyer`,
        src: session.flyer.image,
        alt: session.flyer.alt,
        title: session.title,
        edition: session.shortLabel,
        date: `${session.date} • ${session.time}`,
        venue: `${session.venue} — ${session.address}`,
        presenters: session.presenters,
        lineup: session.artists.map((a) => a.name).join(' · '),
      },
      ...(session.extras ?? []).map((ex) => ({
        id: ex.id,
        src: ex.image,
        alt: ex.alt,
        title: ex.title,
        edition: session.shortLabel,
        date: session.date,
        venue: session.venue,
        presenters: session.presenters,
      })),
    ];
    onOpenLightbox(items, startIndex);
  };

  const sessionArtistCards: LightboxItem[] = session.artists
    .filter((a) => Boolean(a.cardImage))
    .map((a) => ({
      id: a.id,
      src: a.cardImage!,
      alt: a.cardAlt ?? `${a.name} artist card`,
      title: `${a.name} — ${session.shortLabel}`,
      edition: session.shortLabel,
      date: session.date,
      venue: session.venue,
      lineup: a.genres.join(' · '),
      notes: a.bio,
    }));

  const openArtistCard = (artistId: string) => {
    const idx = sessionArtistCards.findIndex((item) => item.id === artistId);
    if (idx >= 0) {
      onOpenLightbox(sessionArtistCards, idx);
    }
  };

  return (
    <main>
      {/* TOP SESSION PICKER — NO "ALL" TAB, JUST THE 3 SESSIONS */}
      <section className="page-hero">
        <div className="container">
          <button
            id="past-back-current-btn"
            type="button"
            className="btn btn--ghost btn--sm"
            style={{ marginBottom: '1.35rem' }}
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Session IV
          </button>

          <div className="page-hero__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxWidth: '660px' }}>
              <span className="mono-label mono-label--red">PAST SESSIONS // ARCHIVE</span>
              <h1 className="display-h1">Previous Sessions</h1>
              <p className="section-head__desc">
                Select a volume below to view its flyer, lineup, and artist cards—the whole page
                shifts to match each session’s original artwork and vibe.
              </p>
            </div>
          </div>

          <div className="session-switcher" role="tablist" aria-label="Choose a past Sub Harmonic Session">
            {pastSessions.map((item) => {
              const isActive = item.id === session.id;
              return (
                <button
                  key={item.id}
                  id={`session-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab session-switcher__tab ${isActive ? 'filter-tab--active' : ''}`}
                  onClick={() => onSelectSession(item.id)}
                >
                  <span className="session-switcher__title">{item.tabLabel}</span>
                  <span className="session-switcher__meta">
                    {item.date} · {item.artists.length} DJs
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SELECTED SESSION FLYER & DETAILS */}
      <section className="section section--tight">
        <div className="container">
          {session.id === 'vol-3' && <div className="session-laser-bar" style={{ marginBottom: '1.75rem' }} />}

          <div className="past-session-hero">
            <div className="past-flyer-frame">
              <button
                id={`inspect-${session.id}-flyer-btn`}
                type="button"
                className="current-flyer-frame__btn"
                onClick={() => openSessionFlyerGallery(0)}
                aria-label={`Inspect full-screen ${session.title} flyer`}
              >
                <img
                  src={session.flyer.image}
                  alt={session.flyer.alt}
                  className="current-flyer-frame__img"
                />
                <span className="current-flyer-frame__zoom">
                  <Maximize2 size={13} aria-hidden="true" />
                  Inspect Flyer
                </span>
              </button>
            </div>

            <div className="past-session-details">
              <span className="mono-label mono-label--red">
                {session.shortLabel} // {session.date}
              </span>
              <h2 className="display-h2">{session.title}</h2>
              <p className="section-head__desc">{session.summary}</p>

              <div className="hero__meta-grid" style={{ marginTop: '0.35rem' }}>
                <div className="meta-cell">
                  <span className="mono-label">
                    <Calendar size={12} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
                    Date
                  </span>
                  <span className="meta-cell__val">{session.date}</span>
                </div>
                <div className="meta-cell">
                  <span className="mono-label">
                    <Clock size={12} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
                    Hours
                  </span>
                  <span className="meta-cell__val">{session.time}</span>
                </div>
                <div className="meta-cell">
                  <span className="mono-label">
                    <MapPin size={12} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
                    Venue
                  </span>
                  <span className="meta-cell__val">{session.venue}</span>
                  <span className="meta-cell__sub">{session.address}</span>
                </div>
                <div className="meta-cell">
                  <span className="mono-label">Presented By</span>
                  <span className="meta-cell__val">{session.presenters}</span>
                </div>
              </div>

              {session.extras && session.extras.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem', marginTop: '0.35rem' }}>
                  {session.extras.map((ex, idx) => (
                    <button
                      key={ex.id}
                      type="button"
                      className="btn btn--ghost btn--sm"
                      onClick={() => openSessionFlyerGallery(idx + 1)}
                    >
                      <Maximize2 size={13} aria-hidden="true" />
                      View {ex.title}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* DJS UNDERNEATH FOR THIS SPECIFIC SESSION */}
          <div className="past-lineup-head">
            <div>
              <span className="mono-label mono-label--red">
                {session.shortLabel} LINEUP ({session.artists.length} ARTISTS)
              </span>
              <h3 className="display-h2" style={{ marginTop: '0.35rem' }}>
                {session.shortLabel} DJs
              </h3>
            </div>
          </div>

          <div className="alumni-grid">
            {[...session.artists]
              .sort((a, b) => {
                const aHead = a.isHeadliner || a.role.toLowerCase().includes('headliner') ? 0 : 1;
                const bHead = b.isHeadliner || b.role.toLowerCase().includes('headliner') ? 0 : 1;
                return aHead - bHead;
              })
              .map((artist) => {
                const isHeadliner =
                  Boolean(artist.isHeadliner) || artist.role.toLowerCase().includes('headliner');

                return (
                  <article
                    key={artist.id}
                    id={`past-artist-${artist.id}`}
                    className={`alumni-card ${artist.cardImage ? 'alumni-card--with-card' : ''} ${
                      isHeadliner ? 'alumni-card--headliner' : ''
                    }`}
                  >
                    {artist.cardImage && (
                      <button
                        type="button"
                        className="alumni-card__media"
                        onClick={() => openArtistCard(artist.id)}
                        aria-label={`Inspect ${session.shortLabel} card for ${artist.name}`}
                      >
                        <img
                          src={artist.thumbImage ?? artist.cardImage}
                          alt={artist.cardAlt ?? artist.name}
                        />
                        <span className="alumni-card__media-badge">
                          <Maximize2 size={10} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                          Full Card
                        </span>
                      </button>
                    )}

                    <div className="alumni-card__body">
                      <div className="alumni-card__meta">
                        <span className="tag tag--red">{artist.role}</span>
                        {artist.setSlot && <span className="tag">{artist.setSlot}</span>}
                        <span className="mono-label">{artist.origin}</span>
                      </div>

                      <h4
                        className={`display-h3 ${isHeadliner ? 'alumni-card__name--headliner' : ''}`}
                        style={{ fontSize: isHeadliner ? undefined : '1.55rem', textTransform: 'uppercase' }}
                      >
                        {artist.name}
                      </h4>

                      <p className="alumni-card__bio">{artist.bio}</p>

                  <div className="dj-card__tags">
                    {artist.genres.map((genre) => (
                      <span key={genre} className="tag">
                        {genre}
                      </span>
                    ))}
                  </div>

                  {(artist.links?.length || artist.cardImage) && (
                    <div className="dj-card__links" style={{ marginTop: 'auto', paddingTop: '0.35rem' }}>
                      {artist.links?.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn--ghost btn--sm"
                        >
                          {link.label}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </a>
                      ))}
                      {artist.cardImage && (
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() => openArtistCard(artist.id)}
                        >
                          View {session.shortLabel} Card
                        </button>
                      )}
                    </div>
                  )}
                    </div>
                  </article>
                );
              })}
          </div>
        </div>
      </section>

      <EmailSignup />
    </main>
  );
}
