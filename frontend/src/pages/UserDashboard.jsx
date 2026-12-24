
import { Link } from "react-router-dom";
import {
  User,
  Ticket,
  CalendarDays,
  History,
  Search,
  ArrowRight,
  Sparkles,
  Mail,
  ShieldCheck,
  Compass,
  MapPin,
  Clock,
} from "lucide-react";

import "../styles/userdashboard.css";

function UserDashboard() {
  // Temporary demonstration data.
  // Real user and booking information will come from Django later.
  const user = {
    name: "Guest User",
    email: "guest@example.com",
  };

  const bookings = [];

  const totalBookings = bookings.length;

  const upcomingBookings = bookings.filter(
    (booking) => booking.status?.toLowerCase() === "confirmed"
  ).length;

  const pastBookings = bookings.filter(
    (booking) =>
      ["completed", "cancelled"].includes(booking.status?.toLowerCase())
  ).length;

  const stats = [
    {
      label: "Total Bookings",
      value: totalBookings,
      icon: Ticket,
      description: "All your reservations",
      color: "purple",
    },
    {
      label: "Upcoming Events",
      value: upcomingBookings,
      icon: CalendarDays,
      description: "Events you're attending",
      color: "blue",
    },
    {
      label: "Past Bookings",
      value: pastBookings,
      icon: History,
      description: "Your previous experiences",
      color: "orange",
    },
  ];

  const actions = [
    {
      title: "Explore Events",
      description: "Discover exciting events and find your next experience.",
      icon: Search,
      link: "/events",
      label: "Browse events",
      color: "purple",
    },
    {
      title: "My Bookings",
      description: "View your upcoming reservations and ticket details.",
      icon: Ticket,
      link: "/my-bookings",
      label: "View bookings",
      color: "blue",
    },
    {
      title: "Booking History",
      description: "Keep track of your completed and cancelled bookings.",
      icon: History,
      link: "/booking-history",
      label: "View history",
      color: "orange",
    },
  ];

  const recentBooking = bookings.length > 0 ? bookings[0] : null;

  return (
    <main className="user-dashboard">

      {/* Welcome Section */}
      <section className="dashboard-welcome">
        <div className="dashboard-welcome-content">
          <span className="dashboard-eyebrow">
            <Sparkles size={15} />
            YOUR AYOJANA SPACE
          </span>

          <h1>Welcome, {user.name}!</h1>

          <p>
            Your next memorable experience could be just around
            the corner. Manage your bookings and discover what's happening.
          </p>

          <Link to="/events" className="dashboard-discover-btn">
            Discover Events <ArrowRight size={18} />
          </Link>
        </div>

        <div className="dashboard-user-profile">
          <div className="dashboard-profile-avatar">
            <User size={32} />
          </div>

          <div className="dashboard-profile-info">
            <span>YOUR ACCOUNT</span>
            <strong>{user.name}</strong>
            <small>{user.email}</small>
          </div>

          <div className="dashboard-profile-verified">
            <ShieldCheck size={19} />
          </div>
        </div>
      </section>

      {/* Booking Statistics */}
      <section className="dashboard-stats-section">
        <div className="dashboard-section-heading">
          <div>
            <span>YOUR ACTIVITY</span>
            <h2>Booking Overview</h2>
          </div>
        </div>

        <div className="dashboard-stats">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className={`dashboard-stat-card ${stat.color}`}
              >
                <div className="dashboard-stat-top">
                  <div className="dashboard-stat-icon">
                    <Icon size={23} />
                  </div>
                  <span>{stat.label}</span>
                </div>

                <h2>{stat.value}</h2>
                <p>{stat.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="dashboard-quick-actions">
        <div className="dashboard-section-heading">
          <div>
            <span>MAKE THE MOST OF AYOJANA</span>
            <h2>Quick Actions</h2>
          </div>
        </div>

        <div className="dashboard-action-grid">
          {actions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                to={action.link}
                key={action.title}
                className="dashboard-action-card"
              >
                <div className={`dashboard-action-icon ${action.color}`}>
                  <Icon size={25} />
                </div>

                <h3>{action.title}</h3>
                <p>{action.description}</p>

                <span className="dashboard-action-link">
                  {action.label} <ArrowRight size={16} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Activity */}
      <section className="dashboard-recent-section">
        <div className="dashboard-section-heading">
          <div>
            <span>YOUR LATEST ACTIVITY</span>
            <h2>Recent Bookings</h2>
          </div>

          <Link to="/my-bookings" className="dashboard-view-all">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        {recentBooking ? (
          <article className="dashboard-recent-card">
            <div className="dashboard-recent-icon">
              <Ticket size={25} />
            </div>

            <div className="dashboard-recent-details">
              <h3>{recentBooking.eventName}</h3>

              <p>
                <CalendarDays size={15} />
                {recentBooking.date}
              </p>

              <p>
                <MapPin size={15} />
                {recentBooking.location}
              </p>

              <small>
                Booking ID: {recentBooking.reference}
              </small>
            </div>

            <div className="dashboard-recent-amount">
              <span>Total Amount</span>
              <strong>
                ₹{Number(recentBooking.totalAmount).toLocaleString("en-IN")}
              </strong>
            </div>
          </article>
        ) : (
          <div className="dashboard-recent-empty">
            <div className="dashboard-recent-empty-icon">
              <Clock size={24} />
            </div>

            <div>
              <h3>No Recent Activity</h3>
              <p>
                Your latest event bookings will appear here once you
                reserve an event.
              </p>
            </div>

            <Link to="/events">
              Explore Events <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* Account Information */}
      <section className="dashboard-account-section">
        <div className="dashboard-account-card">
          <div className="dashboard-account-icon">
            <Mail size={23} />
          </div>

          <div>
            <span>ACCOUNT INFORMATION</span>
            <h3>Your Profile</h3>
            <p>
              Your personal account details will be available here.
            </p>
          </div>

          <div className="dashboard-account-email">
            <small>Email Address</small>
            <strong>{user.email}</strong>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="dashboard-bottom-cta">
        <div className="dashboard-cta-icon">
          <Compass size={30} />
        </div>

        <div>
          <h2>Ready for your next experience?</h2>
          <p>Explore events, connect with experiences and make memories.</p>
        </div>

        <Link to="/events">
          Explore Now <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default UserDashboard;
