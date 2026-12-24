
import { Link } from "react-router-dom";
import {
  History,
  CalendarDays,
  Ticket,
  ArrowRight,
  Clock,
  ReceiptText,
} from "lucide-react";

import "../styles/bookinghistory.css";

function BookingHistory() {
  // Temporary data. Backend integration will be added later.
  const bookingHistory = [];

  return (
    <main className="booking-history-page">
      <section className="booking-history-hero">
        <div className="booking-history-hero-content">
          <span className="booking-history-eyebrow">
            <History size={15} />
            YOUR JOURNEY WITH AYOJANA
          </span>

          <h1>Booking History</h1>

          <p>
            Look back on your experiences, review past reservations
            and keep track of cancelled bookings.
          </p>
        </div>

        <div className="booking-history-hero-icon">
          <ReceiptText size={76} strokeWidth={1.2} />
        </div>
      </section>

      <section className="booking-history-content">
        <div className="booking-history-heading">
          <div>
            <span>YOUR RECORDS</span>
            <h2>Past Activity</h2>
          </div>

          <Link to="/my-bookings" className="history-current-link">
            Current Bookings <ArrowRight size={17} />
          </Link>
        </div>

        {bookingHistory.length > 0 ? (
          <div className="booking-history-list">
            {bookingHistory.map((booking) => (
              <article key={booking.id} className="history-card">
                <div className="history-icon">
                  <Ticket size={25} />
                </div>

                <div className="history-details">
                  <h2>{booking.eventName}</h2>

                  <p>
                    <CalendarDays size={16} />
                    {booking.date}
                  </p>

                  <p className="history-reference">
                    Booking ID: {booking.reference}
                  </p>
                </div>

                <div className="history-amount">
                  <small>Total Amount</small>
                  <strong>
                    ₹{Number(booking.totalAmount).toLocaleString("en-IN")}
                  </strong>
                </div>

                <span
                  className={`history-status ${
                    booking.status?.toLowerCase() || "unknown"
                  }`}
                >
                  {booking.status}
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-history">
            <div className="empty-history-icon">
              <History size={39} strokeWidth={1.5} />
            </div>

            <span className="empty-history-label">
              YOUR STORY IS JUST BEGINNING
            </span>

            <h2>No Booking History</h2>

            <p>
              Your completed and cancelled bookings will appear here.
              Once you start exploring events with Ayojana, you'll
              find your booking records in one place.
            </p>

            <Link to="/events" className="history-explore-button">
              Explore Events <ArrowRight size={18} />
            </Link>

            <small>
              Looking for an upcoming event? Check your current bookings.
            </small>

            <Link to="/my-bookings" className="history-my-bookings-link">
              View My Bookings
            </Link>
          </div>
        )}
      </section>
    </main>
  );
}

export default BookingHistory;
