import "../styles/footer.css";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <img
              src="/images/ayojana-logo-dark.png"
              alt="Ayojana"
            />
          </Link>

          <p>Where Experiences Find Their Moment.</p>
          <span>Creating memorable experiences, one event at a time.</span>
        </div>

        <div className="footer-links">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/events">Discover Events</Link>
          <Link to="/about">About Us</Link>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <Link to="/contact">Contact Us</Link>
          <a href="mailto:hello@ayojana.com">Email Support</a>
        </div>

        <div className="footer-social">
          <h3>Connect With Us</h3>
          <a
            href="mailto:hello@ayojana.com"
            aria-label="Email Ayojana"
          >
            <Mail size={20} />
            <span>hello@ayojana.com</span>
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Ayojana.
          All rights reserved.
        </p>
        <p>Made for moments that matter.</p>
      </div>
    </footer>
  );
}

export default Footer;
