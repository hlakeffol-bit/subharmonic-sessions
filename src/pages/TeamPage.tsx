import { ArrowLeft, Maximize2 } from 'lucide-react';
import { foundersHighlight, teamMembers, teamPageCopy } from '../data/team';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';
import type { PageRoute } from '../components/Navbar';

interface TeamPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function TeamPage({ onNavigate, onOpenLightbox }: TeamPageProps) {
  const lightboxItems: LightboxItem[] = [
    {
      id: foundersHighlight.id,
      src: foundersHighlight.photo,
      alt: foundersHighlight.photoAlt,
      title: foundersHighlight.heading,
      edition: 'SUB HARMONIC SESSIONS',
      notes: foundersHighlight.founders
        .map((f) => `${f.name} — ${f.companyRole} · ${f.seriesRole}`)
        .join(' | '),
    },
    ...teamMembers.map((m) => ({
      id: m.id,
      src: m.photo,
      alt: m.photoAlt,
      title: m.name,
      edition: m.role.toUpperCase(),
      notes: m.bio,
    })),
  ];

  const openPhoto = (id: string) => {
    const idx = lightboxItems.findIndex((i) => i.id === id);
    if (idx >= 0) {
      onOpenLightbox(lightboxItems, idx);
    }
  };

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <button
            id="team-back-btn"
            type="button"
            className="btn btn--ghost btn--sm"
            style={{ marginBottom: '1.35rem' }}
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Session IV
          </button>

          <div className="page-hero__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxWidth: '760px' }}>
              <span className="mono-label mono-label--red">{teamPageCopy.eyebrow}</span>
              <h1 className="display-h1">{teamPageCopy.heading}</h1>
            </div>
          </div>

          <div className="residents-dedication">
            <p className="residents-dedication__lead">{teamPageCopy.intro}</p>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="team-stack">
            <article className="team-founders-card">
              <button
                type="button"
                className="team-founders-card__media"
                onClick={() => openPhoto(foundersHighlight.id)}
                aria-label="View Holden & Duck photo"
              >
                <img src={foundersHighlight.photo} alt={foundersHighlight.photoAlt} />
                <span className="alumni-card__media-badge">
                  <Maximize2 size={11} /> View Photo
                </span>
              </button>

              <div className="team-founders-card__body">
                <div className="dj-card__tags">
                  <span className="tag tag--red">{foundersHighlight.tag}</span>
                  <span className="tag">Little Sounds × Duck n Moose</span>
                </div>
                <h2 className="display-h2" style={{ margin: 0 }}>
                  {foundersHighlight.heading}
                </h2>
                <div className="team-founders-list">
                  {foundersHighlight.founders.map((f) => (
                    <div key={f.name} className="team-founder-item">
                      <h3 className="display-h3" style={{ margin: 0 }}>
                        {f.name}
                      </h3>
                      <p className="team-founder-item__role">{f.companyRole}</p>
                      <p className="team-founder-item__series">{f.seriesRole}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>

            <div className="team-grid">
              {teamMembers.map((member) => (
                <article key={member.id} id={`team-${member.id}`} className="team-card">
                  <button
                    type="button"
                    className="team-card__media"
                    onClick={() => openPhoto(member.id)}
                    aria-label={`View ${member.name} photo`}
                  >
                    <img
                      src={member.photo}
                      alt={member.photoAlt}
                      loading="lazy"
                      style={{ objectPosition: member.objectPosition ?? 'center 20%' }}
                    />
                    <span className="alumni-card__media-badge">
                      <Maximize2 size={11} /> View Photo
                    </span>
                  </button>

                  <div className="team-card__body">
                    <div className="dj-card__tags">
                      <span className="tag tag--red">{member.role}</span>
                    </div>
                    <h2 className="display-h3" style={{ margin: 0 }}>
                      {member.name}
                    </h2>
                    <p className="alumni-card__bio">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <EmailSignup />
    </main>
  );
}
