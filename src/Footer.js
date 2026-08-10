import React from "react";

function Footer({ onAddMovie }) {
  return (
    <footer className="netflix-footer">

      {/* ONLY FOOTER CONTAINER */}
      <div className="container">

        {/* FOOTER TOP */}
        <div className="footer-top">

          <div className="footer-logo">
            NETFLIX
          </div>

          <p>
            Your ultimate movie destination. Watch Hollywood,
            Bollywood and Lollywood movies all in one place.
          </p>

        </div>

        <div className="footer-divider"></div>

        {/* FOOTER COLUMNS */}
        <div className="row footer-columns">

          {/* MOVIES */}
          <div className="col-md-4 footer-column">

            <h4>MOVIES</h4>

            <a href="#movies">
              🎬 All Movies
            </a>

            <a href="#hollywood">
              🎥 Hollywood
            </a>

            <a href="#bollywood">
              🎞️ Bollywood
            </a>

            <a href="#lollywood">
              🎭 Lollywood
            </a>

          </div>

          {/* USEFUL LINKS */}
          <div className="col-md-4 footer-column">

            <h4>USEFUL LINKS</h4>

            <a href="#home">
              🏠 Home
            </a>

            <a href="#movies">
              🎬 Movies
            </a>

            <button
              type="button"
              onClick={onAddMovie}
            >
              ＋ Add Movie
            </button>

            <a href="#about">
              ℹ️ About
            </a>

          </div>

          {/* CONTACT */}
          <div className="col-md-4 footer-column">

            <h4>CONTACT</h4>

            <span>
              📍 Karachi, Pakistan
            </span>

            <span>
              ✉️ info@netflixmovie.com
            </span>

            <span>
              📞 +92 300 1234567
            </span>

            <span>
              🎬 Netflix Movie App
            </span>

          </div>

        </div>

        {/* SOCIAL ICONS */}
        <div className="footer-social">

          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noreferrer"
          >
            f
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noreferrer"
          >
            ◎
          </a>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noreferrer"
          >
            ▶
          </a>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noreferrer"
          >
            ♪
          </a>

        </div>

        {/* COPYRIGHT */}
        <div className="footer-bottom">

          <p>
            © 2026 Netflix Movie App — All Rights Reserved.
          </p>

          <p>
            Made with ❤️ for Movie Lovers
          </p>

        </div>

      </div>

    </footer>
  );
}

export default Footer;