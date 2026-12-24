
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  Ticket,
  Users,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CalendarCheck,
} from "lucide-react";

import { getEventById } from "../services/eventService";

function EventDetails() {
  const { id } = useParams();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch selected event from Django backend
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");
        setEvent(null);

        const data = await getEventById(id);
        setEvent(data);
      } catch (err) {
        console.error("Error fetching event:", err);

        if (err.response?.status === 404) {
          setError("Event Not Found");
        } else {
          setError(
            err.response?.data?.detail ||
            "Unable to load event details. Please try again."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  // Format date
  const formatDate = (date) => {
    if (!date) return "To be announced";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  // Format time
  const formatTime = (time) => {
    if (!time) return "To be announced";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Loading screen
  if (loading) {
    return (
      <main className="event-details-page">
        <div className="event-not-found">
          <p>Loading event details...</p>
        </div>
      </main>
    );
  }

  // Error or event not found
  if (error || !event) {
    return (
      <main className="event-details-page">
        <div className="event-not-found">
          <div className="not-found-icon">
            <Ticket size={32} />
          </div>

          <span className="event-details-label">
            EVENT UNAVAILABLE
          </span>

          <h2>{error === "Event Not Found" ? error : "Unable to Load Event"}</h2>

          <p>
            {error === "Event Not Found"
              ? "The event you are looking for may have been removed or the link may be incorrect."
              : error}
          </p>

          <Link to="/events" className="back-events-button">
            <ArrowLeft size={17} />
            Explore Other Events
          </Link>
        </div>
      </main>
    );
  }

  const isSoldOut = Number(event.available_tickets) <= 0;

  const eventLocation = event.venue || "To be announced";
  const eventCategory = event.category_name || "Event";

  return (
    <main className="event-details-page">
      <div className="event-details-wrapper">

        {/* Back navigation */}
        <Link to="/events" className="back-to-events">
          <ArrowLeft size={17} />
          Back to Events
        </Link>

        {/* Event banner */}
        <section className="event-details-container">

          <div className="event-details-image">
            {event.image ? (
              <img
                src={event.image}
                alt={event.title}
              />
            ) : (
              <div className="event-image-placeholder">
                <CalendarDays size={50} />
              </div>
            )}

            <span className="event-details-category">
              {eventCategory}
            </span>

            <div className="event-image-caption">
              <span>AYOJANA PRESENTS</span>
              <h2>{event.title}</h2>
            </div>
          </div>

          {/* Event content */}
          <div className="event-details-content">

            <div className="event-content-heading">
              <div>
                <span className="event-details-label">
                  DISCOVER THE EXPERIENCE
                </span>

                <h1>{event.title}</h1>
              </div>

              <span className="event-status">
                <span className="status-dot"></span>
                {isSoldOut ? "Sold Out" : "Upcoming Event"}
              </span>
            </div>

            <p className="event-description">
              {event.description ||
                "Join us for an unforgettable experience. Discover exciting moments, connect with people and create memories that last a lifetime."}
            </p>

            {/* Event information */}
            <div className="event-information-heading">
              <h3>Event Information</h3>
              <p>Everything you need to know before booking.</p>
            </div>

            <div className="event-information-grid">

              <div className="event-info-item">
                <div className="event-info-icon">
                  <CalendarDays size={21} />
                </div>

                <span>
                  <small>Event Date</small>
                  <strong>{formatDate(event.event_date)}</strong>
                </span>
              </div>

              <div className="event-info-item">
                <div className="event-info-icon">
                  <Clock size={21} />
                </div>

                <span>
                  <small>Event Time</small>
                  <strong>{formatTime(event.event_time)}</strong>
                </span>
              </div>

              <div className="event-info-item">
                <div className="event-info-icon">
                  <MapPin size={21} />
                </div>

                <span>
                  <small>City / Location</small>
                  <strong>{eventLocation}</strong>
                </span>
              </div>

              <div className="event-info-item">
                <div className="event-info-icon">
                  <Ticket size={21} />
                </div>

                <span>
                  <small>Event Venue</small>
                  <strong>{eventLocation}</strong>
                </span>
              </div>

              <div className="event-info-item">
                <div className="event-info-icon">
                  <Users size={21} />
                </div>

                <span>
                  <small>Available Tickets</small>
                  <strong>{event.available_tickets}</strong>
                </span>
              </div>

              <div className="event-info-item">
                <div className="event-info-icon">
                  <CalendarCheck size={21} />
                </div>

                <span>
                  <small>Category</small>
                  <strong>{eventCategory}</strong>
                </span>
              </div>

            </div>

            {/* Booking section */}
            <div className="event-details-booking">

              <div className="event-price-info">
                <small>Ticket Price</small>
                <h2>
                  ₹{Number(event.ticket_price).toLocaleString("en-IN")}
                </h2>
                <span>Per ticket</span>
              </div>

              <div className="event-booking-action">
                <Link
                  to={`/booking/${event.id}`}
                  className={`event-book-btn ${isSoldOut ? "disabled" : ""}`}
                  aria-disabled={isSoldOut}
                  onClick={(e) => {
                    if (isSoldOut) e.preventDefault();
                  }}
                >
                  {isSoldOut ? "Sold Out" : "Book Tickets"}
                  {!isSoldOut && <ArrowRight size={18} />}
                </Link>

                <span>
                  <ShieldCheck size={15} />
                  Secure booking experience
                </span>
              </div>

            </div>

          </div>
        </section>

        {/* Bottom note */}
        <div className="event-details-footer-note">
          <ShieldCheck size={18} />
          <p>
            Book your tickets through Ayojana and get ready
            for an experience worth remembering.
          </p>
        </div>

      </div>
    </main>
  );
}

export default EventDetails;
