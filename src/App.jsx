import { useState, useEffect } from 'react';
import {
  Routes,
  Route,
  Link,
  NavLink,
  useLocation
} from 'react-router';

import Gallery, { FeaturedGallery } from './Gallery.jsx';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0,0);
  }, [pathname]);

  const bookingUrl = 'https://www.instagram.com/flambingonailss/';

  return (
    <div className="website">

      <header className="navbar">

        <Link to="/" className="brand">
          <span className="brand-star">✦</span>
          <span className="brand-name">FLAMBINGO</span>
          <span className="brand-script">Nails</span>
        </Link>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <NavLink to ="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>
          <a href="#services">Services</a>

          <NavLink to ="/gallery" end onClick={() => setMenuOpen(false)}>
            Gallery
          </NavLink>          
          
          <a href="#policies">Policies</a>
          
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="nav-book-button"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          Book Now
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? '×' : '☰'}
        </button>

      </header>

      <main>
        <Routes>
          <Route path="/" element={
            <>
        <section className="hero" id="home">

          <div className="hero-content">

            <div className="accent-line"></div>

            <h1>
              Nails with
              <span className="hero-script">
                Personality.
              </span>
            </h1>

            <p className="hero-description">
              Custom nail sets, creative designs
              and a vibe that’s always welcoming.
            </p>

            <div className="hero-buttons">

              <a
                href={bookingUrl}
                className="primary-button"
                target="_blank"
                rel="noreferrer"
              >
                Book Now
              </a>

              <a href="#gallery" className="gallery-link">
                Explore My Work
              </a>

            </div>

          </div>

          <div className="hero-art">

            <div className="pink-shape"></div>

            <div className="polaroid photo-one">
              <img 
              src="/images/hero/hero-1.webp"
              alt="Pink French tip nails"
              className="nail-photo"
              />
              <div className="tape"></div>
            </div>

            <div className="polaroid photo-two">
              <img
              src="/images/gallery/img_0306.webp"
              alt="long nail set with charms & designs"
              className="nail-photo"
              />
            </div>

            <div className="polaroid photo-three">
              <div className="photo-crop">
                <img
                src="/images/gallery/img_4712.webp"
                alt="Custom black & white nails"
                className="nail-photo"
                />
              </div>
            </div>

            <div className="art-caption">Custom<br />Sets
              <svg
              className="custom-sets-arrow"
              viewBox="0 0 90 80"
              fill="none"
              aria-hidden="true"
              >
              <path
                d="M76 5 C88 30, 65 53, 24 68
                M24 68 L34 48
                M24 68 L45 70"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              </svg>
            </div>

            <span className="art-heart">♡</span>

          </div>

        </section>
      {/* More Than Just Nails */}
      <section className="experience">
        <div className="experience-heading">
          <h2>
            More<br />
            than just<br />
            nails.
          </h2>
          <div className="experience-underline"></div>
        </div>

        <div className="experience-feature">
          <svg
          className="experience-icon sparkle-icon"
          viewBox="0 0 64 64"
          fill="currentColor"
          aria-hidden="true"
          >
            <path d="M26 6 Q26 28 4 34 Q26 40 26 62 Q32 40 48 34 Q32 28 26 6Z" />
            <path d="M49 0 Q49 14 36 16 Q49 20 49 32 Q53 20 64 16 Q53 14 49 0Z" />
          </svg>

          <div className="experience-copy">
            <h3>Custom Sets</h3>
            <p>Designs that are unique to you.</p>
          </div>
        </div>

        <div className="experience-feature">

          <svg
            className="experience-icon"
            viewBox="0 0 64 64"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M32 55 C25 49 5 35 5 20 C5 5 24 2 32 16 C40 2 59 5 59 20 C59 35 39 49 32 55Z" />
          </svg>

          <div className="experience-copy">
            <h3>Good Energy</h3>
            <p>A laid-back, welcoming experience.</p>
          </div>

        </div>

        <div className="experience-feature">
            <svg
              className="experience-icon"
              viewBox="0 0 64 64"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="5" y="12" width="54" height="46" rx="7" />
              <path d="M18 5 V19 M46 5 V19 M5 30 H59" />
            </svg>
            <div className="experience-copy">
              <h3>Reliable Booking</h3>
              <p>Easy scheduling and reminders.</p>
            </div>

        </div>
      </section>
        <FeaturedGallery />
        </>
       } />

       <Route
          path="/gallery"
          element={<Gallery bookingUrl={bookingUrl} />}
        />
        
        </Routes>
      </main>

    </div>
  );
}

export default App;