
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Search,
  Ticket,
  Users,
  Heart,
  Target,
  Eye,
  ArrowRight,
} from "lucide-react";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span className="about-label">ABOUT AYOJANA</span>
        <h1>
          Bringing People Together,
          <span> One Event at a Time.</span>
        </h1>
        <p>
          Ayojana makes discovering events and booking tickets
          simple, convenient, and enjoyable.
        </p>
        <Link to="/events" className="about-button">
          Explore Events <ArrowRight size={18} />
        </Link>
      </section>

      <section className="about-story">
        <div>
          <span className="about-label">OUR STORY</span>
          <h2>Every great experience begins with a plan.</h2>
          <p>
            Finding the right event and managing ticket bookings
            should not be complicated. Ayojana brings event
            discovery and booking together in one convenient
            platform.
          </p>
          <p>
            Whether it is a college gathering, a corporate
            function, a wedding, or a celebration, our goal is
            to make the experience easier for everyone.
          </p>
        </div>

        <div className="about-story-card">
          <CalendarDays size={42} />
          <h3>Where Experiences Find Their Moment.</h3>
          <p>
            Discover. Book. Celebrate.
          </p>
        </div>
      </section>

      <section className="about-mission">
        <article>
          <Target size={32} />
          <h3>Our Mission</h3>
          <p>
            To simplify event discovery and ticket booking
            through an accessible and user-friendly platform.
          </p>
        </article>

        <article>
          <Eye size={32} />
          <h3>Our Vision</h3>
          <p>
            To create a convenient space where people can
            discover meaningful events and experiences.
          </p>
        </article>
      </section>

      <section className="about-features">
        <span className="about-label">WHY AYOJANA</span>
        <h2>Everything you need in one place.</h2>

        <div className="about-feature-grid">
          <article>
            <Search size={28} />
            <h3>Discover Events</h3>
            <p>Explore events across different categories.</p>
          </article>

          <article>
            <Ticket size={28} />
            <h3>Easy Booking</h3>
            <p>Book tickets through a simple booking process.</p>
          </article>

          <article>
            <Users size={28} />
            <h3>Manage Bookings</h3>
            <p>Keep track of your bookings in one place.</p>
          </article>

          <article>
            <Heart size={28} />
            <h3>Enjoy Experiences</h3>
            <p>Spend less time managing and more time enjoying.</p>
          </article>
        </div>
      </section>

      <section className="about-cta">
        <h2>Ready to find your next experience?</h2>
        <p>Explore events and make your moments memorable.</p>
        <Link to="/events" className="about-button">
          Explore Events <ArrowRight size={18} />
        </Link>
      </section>
    </main>
  );
}

export default About;
