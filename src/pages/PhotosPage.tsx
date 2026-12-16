import { ArrowRight, Calendar, Camera, Clock, MapPin, Maximize2 } from 'lucide-react';
import {
  photoGalleries,
  type PhotoGalleryId,
  type SessionGallery,
} from '../data/photoGalleries';
import type { PastSessionId } from '../data/pastSessions';
import { EmailSignup } from '../components/EmailSignup';
import type { LightboxItem } from '../components/FlyerLightbox';

interface PhotosPageProps {
  activeGalleryId: PhotoGalleryId;
  onSelectGallery: (galleryId: PhotoGalleryId) => void;
  onOpenPastSession: (sessionId: PastSessionId) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export function PhotosPage({
  activeGalleryId,
  onSelectGallery,
  onOpenPastSession,
  onOpenLightbox,
}: PhotosPageProps) {
  const gallery: SessionGallery =
    photoGalleries.find((g) => g.id === activeGalleryId) ?? photoGalleries[0];

  const totalPhotos = photoGalleries.reduce((acc, g) => acc + g.photos.length, 0);

  const openPhotoInLightbox = (index: number) => {
    if (gallery.photos.length === 0) return;
    const items: LightboxItem[] = gallery.photos.map((photo) => ({
      id: photo.id,
      src: photo.src,
      alt: photo.alt,
      title: gallery.title,
      edition: gallery.shortLabel,
      date: photo.takenDisplay,
      venue: photo.location,
      presenters: `Captured on ${photo.camera}`,
      notes: photo.caption,
    }));
    onOpenLightbox(items, index);
  };

  return (
    <main>
      {/* PAGE HERO + SESSION GALLERY SWITCHER */}
      <section className="page-hero">
        <div className="container">
          <div className="page-hero__top">
            <div className="section-head__left">
              <span className="mono-label mono-label--red">PHOTO ARCHIVE</span>
              <h1 className="display-h1" style={{ marginTop: '0.35rem' }}>
                Session Photos
              </h1>
              <p className="section-head__desc">
                Event photos sorted by the date and time they were taken. Pick a session below and
                click any photo to view it full-screen.
              </p>
            </div>

            <div className="page-hero__stats">
              <div className="stat-block">
                <span className="stat-block__num">{photoGalleries.length}</span>
                <span className="mono-label">Galleries</span>
              </div>
              <div className="stat-block">
                <span className="stat-block__num">{totalPhotos}</span>
                <span className="mono-label">Photos</span>
              </div>
            </div>
          </div>

          <div
            className="session-switcher session-switcher--four"
            role="tablist"
            aria-label="Choose a Subharmonic Sessions photo gallery"
          >
            {photoGalleries.map((item) => {
              const isActive = item.id === gallery.id;
              return (
                <button
                  key={item.id}
                  id={`photo-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab session-switcher__tab ${
                    isActive ? 'filter-tab--active' : ''
                  }`}
                  onClick={() => onSelectGallery(item.id)}
                >
                  <span className="session-switcher__title">{item.tabLabel}</span>
                  <span className="session-switcher__meta">
                    {item.date} · {item.photos.length}{' '}
                    {item.photos.length === 1 ? 'photo' : 'photos'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVE GALLERY */}
      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="photo-gallery-head">
            <div className="photo-gallery-head__copy">
              <span className="mono-label mono-label--red">{gallery.shortLabel}</span>
              <h2 className="display-h2" style={{ marginTop: '0.35rem' }}>
                {gallery.title}
              </h2>
              <p className="section-head__desc">{gallery.summary}</p>
              <div className="photo-gallery-meta">
                <span className="mono-label">
                  <Calendar size={12} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
                  {gallery.date}
                </span>
                <span className="mono-label">
                  <MapPin size={12} style={{ verticalAlign: '-2px', marginRight: '5px' }} />
                  {gallery.venue}
                </span>
              </div>
            </div>

            {gallery.pastSessionId && (
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => onOpenPastSession(gallery.pastSessionId!)}
              >
                View {gallery.tabLabel.split(' — ')[0]} Flyer &amp; Lineup
                <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          {gallery.photos.length > 0 ? (
            <div className="photo-grid">
              {gallery.photos.map((photo, idx) => (
                <figure
                  key={photo.id}
                  id={`photo-card-${photo.id}`}
                  className={`photo-card photo-card--${photo.orientation}`}
                >
                  <button
                    type="button"
                    className="photo-card__media"
                    onClick={() => openPhotoInLightbox(idx)}
                    aria-label={`Open full-screen photo: ${photo.caption}`}
                  >
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <span className="photo-card__zoom">
                      <Maximize2 size={12} aria-hidden="true" />
                      Full Size
                    </span>
                  </button>

                  <figcaption className="photo-card__body">
                    <div className="photo-card__exif">
                      <span className="mono-label mono-label--red">
                        <Clock size={11} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
                        {photo.takenDisplay}
                      </span>
                      <span className="mono-label">
                        <Camera size={11} style={{ verticalAlign: '-1px', marginRight: '4px' }} />
                        {photo.camera}
                      </span>
                    </div>
                    <p className="photo-card__caption">{photo.caption}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="photo-empty">
              <span className="mono-label mono-label--red">{gallery.shortLabel}</span>
              <p>{gallery.emptyNote}</p>
            </div>
          )}

          {gallery.photos.length > 0 && gallery.emptyNote && (
            <p className="photo-gallery-note">{gallery.emptyNote}</p>
          )}
        </div>
      </section>

      <EmailSignup />
    </main>
  );
}
