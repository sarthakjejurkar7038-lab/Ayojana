
import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import {
  CheckCircle2,
  CalendarDays,
  MapPin,
  Ticket,
  Hash,
  Clock,
  ArrowRight,
  Home,
  ShieldCheck,
} from "lucide-react";

import { getEventById } from "../services/eventService";

function BookingConfirmation() {
  const { id } = useParams();
  const location = useLocation();

  const booking = location.state?.booking;
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEventById(id);
        setEvent(data);
      } catch (err) {
        console.error("Confirmation event error:", err);
        setError("Unable to load event details.");
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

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

  if (loading) {
    return (
      <main className="confirmation-page confirmation-error-page">
        <div className="confirmation-error-card">
          <p>Loading your booking confirmation...</p>
        </div>
      </main>
    );
  }

  if (
    !event ||
    !booking ||
    Number(booking.event) !== Number(event.id) ||
    !booking.booking_id
  ) {
    return (
      <main className="confirmation-page confirmation-error-page">
        <div className="confirmation-error-card">
          <Ticket size={38} />
          <h2>Booking Information Not Found</h2>
          <p>
            {error ||
              "We couldn't find your booking confirmation. Please start your booking from the event details page."}
          </p>
          <Link to="/events">Explore Events</Link>
        </div>
      </main>
    );
  }

  const ticketPrice = Number(event.ticket_price || 0);
  const quantity = Number(booking.quantity || 0);
  const totalAmount = Number(booking.total_amount || 0);

  return (
    <main className="confirmation-page">
      <section className="confirmation-wrapper">

        {/* Success heading */}
        <div className="confirmation-success-section">
          <div className="confirmation-success-icon">
            <CheckCircle2 size={38} />
          </div>

          <span className="confirmation-label">
            AYOJANA · BOOKING DETAILS
          </span>

          <h1>Your Booking Summary</h1>

          <p className="confirmation-message">
            Your booking has been successfully saved.
            Please keep your booking reference for future reference.
          </p>

          <span className="confirmation-demo-status">
            Booking Confirmed · Saved in Database
          </span>
        </div>

        {/* Booking receipt */}
        <div className="confirmation-card">

          {/* Reference */}
          <div className="confirmation-reference">
            <div className="confirmation-reference-icon">
              <Hash size={21} />
            </div>

            <div>
              <small>BOOKING REFERENCE</small>
              <strong>{booking.booking_id}</strong>
            </div>

            <span className="confirmation-status">
              Confirmed
            </span>
          </div>

          {/* Event details */}
          <div className="confirmation-event">
            {event.image ? (
              <img src={event.image} alt={event.title} />
            ) : (
              <div className="event-image-placeholder">
                <CalendarDays size={35} />
              </div>
            )}

            <div className="confirmation-event-content">
              <span className="confirmation-category">
                {event.category_name || "Event"}
              </span>

              <h2>{event.title}</h2>

              <p>
                <MapPin size={15} />
                {event.venue}
              </p>
            </div>
          </div>

          {/* Event information */}
          <div className="confirmation-section-heading">
            <h3>Event Information</h3>
          </div>

          <div className="confirmation-info">

            <div>
              <CalendarDays size={19} />
              <span>
                <small>Event Date</small>
                <strong>{formatDate(event.event_date)}</strong>
              </span>
            </div>

            <div>
              <Clock size={19} />
              <span>
                <small>Event Time</small>
                <strong>{formatTime(event.event_time)}</strong>
              </span>
            </div>

            <div>
              <MapPin size={19} />
              <span>
                <small>Venue</small>
                <strong>{event.venue}</strong>
              </span>
            </div>

            <div>
              <Ticket size={19} />
              <span>
                <small>Tickets Booked</small>
                <strong>{quantity}</strong>
              </span>
            </div>

          </div>

          {/* Payment summary */}
          <div className="confirmation-payment">
            <h3>Payment Summary</h3>

            <div className="confirmation-payment-row">
              <span>Price per ticket</span>
              <strong>
                ₹{ticketPrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="confirmation-payment-row">
              <span>Number of tickets</span>
              <strong>{quantity}</strong>
            </div>

            <div className="confirmation-payment-divider"></div>

            <div className="confirmation-total">
              <span>Total Amount</span>
              <strong>
                ₹{totalAmount.toLocaleString("en-IN")}
              </strong>
            </div>

            <p className="confirmation-payment-note">
              No real payment has been processed.
            </p>
          </div>

          {/* Demo notice */}
          <div className="confirmation-notice">
            <ShieldCheck size={19} />
            <p>
              Your booking is saved in the Ayojana database.
              This is a demo booking; no real payment has been
              processed and this is not a payment receipt.
            </p>
          </div>

          {/* Actions */}
          <div className="confirmation-actions">
            <Link to="/events" className="confirmation-primary-btn">
              Explore More Events
              <ArrowRight size={17} />
            </Link>

            <Link to="/" className="confirmation-secondary-btn">
              <Home size={17} />
              Back to Home
            </Link>
          </div>

        </div>

        <p className="confirmation-footer-text">
          Thank you for choosing Ayojana.
          <br />
          Where Experiences Find Their Moment.
        </p>

      </section>
    </main>
  );
}

export default BookingConfirmation;
