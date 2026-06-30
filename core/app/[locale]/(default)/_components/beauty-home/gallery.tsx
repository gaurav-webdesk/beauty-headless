'use client';

/* eslint-disable @next/next/no-img-element */
import { useCallback, useEffect, useState } from 'react';

interface Photo {
  src: string;
  alt: string;
  caption: string;
  category: string;
}

const CATEGORIES = ['All', 'Hair', 'Makeup', 'Skincare', 'Brows & Lashes', 'Bridal'] as const;

const PHOTOS: Photo[] = [
  {
    src: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=80',
    alt: 'Hair styling session at Vellum Beauty Co.',
    caption: 'Sleek blowout finish',
    category: 'Hair',
  },
  {
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=80',
    alt: 'Balayage color treatment',
    caption: 'Sun-kissed balayage',
    category: 'Hair',
  },
  {
    src: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80',
    alt: 'Bold lip and glam makeup look',
    caption: 'Full glam evening look',
    category: 'Makeup',
  },
  {
    src: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80',
    alt: 'Skincare facial treatment',
    caption: 'Hydrating glow facial',
    category: 'Skincare',
  },
  {
    src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
    alt: 'Microblading brow treatment',
    caption: 'Microbladed arch perfection',
    category: 'Brows & Lashes',
  },
  {
    src: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    alt: 'Bridal hair and makeup preparation',
    caption: 'Bridal morning prep',
    category: 'Bridal',
  },
  {
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
    alt: 'Natural everyday makeup look',
    caption: 'Effortless day-to-night look',
    category: 'Makeup',
  },
  {
    src: 'https://images.unsplash.com/photo-1634449571010-02389ed0f9b0?auto=format&fit=crop&w=800&q=80',
    alt: 'Lash lift and tint service',
    caption: 'Lash lift & tint',
    category: 'Brows & Lashes',
  },
  {
    src: 'https://images.unsplash.com/photo-1470259078422-826894b933aa?auto=format&fit=crop&w=800&q=80',
    alt: 'Warm brunette hair color',
    caption: 'Rich brunette transformation',
    category: 'Hair',
  },
  {
    src: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=800&q=80',
    alt: 'LED light therapy skincare',
    caption: 'LED rejuvenation therapy',
    category: 'Skincare',
  },
  {
    src: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=800&q=80',
    alt: 'Bridal makeup with soft romantic glow',
    caption: 'Soft romantic bridal glow',
    category: 'Bridal',
  },
  {
    src: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&w=800&q=80',
    alt: 'Updo bridal hairstyle',
    caption: 'Elegant bridal updo',
    category: 'Bridal',
  },
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visiblePhotos =
    activeCategory === 'All' ? PHOTOS : PHOTOS.filter((photo) => photo.category === activeCategory);

  const close = useCallback(() => setLightboxIndex(null), []);
  const prev = useCallback(
    () =>
      setLightboxIndex((i) =>
        i === null ? i : (i - 1 + visiblePhotos.length) % visiblePhotos.length,
      ),
    [visiblePhotos.length],
  );
  const next = useCallback(
    () => setLightboxIndex((i) => (i === null ? i : (i + 1) % visiblePhotos.length)),
    [visiblePhotos.length],
  );

  useEffect(() => {
    if (lightboxIndex === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
      if (event.key === 'ArrowLeft') prev();
      if (event.key === 'ArrowRight') next();
    };

    document.addEventListener('keydown', onKey);

    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIndex, close, prev, next]);

  const activePhoto = lightboxIndex === null ? null : visiblePhotos[lightboxIndex];

  return (
    <section aria-label="Our Work" className="gsc-section" style={{ background: '#FFFFFF' }}>
      <div className="gsc-header">
        <div className="gsc-header-text">
          <h2 className="gsc-title">Our Work</h2>
          <p className="gsc-subtitle">
            Real results from real clients — browse our latest hair, makeup, skincare, and brow
            transformations.
          </p>
        </div>
      </div>

      <div aria-label="Filter by category" className="gsc-filters" role="tablist">
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;

          return (
            <button
              aria-selected={isActive}
              className={isActive ? 'gsc-filter-tab gsc-filter-tab--active' : 'gsc-filter-tab'}
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
              role="tab"
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>

      <div aria-label="Photo gallery" className="gsc-grid" role="list">
        {visiblePhotos.length === 0 ? (
          <p className="gsc-empty">No photos in this category yet.</p>
        ) : (
          visiblePhotos.map((photo, index) => (
            <div className="gsc-grid-item" key={`${photo.src}-${index}`} role="listitem">
              <button
                aria-label={`Open photo: ${photo.alt}`}
                className="gsc-card"
                onClick={() => setLightboxIndex(index)}
                type="button"
              >
                <img
                  alt={photo.alt}
                  className="gsc-card-img"
                  decoding="async"
                  loading="lazy"
                  src={photo.src}
                />
                <div className="gsc-card-overlay">
                  <span className="gsc-card-caption">{photo.caption}</span>
                </div>
              </button>
            </div>
          ))
        )}
      </div>

      {activePhoto && lightboxIndex !== null ? (
        <>
          <div className="gsc-lb-backdrop" onClick={close} role="presentation" />
          <div aria-label={activePhoto.caption} aria-modal="true" className="gsc-lb" role="dialog">
            <button aria-label="Close" className="gsc-lb-close" onClick={close} type="button">
              ✕
            </button>
            {visiblePhotos.length > 1 ? (
              <button
                aria-label="Previous photo"
                className="gsc-lb-arrow gsc-lb-arrow--prev"
                onClick={prev}
                type="button"
              >
                ‹
              </button>
            ) : null}
            <div className="gsc-lb-img-wrap">
              <img alt={activePhoto.alt} className="gsc-lb-img" src={activePhoto.src} />
            </div>
            {visiblePhotos.length > 1 ? (
              <button
                aria-label="Next photo"
                className="gsc-lb-arrow gsc-lb-arrow--next"
                onClick={next}
                type="button"
              >
                ›
              </button>
            ) : null}
            <div className="gsc-lb-footer">
              <p className="gsc-lb-caption">{activePhoto.caption}</p>
              <span className="gsc-lb-counter">
                {lightboxIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
