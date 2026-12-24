
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  ArrowRight,
  Ticket,
} from "lucide-react";

import { getEvents } from "../services/eventService";

function EventList({ search, location, category }) {
  const navigate = useNavigate();

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch events from Django backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEvents();
        setEvents(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Error fetching events:", err);
        setError(
          err.response?.data?.detail ||
          "Unable to load events. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Format event date
  const formatDate = (date) => {
    if (!date) return "Date to be announced";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  // Filter events using search, location and category
  const filteredEvents = events.filter((event) => {
    const title = (event.title || "").toLowerCase();
    const venue = (event.venue || "").toLowerCase();
    const categoryName = (event.category_name || "").toLowerCase();

    const matchesSearch = title.includes(search.toLowerCase());

    const matchesLocation = venue.includes(location.toLowerCase());

    const matchesCategory =
      category === "All Categories" ||
      categoryName === category.toLowerCase();

    return matchesSearch && matchesLocation && matchesCategory;
  });

  return (
    <section className="event-list-section">
      <div className="event-list-heading">
        <div>
          <span className="section-label">CURATED FOR YOU</span>
          <h2>Upcoming Events</h2>
          <p>Discover experiences worth looking forward to.</p>
        </div>

        <span className="event-count">
          {loading ? "Loading..." : (
            <>
              {filteredEvents.length}{" "}
              {filteredEvents.length === 1 ? "Event" : "Events"}
            </>
          )}
        </span>
      </div>

      {/* Loading */}
      {loading && (
        <div className="no-events">
          <p>Loading events...</p>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="no-events">
          <div className="no-events-icon">
            <Ticket size={28} />
          </div>

          <h3>Something went wrong</h3>
          <p>{error}</p>

          <button
            type="button"
            className="event-view-btn"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      )}

      {/* Events */}
      {!loading && !error && filteredEvents.length > 0 && (
        <div className="event-list-grid">
          {filteredEvents.map((event) => (
            <article className="event-list-card" key={event.id}>
              <div className="event-list-image">
                {event.image ? (
                  <img
                    src={event.image}
                    alt={event.title}
                    loading="lazy"
                  />
                ) : (
                  <div className="event-image-placeholder">
                    <CalendarDays size={40} />
                  </div>
                )}

                <span className="event-category-badge">
                  {event.category_name || "Event"}
                </span>
              </div>

              <div className="event-list-details">
                <h3>{event.title}</h3>

                <div className="event-card-info">
                  <p>
                    <CalendarDays size={16} />
                    <span>{formatDate(event.event_date)}</span>
                  </p>

                  <p>
                    <MapPin size={16} />
                    <span>{event.venue}</span>
                  </p>
                </div>

                <div className="event-list-bottom">
                  <div className="event-price">
                    <small>Starting from</small>
                    <strong>
                      ₹{Number(event.ticket_price).toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <button
                    type="button"
                    className="event-view-btn"
                    onClick={() => navigate(`/events/${event.id}`)}
                  >
                    View Details
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* No events */}
      {!loading && !error && filteredEvents.length === 0 && (
        <div className="no-events">
          <div className="no-events-icon">
            <Ticket size={28} />
          </div>

          <h3>No events found</h3>

          <p>
            We couldn't find events matching your search.
            Try adjusting your search or filters.
          </p>
        </div>
      )}
    </section>
  );
}

export default EventList;
