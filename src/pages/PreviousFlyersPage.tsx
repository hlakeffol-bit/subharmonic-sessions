import { useMemo, useState } from 'react';
import { ArrowLeft, Maximize2 } from 'lucide-react';
import { previousFlyers, type FlyerCategory } from '../data/previousFlyers';
import { currentSession } from '../data/currentSession';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';
import type { PageRoute } from '../components/Navbar';

interface PreviousFlyersPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

type FilterOption = 'all' | FlyerCategory;

export function PreviousFlyersPage({
  onNavigate,
  onOpenLightbox,
}: PreviousFlyersPageProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const visibleFlyers = useMemo(() => {
    if (filter === 'all') return previousFlyers;
    return previousFlyers.filter((f) => f.category === filter);
  }, [filter]);

  const toLightboxItems = (): LightboxItem[] =>
    visibleFlyers.map((f) => ({
      id: f.id,
      src: f.image,
      alt: f.alt,
      title: f.title,
      edition: f.edition,
      catalogCode: f.catalogCode,
      date: f.time ? `${f.date} • ${f.time}` : f.date,
      venue: f.address ? `${f.venue} — ${f.address}` : f.venue,
      presenters: f.presenters,
      lineup: f.lineupSummary,
      notes: f.notes,
    }));

  const mainCount = previousFlyers.filter((f) => f.category === 'main-flyer').length;
  const bioCount = previousFlyers.filter((f) => f.category === 'artist-spotlight').length;
  const lsCount = previousFlyers.filter((f) => f.category === 'little-sounds').length;

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <button
            id="flyers-back-home-btn"
            type="button"
            className="btn btn--ghost btn--sm"
            style={{ marginBottom: '1.5rem' }}
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            Back to Session IV
          </button>

          <div className="page-hero__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', maxWidth: '680px' }}>
              <span className="mono-label mono-label--red">ARCHIVE // VOL. 1 – VOL. 3</span>
              <h1 className="display-h1">Previous Flyers</h1>
              <p className="section-head__desc">
                All previous Subharmonic Sessions flyers from Volumes 1, 2, and 3 plus artist
                spotlight cards and Little Sounds graphics. Click any flyer to view full-screen.
              </p>
            </div>

            <button
              id="flyers-view-current-btn"
              type="button"
              className="btn btn--primary"
              onClick={() =>
                onOpenLightbox(
                  [
                    {
                      id: 'current-vol-4',
                      src: currentSession.flyer.src,
                      alt: currentSession.flyer.alt,
                      title: currentSession.title,
                      edition: currentSession.editionLabel,
                      catalogCode: 'CURRENT // VOL. 04',
                      date: `${currentSession.dateDisplay} • ${currentSession.timeDisplay}`,
                      venue: `${currentSession.venue.name} — ${currentSession.venue.addressLine1}, ${currentSession.venue.addressLine2}`,
                      presenters: currentSession.presentedBy,
                      lineup: currentSession.djs.map((d) => d.name).join(' · '),
                      notes: `Art by ${currentSession.flyer.artistCredit}.`,
                    },
                  ],
                  0
                )
              }
            >
              <Maximize2 size={14} aria-hidden="true" />
              View Current Session IV Flyer
            </button>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter previous flyers">
              {(
                [
                  { id: 'all', label: `All (${previousFlyers.length})` },
                  { id: 'main-flyer', label: `Event Flyers (${mainCount})` },
                  { id: 'artist-spotlight', label: `Artist Cards (${bioCount})` },
                  { id: 'little-sounds', label: `Little Sounds (${lsCount})` },
                ] as { id: FilterOption; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`flyers-filter-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  className={`filter-tab ${filter === tab.id ? 'filter-tab--active' : ''}`}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="mono-label">CLICK ANY FLYER TO ZOOM</span>
          </div>

          <div className="flyers-grid">
            {visibleFlyers.map((flyer, index) => (
              <article key={flyer.id} id={`flyer-card-${flyer.id}`} className="flyer-card">
                <button
                  type="button"
                  className="flyer-card__poster-btn"
                  onClick={() => onOpenLightbox(toLightboxItems(), index)}
                  aria-label={`Open full-screen view of ${flyer.title}`}
                >
                  <img
                    src={flyer.image}
                    alt={flyer.alt}
                    className="flyer-card__poster-img"
                    loading="lazy"
                  />
                  <span className="flyer-card__hover-pill">
                    <Maximize2 size={11} aria-hidden="true" />
                    Expand
                  </span>
                </button>

                <div className="flyer-card__info">
                  <div className="flyer-card__head">
                    <span className="mono-label mono-label--red">{flyer.catalogCode}</span>
                    <span className="tag">{flyer.edition}</span>
                  </div>
                  <h2 className="display-h3" style={{ fontSize: '1.15rem' }}>
                    {flyer.title}
                  </h2>
                  <p className="flyer-card__lineup">{flyer.lineupSummary}</p>
                  <div className="flyer-card__venue">
                    <span>
                      {flyer.date}
                      {flyer.time ? ` • ${flyer.time}` : ''}
                    </span>
                    <span>{flyer.venue}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EmailSignup />
    </main>
  );
}
