import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { EmailSignup } from '../components/EmailSignup';
import type { PageRoute } from '../components/Navbar';
import { siteConfig } from '../data/siteConfig';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const igLink = siteConfig.socialLinks[0];

  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <button
            id="about-back-btn"
            type="button"
            className="btn btn--ghost btn--sm"
            style={{ marginBottom: '1.35rem' }}
            onClick={() => onNavigate('home')}
          >
            <ArrowLeft size={14} aria-hidden="true" /> Back to Session IV
          </button>

          <div className="page-hero__top">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', maxWidth: '780px' }}>
              <span className="mono-label mono-label--red">ABOUT // {siteConfig.region}</span>
              <h1 className="display-h1">About Sub Harmonic Sessions</h1>
            </div>
          </div>

          <div className="residents-dedication">
            <p className="residents-dedication__body">
              Sub Harmonic Sessions is a Lafayette, Louisiana-based event series dedicated to sound
              system culture, acoustic precision, and intentional event curation. Built for
              listeners who care about how music is experienced, not just heard, every session is
              engineered to deliver physical, full-spectrum sound in a controlled, high-impact
              environment.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="about-stack">
            <article className="about-card">
              <span className="mono-label">01 // PRODUCTION</span>
              <h2 className="display-h2">Our Standard: Elevated Production &amp; Acoustics</h2>
              <p>
                Most venues treat audio as an afterthought. At Sub Harmonic Sessions, sound is the
                foundation of the entire production.
              </p>
              <p>
                You will never walk into one of our events to hear a compromised house PA or a pair
                of off-the-shelf portable speakers pushed past their limits. We deploy sound systems
                designed for deep sub-bass extension, clean headroom, and balanced room coverage.
              </p>
              <p>
                As the series grows, so does our technical footprint. Each event is a step forward
                in lighting, stage design, and acoustic engineering, all executed with strict
                attention to equipment safety and operational reliability.
              </p>
            </article>

            <div className="about-two-col">
              <article className="about-card">
                <span className="mono-label">02 // PROGRAMMING</span>
                <h2 className="display-h2">The Sound</h2>
                <p>
                  Our programming spans the deeper, heavier end of electronic music ranging from
                  Dubstep and 140 to Tribal Bass and adjacent sound system genres. While the styles
                  vary, every set shares a common thread: music written and mixed specifically for
                  high-output, full-range rigs. We book producers and DJs who understand the physics
                  of a proper sound system and know how to showcase its full dynamic range.
                </p>
              </article>

              <article className="about-card">
                <span className="mono-label">03 // PURPOSE</span>
                <h2 className="display-h2">Why We Started</h2>
                <p>
                  Sub Harmonic Sessions was founded to fill a gap in the Lafayette music landscape:
                  the need for a consistent, dependable event series built around uncompromising
                  technical standards. Rather than one-off shows with unpredictable quality, we set
                  out to build a recurring platform that artists respect and the community can look
                  forward to every single session.
                </p>
              </article>
            </div>

            <article className="about-card about-card--cta">
              <span className="mono-label mono-label--red">04 // GET INVOLVED</span>
              <h2 className="display-h2">Want to be a part of Sub Harmonic Sessions?</h2>
              <p>
                Don’t hesitate to reach out to us on social media, we are constantly in need of
                help on so many different areas ranging from social media marketing ,audio-visual
                production ,artwork creation, DJ’s and just about anything else you could think of.
              </p>
              {igLink && (
                <div className="about-card__actions">
                  <a
                    href={igLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    Message {igLink.handle} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          </div>
        </div>
      </section>

      <EmailSignup />
    </main>
  );
}
