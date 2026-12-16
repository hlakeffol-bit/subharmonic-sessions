import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Maximize2, MapPin, Mail, Gift } from 'lucide-react';
import { currentSession } from '../data/currentSession';
import { previousArtists } from '../data/previousArtists';
import { previousFlyers } from '../data/previousFlyers';
import { siteConfig } from '../data/siteConfig';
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
          catalogCode: 'CURRENT // VOL. 04',
          date: `${currentSession.dateDisplay} • ${currentSession.timeDisplay}`,
          venue: `${currentSession.venue.name} — ${currentSession.venue.addressLine1}, ${currentSession.venue.addressLine2}`,
          presenters: currentSession.presentedBy,
          lineup: currentSession.djs.map((d) => d.name).join(' · '),
          notes: `Tickets at the door: 21+ $20 / 18+ $25. Art by ${currentSession.flyer.artistCredit}.`,
        },
      ],
      0
    );
  };

  const openGiveawayFlyer = () => {
    onOpenLightbox(
      [
        {
          id: 'v4-giveaway',
          src: currentSession.giveaway.image,
          alt: 'Subharmonic Sessions IV Posh RSVP merch giveaway flyer',
          title: currentSession.giveaway.title,
          edition: 'SESSION IV GIVEAWAY',
          date: 'Winner announced 12/18/26',
          presenters: currentSession.presentedBy,
          notes: currentSession.giveaway.description,
        },
      ],
      0
    );
  };

  // Show Vol. 3, Vol. 2 (notebook), and Vol. 1 (clean digital) thumbnails on teaser
  const teaserFlyers = previousFlyers.filter((f) =>
    ['vol-3-main', 'vol-2-main', 'vol-1-main'].includes(f.id)
  );

  return (
    <main>
      {/* HERO + CURRENT FLYER (VOL. IV VIBE) */}
      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__copy">
            <div className="hero__eyebrow-row">
              <span className="mono-label mono-label--red">
                {currentSession.editionLabel} • {currentSession.dateShort}
              </span>
              <span className="mono-label">
                @{currentSession.venue.name.toUpperCase()} • {currentSession.venue.region}
              </span>
            </div>

            <h1 className="hero__logo-lockup">
              <img
                src={siteConfig.logoWordmark}
                alt="Subharmonic Sessions"
                className="hero__logo-img"
              />
              <span className="hero__edition-badge" aria-label={`Session ${currentSession.editionNumber}`}>
                {currentSession.editionNumber}
              </span>
            </h1>

            <p className="hero__lead">{currentSession.about}</p>

            {/* Live Countdown */}
            <div className="countdown-strip" aria-label="Countdown to doors">
              <span className="mono-label">
                {countdown.isLive
                  ? 'DOORS ARE OPEN AT THE PIT'
                  : 'DOORS OPEN • FRI DEC 18 • 7:30 PM CST'}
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

            {/* Event Info Grid */}
            <div className="hero__meta-grid">
              <div className="meta-cell">
                <span className="mono-label">Date &amp; Time</span>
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
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                  }}
                >
                  <MapPin size={13} aria-hidden="true" />
                  {currentSession.venue.addressLine1}, {currentSession.venue.addressLine2}
                </a>
              </div>
              <div className="meta-cell">
                <span className="mono-label">Door Admission</span>
                <span className="meta-cell__val">21+ $20 &nbsp;/&nbsp; 18+ $25</span>
                <span className="meta-cell__sub">Tickets at the door</span>
              </div>
              <div className="meta-cell">
                <span className="mono-label">Presented By</span>
                <span className="meta-cell__val">{currentSession.presentedBy}</span>
                <span className="meta-cell__sub">{siteConfig.tagline}</span>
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
                Join Email List
              </button>
              <a href="#current-djs" className="btn btn--ghost">
                All Current DJs ({currentSession.djs.length})
              </a>
            </div>

            {/* Partner Logos */}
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
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                }}
                onClick={() => onNavigate('flyers')}
              >
                Previous Flyers →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ALL CURRENT DJS */}
      <section id="current-djs" className="section">
        <div className="container">
          <div className="section-head">
            <div className="section-head__left">
              <span className="mono-label mono-label--red">
                LINEUP // SUBHARMONIC SESSIONS {currentSession.editionNumber}
              </span>
              <h2 className="display-h2">All Current DJs</h2>
              <p className="section-head__desc">
                The full Session IV lineup at The Pit—Dublink, Yodev, Animal Drums, Gzzrd × Subcybin
                b2b, Sol, and Snupi.
              </p>
            </div>
            <button
              id="home-to-prev-artists-btn"
              type="button"
              className="btn btn--ghost"
              onClick={() => onNavigate('artists')}
            >
              Previous Artists
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="current-djs-grid">
            {currentSession.djs.map((dj, index) => {
              const isHeadliner = dj.billing === 'HEADLINER';
              const hasCard = Boolean(dj.cardImage);
              return (
                <article
                  key={dj.id}
                  id={`current-dj-${dj.id}`}
                  className={`dj-card ${isHeadliner ? 'dj-card--headliner' : ''} ${hasCard ? 'dj-card--with-media' : ''}`}
                >
                  {dj.cardImage && (
                    <button
                      type="button"
                      className="dj-card__media"
                      onClick={() =>
                        onOpenLightbox(
                          [
                            {
                              id: `${dj.id}-card`,
                              src: dj.cardImage!,
                              alt: dj.cardAlt ?? `${dj.name} artist card`,
                              title: `${dj.name} — Session IV`,
                              edition: 'SUBHARMONIC SESSIONS IV',
                              lineup: dj.genres.join(' · '),
                              notes: `${dj.bio} Art by @magii.png.`,
                            },
                          ],
                          0
                        )
                      }
                      aria-label={`Inspect Session IV artist card for ${dj.name}`}
                    >
                      <img src={dj.cardImage} alt={dj.cardAlt ?? dj.name} />
                      <span className="alumni-card__media-badge">
                        <Maximize2 size={10} style={{ marginRight: '4px', verticalAlign: '-1px' }} />
                        Card
                      </span>
                    </button>
                  )}

                  <div className="dj-card__content">
                    <div className="dj-card__top">
                      <span className={`tag ${isHeadliner ? 'tag--red' : dj.billing === 'B2B' ? 'tag--amber' : ''}`}>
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

                    {(dj.links?.length || dj.cardImage) && (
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
                          {dj.cardImage && (
                            <button
                              type="button"
                              className="btn btn--ghost btn--sm"
                              onClick={() =>
                                onOpenLightbox(
                                  [
                                    {
                                      id: `${dj.id}-card`,
                                      src: dj.cardImage!,
                                      alt: dj.cardAlt ?? `${dj.name} artist card`,
                                      title: `${dj.name} — Session IV`,
                                      edition: 'SUBHARMONIC SESSIONS IV',
                                      lineup: dj.genres.join(' · '),
                                      notes: dj.bio,
                                    },
                                  ],
                                  0
                                )
                              }
                            >
                              View Artist Card
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Session IV Posh RSVP Giveaway Callout */}
          <div className="giveaway-banner">
            <button
              type="button"
              className="giveaway-banner__thumb"
              onClick={openGiveawayFlyer}
              aria-label="Inspect Session IV giveaway flyer"
            >
              <img src={currentSession.giveaway.image} alt="Session IV Merch Giveaway Flyer" />
            </button>
            <div className="giveaway-banner__copy">
              <span className="mono-label mono-label--red">
                <Gift size={13} style={{ verticalAlign: '-2px', marginRight: '6px' }} />
                SESSION IV GIVEAWAY
              </span>
              <h3 className="display-h3">{currentSession.giveaway.title}</h3>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.94rem' }}>
                {currentSession.giveaway.description}
              </p>
            </div>
            <div className="giveaway-banner__cta">
              <a
                href={currentSession.admission.rsvpUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                RSVP on Posh
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT LITTLE SOUNDS & DUCK N' MOOSE (NATURAL COPY) */}
      <section className="section section--tight">
        <div className="container rig-grid">
          <div className="rig-copy">
            <span className="mono-label mono-label--red">{siteConfig.originStory.subheading}</span>
            <h2 className="display-h2">{siteConfig.originStory.heading}</h2>
            <p>{siteConfig.originStory.excerpt}</p>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>
              {siteConfig.originStory.storyNote}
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
                        alt: 'One Year of Little Sounds story graphic',
                        title: 'One Year of Little Sounds',
                        edition: 'LITTLE SOUNDS',
                        presenters: 'Holden Lake • Lafayette, LA',
                      },
                      {
                        id: 'about-little-sounds-card',
                        src: siteConfig.originStory.aboutImage,
                        alt: 'About Little Sounds graphic',
                        title: 'About Little Sounds',
                        edition: 'LITTLE SOUNDS',
                        presenters: '@_littlesounds',
                      },
                    ],
                    0
                  )
                }
              >
                <Maximize2 size={13} aria-hidden="true" />
                Read the Little Sounds Story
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
                      title: 'Subharmonic Sessions',
                      edition: 'LAFAYETTE, LA',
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
                <span className="mono-label mono-label--red">ARCHIVE // VOL. 1 – VOL. 3</span>
                <h2 className="display-h2">Previous Artists</h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Everyone who has played Volumes 1, 2, and 3 across Freetown Boom Boom Room and
                  Tsunami—with bios and artist cards.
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
                <span className="mono-label mono-label--red">ARCHIVE // FLYERS &amp; CARDS</span>
                <h2 className="display-h2">Previous Flyers</h2>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Browse all previous flyers from Volume 1, Volume 2, and Volume 3 plus artist
                  spotlight cards.
                </p>
                <div className="teaser-thumbs">
                  {teaserFlyers.map((flyer) => (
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
