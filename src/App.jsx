import { useState } from 'react';
import './App.css';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const bookingUrl = 'https://www.instagram.com/flambingonailss/';

  return (
    <div className="website">

      <header className="navbar">

        <a href="#home" className="brand">
          <span className="brand-star">✦</span>
          <span className="brand-name">FLAMBINGO</span>
          <span className="brand-script">Nails</span>
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
          <a href="#home" className="active">Home</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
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
              <div className="photo-placeholder">
                Nail Photo 1
              </div>
              <div className="tape"></div>
            </div>

            <div className="polaroid photo-two">
              <div className="photo-placeholder">
                Nail Photo 2
              </div>
            </div>

            <div className="polaroid photo-three">
              <div className="photo-placeholder">
                Nail Photo 3
              </div>
            </div>

            <div className="art-caption">
              Custom<br />Sets
            </div>

            <span className="art-heart">♡</span>

          </div>

        </section>

      </main>

    </div>
  );
}

export default App;