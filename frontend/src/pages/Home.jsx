
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Play,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import "../styles/ayojana-home.css";

const slides = [
  "/images/hero-1.jpg",
  "/images/hero-2.jpg",
  "/images/hero-3.jpg",
  "/images/hero-4.jpg",
  "/images/hero-5.jpg",
  "/images/hero-6.jpg",
  "/images/hero7.jpg",
];

const categories = [
  { number: "01", name: "Weddings", category: "Wedding" },
  { number: "02", name: "Corporate Events", category: "Corporate" },
  { number: "03", name: "College Events", category: "College" },
  { number: "04", name: "Celebrations", category: "Celebration" },
];

function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const previousSlide = () => {
    setActiveSlide((current) =>
      (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) =>
      (current + 1) % slides.length
    );
  };

  return (
    <main className="ayojana-home">
      <section className="ayojana-hero">

        <div className="ayojana-slideshow">
          {slides.map((image, index) => (
            <div
              key={image}
              className={`ayojana-slide ${
                activeSlide === index ? "active" : ""
              }`}
              style={{ backgroundImage: `url("${image}")` }}
            />
          ))}
        </div>

        <div className="ayojana-overlay" />

        <div className="ayojana-hero-content">
          <span className="ayojana-eyebrow">
            <Sparkles size={15} />
            DISCOVER · CONNECT · CELEBRATE
          </span>

          <h1>
            Ayojana
            <span>Where Experiences Find Their Moment.</span>
          </h1>

          <p>
            Discover exciting events, book your experiences
            and make every special moment unforgettable.
          </p>

          <div className="ayojana-hero-buttons">
            <Link to="/events" className="ayojana-primary-btn">
              Explore Events
              <ArrowRight size={18} />
            </Link>

            <button
              className="ayojana-secondary-btn"
              onClick={() =>
                document
                  .getElementById("how-it-works")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <Play size={17} />
              How It Works
            </button>
          </div>
        </div>

        <div className="ayojana-signboards">
          {categories.map((item) => (
            <Link
              key={item.category}
              to={`/events?category=${item.category}`}
            >
              <span>{item.number}</span>
              {item.name}
              <ArrowRight size={15} />
            </Link>
          ))}
        </div>

        <div className="ayojana-slider-controls">
          <button
            onClick={previousSlide}
            aria-label="Previous background image"
          >
            <ChevronLeft size={20} />
          </button>

          <div className="ayojana-slider-dots">
            {slides.map((slide, index) => (
              <button
                key={slide}
                className={activeSlide === index ? "active" : ""}
                onClick={() => setActiveSlide(index)}
                aria-label={`Show slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            aria-label="Next background image"
          >
            <ChevronRight size={20} />
          </button>
        </div>

      </section>

      <section id="how-it-works" className="ayojana-intro-section">
        <span>YOUR EXPERIENCE STARTS HERE</span>
        <h2>Find the moment worth celebrating.</h2>
        <p>
          From intimate gatherings to grand celebrations,
          discover events that bring people together.
        </p>
        <Link to="/events">
          Discover Events <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default Home;
