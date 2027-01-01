
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';

const featuredPhotos = [
  'img_7844',
  'img_8844',
  'img_7982',
  'img_8417'
];

const galleryPhotos = [
  'img_0306',
  'img_0309',
  'img_0332',
  'img_0760',
  'img_4712',
  'img_4713',
  'img_5417',
  'img_5418',
  'img_7747',
  'img_7844',
  'img_7980',
  'img_7982',
  'img_8296',
  'img_8297',
  'img_8343',
  'img_8357',
  'img_8417',
  'img_8588',
  'img_8691',
  'img_8844',
  'img_8973',
  'img_8976',
  'img_9180',
  'img_9196',
  'img_9319',
  'img_9325',
  'img_9404',
  'img_9406',
  'img_9647',
  'img_9654',
  'img_9716',
  'img_9717',
  'img_9718',
  'img_9886',
  'img_9887',
  'img_9954',
  'img_9957',
  'acrylic-toes',
  'almond-nails',
  'almond-nails2',
  'kids-gel-nails',
  'long-set',
  'medium-nails',
  'mommy-and-me',
  'overlay',
  'short-nails-2',
  'short-nails'
];

const photoPath = (photo) => `/images/gallery/${photo}.webp`;

/* Homepage Gallery Preview */

export function FeaturedGallery() {
  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-header">

        <div className="gallery-heading">
          <h2>The gallery</h2>
          <span className="gallery-accent"></span>
        </div>

        <Link to="/gallery" className="view-gallery-link">
          View Full Gallery →
        </Link>

      </div>

      <div className="gallery-grid">

        {featuredPhotos.map((photo, index) => (
          <img
            key={photo}
            src={photoPath(photo)}
            alt={`Featured Flambingo Nails design ${index + 1}`}
            className="gallery-photo"
            loading="lazy"
          />
        ))}

      </div>

    </section>
  );
}

/* Full Gallery Page */

export default function Gallery({ bookingUrl }) {

  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const touchStart = useRef(0);

  const isOpen = activeIndex !== null;

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  function changePhoto(direction) {
    setActiveIndex((current) =>
      (current + direction + galleryPhotos.length)
      % galleryPhotos.length
    );
  }

  function handleKeyDown(event) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      changePhoto(1);
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      changePhoto(-1);
    }
  }

  return (
    <section className="gallery-section full-gallery">

      <div className="full-gallery-heading">
        <h1>The gallery<span>.</span></h1>
        <p>A little inspiration for your next set.</p>
      </div>

      <div className="gallery-grid">

        {galleryPhotos.map((photo, index) => (
          <button
            key={photo}
            className="gallery-photo-button"
            onClick={() => setActiveIndex(index)}
            aria-label={`View nail design ${index + 1}`}
          >
            <img
              src={photoPath(photo)}
              alt={`Flambingo Nails portfolio photo ${index + 1}`}
              className="gallery-photo"
              loading="lazy"
            />
          </button>
        ))}

      </div>

      <div className="gallery-booking">
        <h2>Inspired by something you see?</h2>

        <a
          href={bookingUrl}
          className="primary-button"
          target="_blank"
          rel="noreferrer"
        >
          Book Now
        </a>
      </div>

      {/* Enlarged Photo Viewer */}

      <dialog
        ref={dialogRef}
        className="gallery-lightbox"
        aria-label="Nail design photo viewer"
        onClose={() => setActiveIndex(null)}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current.close();
          }
        }}
      >

        {isOpen && (
          <>
            <button
              className="lightbox-close"
              aria-label="Close photo"
              onClick={() => dialogRef.current.close()}
            >
              ×
            </button>

            <img
              className="lightbox-image"
              src={photoPath(galleryPhotos[activeIndex])}
              alt={`Nail design ${activeIndex + 1}`}
              onTouchStart={(event) => {
                touchStart.current = event.touches[0].clientX;
              }}
              onTouchEnd={(event) => {
                const difference =
                  touchStart.current -
                  event.changedTouches[0].clientX;

                if (difference > 50) changePhoto(1);
                if (difference < -50) changePhoto(-1);
              }}
            />

            <div className="lightbox-controls">

              <button
                aria-label="Previous photo"
                onClick={() => changePhoto(-1)}
              >
                ←
              </button>

              <span>
                {activeIndex + 1} / {galleryPhotos.length}
              </span>

              <button
                aria-label="Next photo"
                onClick={() => changePhoto(1)}
              >
                →
              </button>

            </div>
          </>
        )}

      </dialog>

    </section>
  );
}
