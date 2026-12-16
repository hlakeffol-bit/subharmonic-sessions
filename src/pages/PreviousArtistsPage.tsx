import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Maximize2, Search } from 'lucide-react';
import { archiveSessionNotes, previousArtists } from '../data/previousArtists';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';
import type { PageRoute } from '../components/Navbar';

interface PreviousArtistsPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

type EditionFilter = 'all' | 'Vol. 3' | 'Vol. 2' | 'Vol. 1';

export function PreviousArtistsPage({
  onNavigate,
  onOpenLightbox,
}: PreviousArtistsPageProps) {
  const [editionFilter, setEditionFilter] = useState<EditionFilter>('all');
  const [query, setQuery] = useState('');

  const filteredArtists = useMemo(() => {
    const q = query.trim().toLowerCase();
    return previousArtists.filter((artist) => {
      const matchesEdition =
        editionFilter === 'all' || artist.editions.includes(editionFilter);
      if (!matchesEdition) return false;
      if (!q) return true;
      return (
        artist.name.toLowerCase().includes(q) ||
        artist.origin.toLowerCase().includes(q) ||
        artist.venuePlayed.toLowerCase().includes(q) ||
        artist.genres.some((g) => g.toLowerCase().includes(q))
      );
    });
  }, [editionFilter, query]);

  const bioCardLightboxItems: LightboxItem[] = useMemo(
    () =>
      previousArtists
        .filter((a) => Boolean(a.bioCardImage))
        .map((a) => ({
          id: `bio-${a.id}`,
          src: a.bioCardImage!,
          alt: a.bioCardAlt ?? `${a.name} artist card`,
          title: `${a.name} — ${a.role}`,
          edition: a.editions.join(' · '),
          date: a.datePlayed,
          venue: a.venuePlayed,
          lineup: a.genres.join(' · '),
          notes: a.bio,
        })),
    []
  );

  const openArtistBioCard = (artistId: string) => {
    const idx = bioCardLightboxItems.findIndex((item) => item.id === `bio-${artistId}`);
    if (idx >= 0) {
      onOpenLightbox(bioCardLightboxItems, idx);
    }
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <button
            id="artists-back-home-btn"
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
              <h1 className="display-h1">Previous Artists</h1>
              <p className="section-head__desc">
                Every DJ and producer who has played Subharmonic Sessions Volumes 1, 2, and 3 across
                Freetown Boom Boom Room and Tsunami in Lafayette.
              </p>
            </div>

            <div className="page-hero__stats">
              <div className="stat-block">
                <span className="stat-block__num">{previousArtists.length}</span>
                <span className="mono-label">Past Artists</span>
              </div>
              <div className="stat-block">
                <span className="stat-block__num">3</span>
                <span className="mono-label">Past Volumes</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-tabs" role="tablist" aria-label="Filter previous artists by volume">
              {(
                [
                  { id: 'all', label: `All (${previousArtists.length})` },
                  { id: 'Vol. 3', label: 'Vol. 3 — Tsunami' },
                  { id: 'Vol. 2', label: 'Vol. 2 — Freetown' },
                  { id: 'Vol. 1', label: 'Vol. 1 — Freetown' },
                ] as { id: EditionFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  id={`artists-filter-${tab.id.replace(/\W+/g, '-').toLowerCase()}`}
                  type="button"
                  role="tab"
                  aria-selected={editionFilter === tab.id}
                  className={`filter-tab ${editionFilter === tab.id ? 'filter-tab--active' : ''}`}
                  onClick={() => setEditionFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="search-input-wrap">
              <Search size={15} aria-hidden="true" />
              <label htmlFor="artists-search" className="sr-only">
                Search previous artists by name, city, or genre
              </label>
              <input
                id="artists-search"
                type="search"
                className="search-input"
                placeholder="Search artist, city, or genre..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          {filteredArtists.length === 0 ? (
            <div
              style={{
                padding: '3rem 1.5rem',
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-surface)',
                textAlign: 'center',
              }}
            >
              <p style={{ margin: '0 0 1rem', color: 'var(--text-secondary)' }}>
                No previous artists matched “{query}”.
              </p>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  setQuery('');
                  setEditionFilter('all');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="alumni-grid">
              {filteredArtists.map((artist) => (
                <article
                  key={artist.id}
                  id={`alumni-${artist.id}`}
                  className={`alumni-card ${artist.bioCardImage ? 'alumni-card--with-card' : ''}`}
                >
                  {artist.bioCardImage && (
                    <button
                      type="button"
                      className="alumni-card__media"
                      onClick={() => openArtistBioCard(artist.id)}
                      aria-label={`Inspect official card for ${artist.name}`}
                    >
                      <img
                        src={artist.thumbImage ?? artist.bioCardImage}
                        alt={artist.bioCardAlt ?? artist.name}
                      />
                      <span className="alumni-card__media-badge">
                        <Maximize2 size={10} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                        Full Card
                      </span>
                    </button>
                  )}

                  <div className="alumni-card__body">
                    <div className="alumni-card__meta">
                      {artist.editions.map((ed) => (
                        <span
                          key={ed}
                          className={`tag ${ed === 'Vol. 4' ? 'tag--red' : ''}`}
                        >
                          {ed}
                        </span>
                      ))}
                      <span className="mono-label">{artist.origin}</span>
                    </div>

                    <div>
                      <h2 className="display-h3" style={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>
                        {artist.name}
                      </h2>
                      <div className="mono-label" style={{ marginTop: '0.2rem' }}>
                        {artist.role}
                      </div>
                    </div>

                    <p className="alumni-card__bio">{artist.bio}</p>

                    <div className="dj-card__tags">
                      {artist.genres.map((genre) => (
                        <span key={genre} className="tag">
                          {genre}
                        </span>
                      ))}
                    </div>

                    <div className="alumni-card__venue">
                      <span>{artist.venuePlayed}</span>
                      <span>{artist.datePlayed}</span>
                      {artist.setSlot && <span>Set: {artist.setSlot}</span>}
                    </div>

                    {(artist.links?.length || artist.bioCardImage) && (
                      <div className="dj-card__links" style={{ marginTop: '0.25rem' }}>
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
                        {artist.bioCardImage && (
                          <button
                            type="button"
                            className="btn btn--ghost btn--sm"
                            onClick={() => openArtistBioCard(artist.id)}
                          >
                            View Artist Card
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Session Archive Context */}
          <div className="session-notes-grid session-notes-grid--three">
            {archiveSessionNotes.map((note) => (
              <div key={note.edition} className="session-note-box">
                <span className="mono-label mono-label--red">
                  {note.edition} • {note.date}
                </span>
                <strong style={{ fontSize: '0.96rem' }}>{note.venue}</strong>
                <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {note.presenters}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EmailSignup />
    </main>
  );
}
