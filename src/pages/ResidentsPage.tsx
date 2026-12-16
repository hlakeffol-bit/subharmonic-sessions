import { ArrowLeft, ArrowUpRight, Maximize2 } from 'lucide-react';
import { residentDjs, residentsPageCopy, type ResidentDJ } from '../data/residents';
import type { PastSessionId } from '../data/pastSessions';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';
import type { PageRoute } from '../components/Navbar';

interface ResidentsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenPastSession: (id: PastSessionId) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

function toLightboxItems(dj: ResidentDJ): LightboxItem[] {
  return dj.cards.map((card) => ({
    id: card.id,
    src: card.src,
    alt: card.alt,
    title: `${dj.name} — ${card.label}`,
    edition: card.edition,
    date: card.date,
    lineup: dj.genres.join(' · '),
    notes: dj.bio,
  }));
}

export function ResidentsPage({ onNavigate, onOpenPastSession, onOpenLightbox }: ResidentsPageProps) {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <button
            id="residents-back-btn"
            type="button"
            className="btn btn--ghost btn--sm"
            style={{ marginBottom: '1.35rem' }}
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft size={14} /> Back to Session IV
          </button>
          <div className="page-hero__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxWidth: '760px' }}>
              <span className="mono-label mono-label--red">{residentsPageCopy.eyebrow}</span>
              <h1 className="display-h1">{residentsPageCopy.heading}</h1>
            </div>
          </div>
          <div className="residents-dedication">
            <p className="residents-dedication__lead">{residentsPageCopy.dedicationLead}</p>
            <p className="residents-dedication__body">{residentsPageCopy.dedicationBody}</p>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="residents-grid">
            {residentDjs.map((dj) => {
              const items = toLightboxItems(dj);
              return (
                <article key={dj.id} id={`resident-${dj.id}`} className="resident-card">
                  {dj.thumbImage ? (
                    <button
                      type="button"
                      className="resident-card__media"
                      onClick={() => items.length && onOpenLightbox(items, 0)}
                      aria-label={`View ${dj.name} artist cards`}
                    >
                      <img src={dj.thumbImage} alt={dj.thumbAlt ?? dj.name} loading="lazy" />
                      {items.length > 0 && (
                        <span className="alumni-card__media-badge">
                          <Maximize2 size={11} />{' '}
                          {items.length === 1 ? 'Full Card' : `${items.length} Cards`}
                        </span>
                      )}
                    </button>
                  ) : (
                    <div className="resident-card__monogram" aria-hidden="true">
                      <span className="resident-card__monogram-name">{dj.name}</span>
                      <span className="mono-label">RESIDENT DJ</span>
                    </div>
                  )}

                  <div className="resident-card__body">
                    <div className="dj-card__tags">
                      <span className="tag tag--red">Resident DJ</span>
                      <span className="tag">{dj.origin}</span>
                    </div>
                    <h2 className="display-h3 resident-card__name">{dj.name}</h2>
                    <p className="alumni-card__bio">{dj.bio}</p>
                    <div className="dj-card__tags">
                      {dj.genres.map((g) => (
                        <span key={g} className="tag">
                          {g}
                        </span>
                      ))}
                    </div>

                    <div className="resident-card__sessions">
                      <span className="mono-label">Played</span>
                      {dj.sessions.map((s) => (
                        <button
                          key={s.label}
                          type="button"
                          className="resident-session-pill"
                          onClick={() =>
                            s.target === 'home' ? onNavigate('home') : onOpenPastSession(s.target)
                          }
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>

                    {(items.length > 0 || (dj.links && dj.links.length > 0)) && (
                      <div className="dj-card__links">
                        {items.length > 0 && (
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            onClick={() => onOpenLightbox(items, 0)}
                          >
                            View Cards <Maximize2 size={12} />
                          </button>
                        )}
                        {dj.links?.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn--ghost btn--sm"
                          >
                            {link.label} <ArrowUpRight size={12} />
                          </a>
                        ))}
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
