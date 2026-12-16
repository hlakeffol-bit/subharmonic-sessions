import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface LightboxItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  edition?: string;
  catalogCode?: string;
  date?: string;
  venue?: string;
  presenters?: string;
  lineup?: string;
  notes?: string;
}

interface FlyerLightboxProps {
  items: LightboxItem[];
  activeIndex: number;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function FlyerLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: FlyerLightboxProps) {
  const item = items[activeIndex];
  const hasMultiple = items.length > 1;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasMultiple && e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (hasMultiple && e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, hasMultiple, items.length, onChangeIndex, onClose]);

  if (!item) return null;

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Inspect ${item.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-shell">
        <div className="lightbox-stage">
          <img src={item.src} alt={item.alt} />
          {hasMultiple && (
            <>
              <button
                id="lightbox-prev-btn"
                type="button"
                className="lightbox-nav-btn lightbox-nav-btn--prev"
                aria-label="Previous flyer"
                onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                id="lightbox-next-btn"
                type="button"
                className="lightbox-nav-btn lightbox-nav-btn--next"
                aria-label="Next flyer"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        <aside className="lightbox-sidebar">
          <div className="lightbox-sidebar__top">
            <div>
              {item.catalogCode && <div className="mono-label mono-label--red">{item.catalogCode}</div>}
              {item.edition && <div className="mono-label">{item.edition}</div>}
            </div>
            <button
              id="lightbox-close-btn"
              type="button"
              className="lightbox-close"
              aria-label="Close flyer viewer"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>

          <h3 className="display-h3">{item.title}</h3>

          <div className="lightbox-meta-list">
            {item.date && (
              <div className="lightbox-meta-item">
                <span className="mono-label">Date</span>
                <span>{item.date}</span>
              </div>
            )}
            {item.venue && (
              <div className="lightbox-meta-item">
                <span className="mono-label">Venue</span>
                <span>{item.venue}</span>
              </div>
            )}
            {item.presenters && (
              <div className="lightbox-meta-item">
                <span className="mono-label">Presented By</span>
                <span>{item.presenters}</span>
              </div>
            )}
            {item.lineup && (
              <div className="lightbox-meta-item">
                <span className="mono-label">Lineup / Details</span>
                <span>{item.lineup}</span>
              </div>
            )}
            {item.notes && (
              <div className="lightbox-meta-item">
                <span className="mono-label">Archive Note</span>
                <span>{item.notes}</span>
              </div>
            )}
          </div>

          {hasMultiple && (
            <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid var(--border-subtle)' }}>
              <span className="mono-label">
                {activeIndex + 1} / {items.length} • USE ← → OR ESC
              </span>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
