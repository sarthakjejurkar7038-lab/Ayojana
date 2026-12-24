
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Ticket,
  Clock,
  ArrowRight,
  Sparkles,
  BookmarkCheck,
  XCircle,
} from "lucide-react";

import {
  getMyBookings,
  cancelBooking,
} from "../services/bookingService";

import "../styles/mybookings.css";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cancellingId, setCancellingId] = useState(null);
  const [actionMessage, setActionMessage] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMyBookings();

      setBookings(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      console.error("Bookings loading error:", err);

      setError(
        err.response?.data?.detail ||
        "Unable to load your bookings. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric",
      }
    );
  };

  const formatTime = (time) => {
    if (!time) return "Time not available";

    const [hours, minutes] = time.split(":");
    const date = new Date();

    date.setHours(Number(hours), Number(minutes), 0);

    return date.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  // Cancel booking
  const handleCancelBooking = async (booking) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel booking ${booking.booking_id}?`
    );

    if (!confirmed) return;

    try {
      setCancellingId(booking.id);
      setActionMessage("");

      await cancelBooking(booking.id);

      setBookings((previousBookings) =>
        previousBookings.map((item) =>
          item.id === booking.id
            ? { ...item, status: "cancelled" }
            : item
        )
      );

      setActionMessage(
        `Booking ${booking.booking_id} cancelled successfully.`
      );

    } catch (err) {
      console.error("Booking cancellation error:", err);

      setActionMessage(
        err.response?.data?.message ||
        err.response?.data?.detail ||
        "Unable to cancel booking. Please try again."
      );
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <main className="my-bookings-page">
      <section className="my-bookings-hero">
        <div className="my-bookings-hero-content">
          <span className="my-bookings-eyebrow">
            <Sparkles size={15} />
            YOUR EXPERIENCE, ALL IN ONE PLACE
          </span>

          <h1>My Bookings</h1>

          <p>
            Every great experience starts with a booking.
            Keep your event plans organised and ready.
          </p>
        </div>

        <div className="my-bookings-hero-icon">
          <BookmarkCheck size={76} strokeWidth={1.2} />
        </div>
      </section>

      <section className="my-bookings-content">
        <div className="my-bookings-section-heading">
          <div>
            <span>YOUR ACTIVITY</span>
            <h2>Booking Overview</h2>
          </div>

          <Link to="/events" className="my-bookings-explore-link">
            Explore Events <ArrowRight size={17} />
          </Link>
        </div>

        {actionMessage && (
          <p role="status" className="booking-action-message">
            {actionMessage}
          </p>
        )}

        {loading ? (
          <div className="empty-bookings">
            <p>Loading your bookings...</p>
          </div>
        ) : error ? (
          <div className="empty-bookings">
            <div className="empty-bookings-icon">
              <Ticket size={38} strokeWidth={1.5} />
            </div>

            <h2>Unable to Load Bookings</h2>
            <p>{error}</p>

            <button
              type="button"
              className="empty-bookings-button"
              onClick={fetchBookings}
            >
              Try Again
            </button>
          </div>
        ) : bookings.length > 0 ? (
          <div className="my-bookings-list">
            {bookings.map((booking) => (
              <article key={booking.id} className="my-booking-card">
                <div className="my-booking-image">
                  {booking.event_image ? (
                    <img
                      src={booking.event_image}
                      alt={booking.event_title}
                    />
                  ) : (
                    <div className="event-image-placeholder">
                      <CalendarDays size={35} />
                    </div>
                  )}
                </div>

                <div className="my-booking-details">
                  <span
                    className={`my-booking-status ${
                      booking.status?.toLowerCase() || "confirmed"
                    }`}
                  >
                    {booking.status || "Confirmed"}
                  </span>

                  <h2>{booking.event_title}</h2>

                  <div className="my-booking-info">
                    <p>
                      <CalendarDays size={17} />
                      {formatDate(booking.event_date)}
                    </p>

                    <p>
                      <MapPin size={17} />
                      {booking.venue || "Venue not available"}
                    </p>

                    <p>
                      <Clock size={17} />
                      {formatTime(booking.event_time)}
                    </p>

                    <p>
                      <Ticket size={17} />
                      {booking.quantity} Tickets
                    </p>

                    <p>
                      <Clock size={17} />
                      Booking ID: {booking.booking_id}
                    </p>
                  </div>
                </div>

                <div className="my-booking-price">
                  <span>Total Amount</span>
                  <h3>
                    ₹{Number(booking.total_amount).toLocaleString("en-IN")}
                  </h3>

                  {booking.status === "confirmed" ? (
                    <button
                      type="button"
                      className="cancel-booking-btn"
                      onClick={() => handleCancelBooking(booking)}
                      disabled={cancellingId !== null}
                    >
                      <XCircle size={16} />
                      {cancellingId === booking.id
                        ? "Cancelling..."
                        : "Cancel Booking"}
                    </button>
                  ) : (
                    <span className="booking-cancelled-label">
                      Booking Cancelled
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-bookings">
            <div className="empty-bookings-icon">
              <Ticket size={38} strokeWidth={1.5} />
            </div>

            <span className="empty-bookings-label">
              YOUR NEXT EXPERIENCE AWAITS
            </span>

            <h2>No Bookings Yet</h2>

            <p>
              You haven't booked any events yet. Discover something
              exciting, reserve your tickets and make your next
              moment memorable.
            </p>

            <Link to="/events" className="empty-bookings-button">
              Explore Events <ArrowRight size={18} />
            </Link>

            <small>
              Your bookings will appear here once you reserve an event.
            </small>
          </div>
        )}
      </section>
    </main>
  );
}

export default MyBookings;
