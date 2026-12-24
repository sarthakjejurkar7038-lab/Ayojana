
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  CalendarDays,
  MapPin,
  Ticket,
  Minus,
  Plus,
  Clock,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
} from "lucide-react";

import { getEventById } from "../services/eventService";
import { createBooking } from "../services/bookingService";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch event from Django
  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getEventById(id);
        setEvent(data);
      } catch (err) {
        console.error("Event loading error:", err);
        setError(
          err.response?.status === 404
            ? "Event Not Found"
            : "Unable to load event. Please try again."
        );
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

  // Decrease quantity
  const decreaseQuantity = () => {
    setQuantity((previous) => Math.max(1, previous - 1));
  };

  // Increase quantity
  const increaseQuantity = () => {
    setQuantity((previous) =>
      Math.min(availableTickets, previous + 1)
    );
  };

  // Create booking in PostgreSQL
  const handleBooking = async () => {
    if (!localStorage.getItem("accessToken")) {
      navigate("/login", {
        state: { from: `/booking/${id}` },
      });
      return;
    }

    if (
      isSoldOut ||
      quantity < 1 ||
      quantity > availableTickets
    ) {
      setError("Please select a valid ticket quantity.");
      return;
    }

    try {
      setBookingLoading(true);
      setError("");

      const booking = await createBooking({
        event: event.id,
        quantity: quantity,
      });

      // Navigate only after successful booking creation
      navigate(`/booking-confirmation/${event.id}`, {
        state: {
          eventId: event.id,
          quantity: booking.quantity,
          totalAmount: booking.total_amount,
          bookingId: booking.booking_id,
          booking: booking,
        },
      });

    } catch (err) {
      console.error("Booking error:", err);

      if (err.response?.status === 401) {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        navigate("/login", {
          state: { from: `/booking/${id}` },
        });
        return;
      }

      const responseData = err.response?.data;

      const message =
        typeof responseData === "string"
          ? responseData
          : responseData?.detail ||
            responseData?.non_field_errors?.[0] ||
            responseData?.message ||
            responseData?.quantity?.[0] ||
            "Booking failed. Please try again.";

      setError(message);

    } finally {
      setBookingLoading(false);
    }
  };

  // Loading screen
  if (loading) {
    return (
      <main className="booking-page booking-error-page">
        <div className="booking-error-card">
          <p>Loading event details...</p>
        </div>
      </main>
    );
  }

  // Event error
  if (!event) {
    return (
      <main className="booking-page booking-error-page">
        <div className="booking-error-card">
          <Ticket size={35} />
          <h2>{error || "Event Not Found"}</h2>
          <p>
            The event you're trying to book may no longer be available.
          </p>
          <Link to="/events">Explore Events</Link>
        </div>
      </main>
    );
  }

  const availableTickets = Math.max(
    0,
    Number(event.available_tickets || 0)
  );

  const isSoldOut = availableTickets === 0;

  const ticketPrice = Number(event.ticket_price || 0);
  const totalAmount = ticketPrice * quantity;

  return (
    <main className="booking-page">

      {/* Page heading */}
      <section className="booking-header">
        <Link to={`/events/${event.id}`} className="booking-back-link">
          <ArrowLeft size={17} />
          Back to Event
        </Link>

        <span className="booking-eyebrow">
          YOUR EXPERIENCE STARTS HERE
        </span>

        <h1>Complete Your Booking</h1>

        <p>
          Select your tickets and review the details before continuing.
        </p>
      </section>

      <section className="booking-container">

        {/* Left: Event information */}
        <div className="booking-left-column">

          <div className="booking-event-card">
            <div className="booking-event-image">
              {event.image ? (
                <img src={event.image} alt={event.title} />
              ) : (
                <div className="event-image-placeholder">
                  <CalendarDays size={40} />
                </div>
              )}

              <span className="booking-category">
                {event.category_name || "Event"}
              </span>
            </div>

            <div className="booking-event-content">
              <span className="booking-card-label">
                EVENT DETAILS
              </span>

              <h2>{event.title}</h2>

              <div className="booking-event-info">
                <div>
                  <CalendarDays size={18} />
                  <span>
                    <small>Date</small>
                    <strong>{formatDate(event.event_date)}</strong>
                  </span>
                </div>

                <div>
                  <Clock size={18} />
                  <span>
                    <small>Time</small>
                    <strong>{formatTime(event.event_time)}</strong>
                  </span>
                </div>

                <div>
                  <MapPin size={18} />
                  <span>
                    <small>Venue</small>
                    <strong>{event.venue}</strong>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Booking guidance */}
          <div className="booking-guidance">
            <div className="booking-guidance-icon">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h3>Secure your experience</h3>
              <p>
                Review your ticket quantity and total amount before
                confirming your booking.
              </p>
            </div>
          </div>

        </div>

        {/* Right: Ticket selection and summary */}
        <div className="booking-selection">

          <div className="booking-selection-heading">
            <div>
              <span className="booking-card-label">
                TICKET SELECTION
              </span>
              <h2>Choose Your Tickets</h2>
            </div>

            <div className="booking-ticket-icon">
              <Ticket size={22} />
            </div>
          </div>

          {/* Ticket type */}
          <div className="ticket-quantity">
            <div className="ticket-type-info">
              <div className="ticket-type-icon">
                <Users size={21} />
              </div>

              <div>
                <strong>General Admission</strong>
                <small>Standard event entry</small>
                <b>
                  ₹{ticketPrice.toLocaleString("en-IN")}
                  <span> / ticket</span>
                </b>
              </div>
            </div>

            <div className="quantity-controls">
              <button
                type="button"
                onClick={decreaseQuantity}
                disabled={quantity <= 1 || isSoldOut || bookingLoading}
                aria-label="Decrease ticket quantity"
              >
                <Minus size={16} />
              </button>

              <strong>{quantity}</strong>

              <button
                type="button"
                onClick={increaseQuantity}
                disabled={
                  quantity >= availableTickets ||
                  isSoldOut ||
                  bookingLoading
                }
                aria-label="Increase ticket quantity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          {/* Availability */}
          <div className={`tickets-available ${isSoldOut ? "sold-out" : ""}`}>
            <span className="availability-dot"></span>
            {isSoldOut
              ? "Currently sold out"
              : `${availableTickets} tickets currently available`}
          </div>

          {/* Summary */}
          <div className="booking-summary">
            <h3>Booking Summary</h3>

            <div className="booking-summary-row">
              <span>Ticket price</span>
              <strong>₹{ticketPrice.toLocaleString("en-IN")}</strong>
            </div>

            <div className="booking-summary-row">
              <span>Number of tickets</span>
              <strong>× {quantity}</strong>
            </div>

            <div className="booking-summary-divider"></div>

            <div className="booking-total">
              <span>Total Amount</span>
              <strong>
                ₹{totalAmount.toLocaleString("en-IN")}
              </strong>
            </div>

            <p className="booking-summary-note">
              <CheckCircle2 size={15} />
              No additional booking charges in this demo.
            </p>
          </div>

          {/* Error message */}
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}

          {/* Continue */}
          <button
            type="button"
            className="confirm-booking-btn"
            onClick={handleBooking}
            disabled={isSoldOut || bookingLoading}
          >
            {isSoldOut
              ? "Tickets Sold Out"
              : bookingLoading
                ? "Processing Booking..."
                : (
                  <>
                    Proceed to Confirmation
                    <ArrowRight size={18} />
                  </>
                )}
          </button>

          <Link
            to={`/events/${event.id}`}
            className="back-event-link"
          >
            Return to Event Details
          </Link>

          <div className="booking-demo-note">
            <ShieldCheck size={16} />
            <span>
              Demo booking flow. No real payment will be processed.
            </span>
          </div>

        </div>
      </section>
    </main>
  );
}

export default Booking;
