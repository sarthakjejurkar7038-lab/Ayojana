
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Ticket,
  CalendarDays,
  IndianRupee,
  Users,
  CheckCircle2,
  XCircle,
  Eye,
  X,
} from "lucide-react";

import { getAllBookings } from "../services/bookingService";
import "../styles/bookingmanagement.css";

function BookingManagement() {
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAllBookings();

      setBookings(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      console.error("Failed to fetch bookings:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load bookings. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  const formatDateTime = (date) => {
    if (!date) return "Not available";

    return new Date(date).toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const filteredBookings = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return bookings.filter((booking) => {
      const customerName =
        booking.user_name || booking.username || "";

      const email = booking.user_email || "";

      const matchesSearch =
        booking.booking_id?.toLowerCase().includes(searchValue) ||
        customerName.toLowerCase().includes(searchValue) ||
        email.toLowerCase().includes(searchValue) ||
        booking.event_title?.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" ||
        booking.status === statusFilter.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [bookings, search, statusFilter]);

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "confirmed"
  ).length;

  const cancelledCount = bookings.filter(
    (booking) => booking.status === "cancelled"
  ).length;

  const totalRevenue = bookings
    .filter((booking) => booking.status === "confirmed")
    .reduce(
      (total, booking) => total + Number(booking.total_amount || 0),
      0
    );

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("All");
  };

  return (
    <main className="booking-management-page">
      <section className="booking-management-header">
        <div>
          <span className="admin-section-label">
            ADMINISTRATION
          </span>

          <h1>Booking Management</h1>

          <p>
            Monitor customer bookings and view their booking status.
          </p>
        </div>
      </section>

      <section className="booking-management-stats">
        <div className="booking-stat-card">
          <div className="booking-stat-icon total">
            <Ticket size={21} />
          </div>

          <div>
            <h2>{bookings.length}</h2>
            <p>Total Bookings</p>
          </div>
        </div>

        <div className="booking-stat-card">
          <div className="booking-stat-icon confirmed">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <h2>{confirmedCount}</h2>
            <p>Confirmed</p>
          </div>
        </div>

        <div className="booking-stat-card">
          <div className="booking-stat-icon cancelled">
            <XCircle size={21} />
          </div>

          <div>
            <h2>{cancelledCount}</h2>
            <p>Cancelled</p>
          </div>
        </div>

        <div className="booking-stat-card revenue-stat">
          <div className="booking-stat-icon revenue">
            <IndianRupee size={21} />
          </div>

          <div>
            <h2>
              ₹{totalRevenue.toLocaleString("en-IN")}
            </h2>
            <p>Confirmed Revenue</p>
          </div>
        </div>
      </section>

      <section className="booking-management-content">
        <div className="booking-management-topbar">
          <div>
            <h2>All Bookings</h2>

            <p>
              Showing {filteredBookings.length} of {bookings.length} bookings
            </p>
          </div>
        </div>

        {error && (
          <div className="booking-action-message">
            {error}
            <button type="button" onClick={fetchBookings}>
              Retry
            </button>
          </div>
        )}

        <div className="booking-management-toolbar">
          <div className="booking-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search booking ID, customer or event..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="booking-clear-search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter bookings by status"
          >
            <option value="All">All Statuses</option>
            <option value="confirmed">Confirmed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="booking-management-list">
          {loading ? (
            <div className="no-admin-bookings">
              <h3>Loading bookings...</h3>
              <p>Please wait while we fetch booking records.</p>
            </div>
          ) : filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => {
              const customerName =
                booking.user_name ||
                booking.username ||
                `User #${booking.user}`;

              const email =
                booking.user_email || "Email not available";

              const statusLabel =
                booking.status === "confirmed"
                  ? "Confirmed"
                  : "Cancelled";

              return (
                <article
                  className="admin-booking-card"
                  key={booking.id}
                >
                  <div className="admin-booking-main">
                    <div className="booking-id">
                      <div className="booking-id-icon">
                        <Ticket size={19} />
                      </div>

                      <div>
                        <span>BOOKING REFERENCE</span>
                        <strong>{booking.booking_id}</strong>
                      </div>
                    </div>

                    <span
                      className={`booking-status ${booking.status}`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  <div className="admin-booking-details">
                    <div className="booking-detail-item">
                      <span className="booking-detail-label">
                        <Users size={14} /> Customer
                      </span>

                      <strong>{customerName}</strong>
                      <small>{email}</small>
                    </div>

                    <div className="booking-detail-item">
                      <span className="booking-detail-label">
                        <CalendarDays size={14} /> Event
                      </span>

                      <strong>{booking.event_title}</strong>
                      <small>
                        {formatDate(booking.event_date)}
                      </small>
                    </div>

                    <div className="booking-detail-item">
                      <span className="booking-detail-label">
                        Booking Date
                      </span>

                      <strong>
                        {formatDateTime(booking.booked_at)}
                      </strong>
                    </div>

                    <div className="booking-detail-item">
                      <span className="booking-detail-label">
                        Tickets
                      </span>

                      <strong>{booking.quantity}</strong>
                    </div>

                    <div className="booking-detail-item">
                      <span className="booking-detail-label">
                        Total Amount
                      </span>

                      <strong className="booking-amount">
                        <IndianRupee size={15} />
                        {Number(
                          booking.total_amount || 0
                        ).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>
                </article>
              );
            })
          ) : (
            <div className="no-admin-bookings">
              <div className="no-bookings-icon">
                <Eye size={26} />
              </div>

              <h3>No bookings found</h3>

              <p>
                No bookings match your current search or selected status.
              </p>

              <button
                type="button"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default BookingManagement;
