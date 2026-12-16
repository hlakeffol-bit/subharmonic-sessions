import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, MapPin, Mail, Sparkles } from 'lucide-react';
import { currentSession } from '../data/currentSession';
import { previousArtists } from '../data/previousArtists';
import { previousFlyers } from '../data/previousFlyers';
import { siteConfig } from '../data/siteConfig';
import { WaveVisualizer } from '../components/WaveVisualizer';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';
import type { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onJumpToEmail: () => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

interface CountdownState {
  days: string;
  hours: string;
  mins: string;
  secs: string;
  isLive: boolean;
}

function getCountdown(targetIso: string): CountdownState {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: '00', hours: '00', mins: '00', secs: '00', isLive: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    days: pad(days),
    hours: pad(hours),
    mins: pad(mins),
    secs: pad(secs),
    isLive: false,
  };
}

export function HomePage({ onNavigate, onJumpToEmail, onOpenLightbox }: HomePageProps) {
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdown(currentSession.targetIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(getCountdown(currentSession.targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const openCurrentFlyer = () => {
    onOpenLightbox(
      [
        {
          id: 'current-vol-4',
          src: currentSession.flyer.src,
          alt: currentSession.flyer.alt,
          title: currentSession.title,
          edition: currentSession.editionLabel,
          catalogCode: 'CURRENT // SS-04',
          date: `${currentSession.dateDisplay} • ${currentSession.timeDisplay}`,
          venue: `${currentSession.venue.name} — ${currentSession.venue.addressLine1}, ${currentSession.venue.addressLine2}`,
          presenters: currentSession.presentedBy,
          lineup: currentSession.djs.map((d) => d.name).join(' · '),
          notes: `Tickets at the door: 21+ $20 / 18+ $25. Flyer art by ${currentSession.flyer.artistCredit}.`,
        },
      ],
      0
    );
  };

  const mainArchiveFlyers = previousFlyers.filter((f) => f.category === 'main-flyer').slice(0, 3);

  return (
    <main>
      {/* HERO + CURRENT FLYER */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <div className="hero__eyebrow-row">
              <span className="mono-label mono-label--red">
                {currentSession.editionLabel} • {currentSession.dateShort}
              </span>
              <span className="mono-label">{currentSession.venue.name} • SCOTT / LAFAYETTE, LA</span>
            </div>

            <h1 className="hero__logo-lockup">
              <img
                src={siteConfig.logoWordmark}
                alt="Subharmonic Sessions"
                className="hero__logo-img"
              />
              <span className="hero__edition-badge" aria-label={`Volume ${currentSession.editionNumber}`}>
                {currentSession.editionNumber}
              </span>
            </h1>

            <p className="hero__lead">{currentSession.about}</p>

            {/* Live Countdown */}
            <div className="countdown-strip" aria-label="Countdown to Subharmonic Sessions IV doors">
              <span className="mono-label">
                {countdown.isLive
                  ? 'DOORS ARE OPEN AT THE PIT'
                  : 'COUNTDOWN TO DOORS • FRI DEC 18 • 7:30 PM CST'}
              </span>
              <div className="countdown-grid">
                <div className="countdown-unit">
                  <span className="countdown-unit__num">{countdown.days}</span>
                  <span className="countdown-unit__lbl">Days</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-unit__num">{countdown.hours}</span>
                  <span className="countdown-unit__lbl">Hours</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-unit__num">{countdown.mins}</span>
                  <span className="countdown-unit__lbl">Mins</span>
                </div>
                <div className="countdown-unit">
                  <span className="countdown-unit__num">{countdown.secs}</span>
                  <span className="countdown-unit__lbl">Secs</span>
                </div>
              </div>
            </div>

            {/* Structured Event Specs */}
            <div className="hero__meta-grid">
              <div className="meta-cell">
                <span className="mono-label">Date &amp; Hours</span>
                <span className="meta-cell__val">{currentSession.dateDisplay}</span>
                <span className="meta-cell__sub">{currentSession.timeDisplay}</span>
              </div>
              <div className="meta-cell">
                <span className="mono-label">Venue</span>
                <span className="meta-cell__val">{currentSession.venue.name}</span>
                <a
                  href={currentSession.venue.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="meta-cell__sub"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                >
                  <MapPin size={13} aria-hidden="true" />
                  {currentSession.venue.addressLine1}, {currentSession.venue.addressLine2}
                </a>
              </div>
              <div className="meta-cell">
                <span className="mono-label">Door Admission</span>
                <span className="meta-cell__val">21+ $20 &nbsp;/&nbsp; 18+ $25</span>
                <span className="meta-cell__sub">{currentSession.admission.doorNote}</span>
              </div>
              <div className="meta-cell">
                <span className="mono-label">Sound &amp; Production</span>
                <span className="meta-cell__val">Custom Horn-Loaded Rig</span>
                <span className="meta-cell__sub">{currentSession.presentedBy}</span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="hero__actions">
              <a
                id="hero-rsvp-btn"
                href={currentSession.admission.rsvpUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                {currentSession.admission.rsvpLabel}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <button
                id="hero-email-btn"
                type="button"
                className="btn btn--bone"
                onClick={onJumpToEmail}
              >
                <Mail size={15} aria-hidden="true" />
                Join Email Drop List
              </button>
              <a href="#current-djs" className="btn btn--ghost">
                All Current DJs ({currentSession.djs.length})
              </a>
            </div>

            {/* Authentic Partner Logos */}
            <div className="hero__presenters" aria-label="Presented by Little Sounds and Duck N' Moose Productions">
              <span className="mono-label">Presented By</span>
              <img
                src={siteConfig.partnerLogos[0].src}
                alt="Little Sounds"
                className="hero__presenter-logo-ls"
              />
              <span className="mono-label" aria-hidden="true">×</span>
              <img
                src={siteConfig.partnerLogos[1].src}
                alt="Duck N' Moose Productions"
                className="hero__presenter-logo-dnm"
              />
            </div>
          </div>

          {/* CURRENT FLYER SHOWCASE */}
          <div className="current-flyer-frame">
            <div className="current-flyer-frame__bar">
              <span className="mono-label mono-label--red">{currentSession.flyer.editionTag}</span>
              <span className="mono-label">12/18/26 • @THE PIT</span>
            </div>

            <button
              id="inspect-current-flyer-btn"
              type="button"
              className="current-flyer-frame__btn"
              onClick={openCurrentFlyer}
              aria-label="Inspect full-screen Subharmonic Sessions IV flyer"
            >
              <img
                src={currentSession.flyer.src}
                alt={currentSession.flyer.alt}
                className="current-flyer-frame__img"
              />
              <span className="current-flyer-frame__zoom">
                <Maximize2 size={13} aria-hidden="true" />
                Inspect Flyer
              </span>
            </button>

            <div className="current-flyer-frame__foot">
              <span>ART BY {currentSession.flyer.artistCredit.toUpperCase()}</span>
              <button
                type="button"
                className="footer-link-btn"
                style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}
                onClick={() => onNavigate('flyers')}
              >
                View Previous Flyers →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SUBHARMONIC FREQUENCY STRIP */}
      <WaveVisualizer />

      {/* ALL CURRENT DJS */}
      <section id="current-djs" className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="mono-label mono-label--red">
                CURRENT LINEUP // SUBHARMONIC SESSIONS {currentSession.editionNumber}
              </span>
              <h2 className="display-h2">All Current DJs</h2>
              <p className="section-head__desc">
                Six stacked sets on the Little Sounds custom rig for Volume IV at The Pit — from
                headliner Dublink and Mid-South heavy-hitter Yodev to Animal Drums, Gzzrd × Subcybin
                b2b, Sol, and Snupi.
              </p>
            </div>
            <button
              id="home-to-prev-artists-btn"
              type="button"
              className="btn btn--ghost"
              onClick={() => onNavigate('artists')}
            >
              Previous Artists Archive
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="current-djs-grid">
            {currentSession.djs.map((dj, index) => {
              const isHeadliner = dj.billing === 'HEADLINER';
              return (
                <article
                  key={dj.id}
                  id={`current-dj-${dj.id}`}
                  className={`dj-card ${isHeadliner ? 'dj-card--headliner' : ''}`}
                >
                  <div className="dj-card__top">
                    <span className={`tag ${isHeadliner ? 'tag--red' : dj.billing === 'SPECIAL B2B' ? 'tag--amber' : ''}`}>
                      0{index + 1} // {dj.billing}
                    </span>
                    <span className="dj-card__origin">{dj.origin}</span>
                  </div>

                  <h3 className="dj-card__name">{dj.name}</h3>
                  <p className="dj-card__bio">{dj.bio}</p>

                  <div className="dj-card__tags">
                    {dj.genres.map((g) => (
                      <span key={g} className="tag">
                        {g}
                      </span>
                    ))}
                  </div>

                  <div className="dj-card__foot">
                    <div className="dj-card__links">
                      {dj.links?.map((link) => (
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
                      {dj.bioCardImage && (
                        <button
                          type="button"
                          className="btn btn--ghost btn--sm"
                          onClick={() =>
                            onOpenLightbox(
                              [
                                {
                                  id: `${dj.id}-bio-card`,
                                  src: dj.bioCardImage!,
                                  alt: `${dj.name} official bio flyer`,
                                  title: `${dj.name} — Artist Spotlight`,
                                  edition: 'SUBHARMONIC SESSIONS ARCHIVE',
                                  lineup: dj.genres.join(' · '),
                                  notes: dj.bio,
                                },
                              ],
                              0
                            )
                          }
                        >
                          <Sparkles size={13} aria-hidden="true" />
                          View Bio Card
                        </button>
                      )}
                    </div>
                    {dj.highlights && dj.highlights.length > 0 && (
                      <span className="mono-label">{dj.highlights[0]}</span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SOUND SYSTEM & ORIGIN */}
      <section className="section section--tight">
        <div className="container rig-grid">
          <div className="rig-copy">
            <span className="mono-label mono-label--amber">SOUND · PRODUCTION · CURATED · LOCALLY</span>
            <h2 className="display-h2">{siteConfig.originStory.heading}</h2>
            <p>{siteConfig.originStory.excerpt}</p>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              {siteConfig.originStory.credits}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.35rem' }}>
              <button
                id="read-origin-card-btn"
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() =>
                  onOpenLightbox(
                    [
                      {
                        id: 'origin-story-card',
                        src: siteConfig.originStory.storyImage,
                        alt: 'One Year of Little Sounds — Official origin story graphic',
                        title: 'One Year of Little Sounds',
                        edition: 'SOUND SYSTEM SHOWCASE',
                        presenters: 'Holden Lake • Little Sounds',
                        notes: siteConfig.originStory.excerpt,
                      },
                    ],
                    0
                  )
                }
              >
                <Maximize2 size={13} aria-hidden="true" />
                Read Full Origin Graphic
              </button>
            </div>
          </div>

          <div className="rig-photos">
            {siteConfig.rigPhotos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                className="rig-photo-card"
                onClick={() =>
                  onOpenLightbox(
                    siteConfig.rigPhotos.map((p) => ({
                      id: p.id,
                      src: p.src,
                      alt: p.alt,
                      title: 'Little Sounds Custom Horn Rig',
                      edition: 'LIVE RIG PHOTOGRAPHY',
                      notes: p.caption,
                    })),
                    idx
                  )
                }
              >
                <img src={photo.src} alt={photo.alt} />
                <span className="rig-photo-card__cap">{photo.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ARCHIVE CROSS-NAVIGATION TEASERS */}
      <section className="section section--tight">
        <div className="container">
          <div className="archive-teasers">
            <div className="teaser-panel">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span className="mono-label mono-label--red">PAGE 02 // ROSTER ARCHIVE</span>
                <h2 className="display-h2">Previous Artists</h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Every artist who has stepped up to the decks across past Subharmonic Sessions at
                  Tsunami and Freetown Boom Boom Room—complete with official artist bio cards.
                </p>
                <div className="teaser-names">
                  {previousArtists.map((artist) => (
                    <span key={artist.id} className="tag">
                      {artist.name}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <button
                  id="teaser-artists-btn"
                  type="button"
                  className="btn btn--bone"
                  onClick={() => onNavigate('artists')}
                >
                  Open Previous Artists
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="teaser-panel">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span className="mono-label mono-label--amber">PAGE 03 // POSTER VAULT</span>
                <h2 className="display-h2">Previous Flyers</h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Browse the archival poster wall from Volume 3, Volume 2’s printed handbill, the
                  Sound System Showcase wireframe, and artist spotlight cards.
                </p>
                <div className="teaser-thumbs">
                  {mainArchiveFlyers.map((flyer) => (
                    <img key={flyer.id} src={flyer.image} alt={flyer.alt} />
                  ))}
                </div>
              </div>
              <div>
                <button
                  id="teaser-flyers-btn"
                  type="button"
                  className="btn btn--bone"
                  onClick={() => onNavigate('flyers')}
                >
                  Open Previous Flyers
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMAIL COLLECTION */}
      <EmailSignup />
    </main>
  );
}
