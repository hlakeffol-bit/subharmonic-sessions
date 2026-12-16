import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

interface LandingPortalProps {
  onEnter: () => void;
}

function WaveformSquiggle({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 26"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 13H22L27 7L32 19L37 4L42 22L48 9L54 17L60 3L66 23L72 8L78 18L84 10L90 15L96 12H118"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LandingPortal({ onEnter }: LandingPortalProps) {
  return (
    <main className="portal-page">
      <div className="portal-frame">
        {/* Top Centered Masthead — Just Sub Harmonic Sessions */}
        <header className="portal-top">
          <h1 className="portal-title">
            <img
              src={siteConfig.logoWordmark}
              alt="Sub Harmonic Sessions"
              className="portal-wordmark"
            />
          </h1>

          <div className="portal-rule-row" aria-hidden="true">
            <WaveformSquiggle className="portal-squiggle" />
            <span className="portal-rule-line" />
            <WaveformSquiggle className="portal-squiggle portal-squiggle--flip" />
          </div>
        </header>

        {/* Centerpiece — Wireframe Horn Speaker Rig + Enter Button */}
        <section className="portal-center" aria-label="Enter Sub Harmonic Sessions">
          <div className="portal-rig-wrap">
            <img
              src={siteConfig.speakerWireframe}
              alt="Custom horn-loaded Little Sounds speaker stack wireframe"
              className="portal-rig-img"
            />
          </div>

          <button
            id="portal-enter-btn"
            type="button"
            className="portal-enter-btn"
            onClick={onEnter}
          >
            <span>ENTER</span>
            <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </section>

        {/* Bottom Centered Logos — Little Sounds × Duck N' Moose */}
        <footer className="portal-footer" aria-label="Presented by Little Sounds and Duck N' Moose Productions">
          <div className="portal-logos">
            <img
              src={siteConfig.partnerLogos[0].src}
              alt="Little Sounds"
              className="portal-logo-ls"
            />
            <span className="portal-logo-x" aria-hidden="true">×</span>
            <img
              src={siteConfig.partnerLogos[1].src}
              alt="Duck N' Moose Productions"
              className="portal-logo-dnm"
            />
          </div>
        </footer>
      </div>
    </main>
  );
}
