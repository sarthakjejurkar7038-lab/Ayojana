
import { useState } from "react";
import {
  Search,
  MapPin,
  SlidersHorizontal,
  Sparkles,
  CalendarDays,
  ArrowRight,
  RotateCcw
} from "lucide-react";

import EventList from "../components/EventList";

function Events() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("All Categories");

  const clearFilters = () => {
    setSearch("");
    setLocation("");
    setCategory("All Categories");
  };

  return (
    <main className="events-page">

      {/* HERO SECTION */}
      <section className="events-hero">
        <div className="events-hero-content">

          <div className="events-eyebrow">
            <Sparkles size={15} />
            DISCOVER SOMETHING NEW
          </div>

          <h1>
            Find Your Next
            <span>Unforgettable Experience.</span>
          </h1>

          <p>
            Discover amazing events, connect with people and
            create memories that last a lifetime.
          </p>

          <div className="events-hero-highlights">
            <div>
              <CalendarDays size={17} />
              <span>Events for everyone</span>
            </div>

            <div>
              <MapPin size={17} />
              <span>Experiences near you</span>
            </div>
          </div>

        </div>

        <div className="events-hero-decoration">
          <div className="events-decoration-circle circle-one" />
          <div className="events-decoration-circle circle-two" />
          <div className="events-decoration-circle circle-three" />
        </div>
      </section>

      {/* SEARCH AND FILTER SECTION */}
      <section className="events-search-section">

        <div className="events-search-heading">
          <div>
            <span>YOUR NEXT EXPERIENCE STARTS HERE</span>
            <h2>Discover Events</h2>
            <p>Search and find something worth experiencing.</p>
          </div>

          <div className="events-filter-label">
            <SlidersHorizontal size={17} />
            <span>Find your perfect event</span>
          </div>
        </div>

        <div className="events-search-bar">

          <div className="events-input-group">
            <label htmlFor="event-search">Search events</label>
            <div className="events-input">
              <Search />
              <input
                id="event-search"
                type="text"
                placeholder="Event name or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="events-input-group">
            <label htmlFor="event-location">Location</label>
            <div className="events-input">
              <MapPin />
              <input
                id="event-location"
                type="text"
                placeholder="Enter city or location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>
          </div>

          <div className="events-input-group">
            <label htmlFor="event-category">Category</label>
            <select
              id="event-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All Categories</option>
              <option>Music</option>
              <option>Technology</option>
              <option>Business</option>
              <option>Education</option>
              <option>Sports</option>
              <option>Festivals</option>
            </select>
          </div>

          <div className="events-search-actions">
            <button
              type="button"
              className="events-clear-btn"
              onClick={clearFilters}
            >
              <RotateCcw size={16} />
              Clear
            </button>
          </div>

        </div>

      </section>

      {/* EVENT LIST */}
      <section className="events-results-section">
        <EventList
          search={search}
          location={location}
          category={category}
        />
      </section>

      {/* BOTTOM CTA */}
      <section className="events-bottom-cta">
        <div>
          <span>MAKE EVERY MOMENT COUNT</span>
          <h2>Your next great experience is waiting.</h2>
          <p>Explore events and find your moment with Ayojana.</p>
        </div>

        <a href="#event-search">
          Explore Now <ArrowRight size={18} />
        </a>
      </section>

    </main>
  );
}

export default Events;
