
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Ticket,
  Users,
  IndianRupee,
  PlusCircle,
  ClipboardList,
  ArrowRight,
  LayoutDashboard,
  Activity,
  Settings,
  Clock,
  ChartNoAxesCombined,
} from "lucide-react";

import { getAdminDashboardStats } from "../services/bookingService";
import "../styles/admindashboard.css";

function AdminDashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch live dashboard statistics from Django
  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminDashboardStats();

      setDashboardData(data);
    } catch (err) {
      console.error("Dashboard statistics error:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load dashboard statistics. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const formatCurrency = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });
  };

  const stats = [
    {
      label: "Total Events",
      value: dashboardData?.total_events ?? 0,
      description: `${dashboardData?.active_events ?? 0} active events`,
      icon: CalendarDays,
      color: "purple",
    },
    {
      label: "Total Bookings",
      value: dashboardData?.total_bookings ?? 0,
      description: `${dashboardData?.confirmed_bookings ?? 0} confirmed bookings`,
      icon: Ticket,
      color: "blue",
    },
    {
      label: "Registered Users",
      value: dashboardData?.total_users ?? 0,
      description: "Total platform users",
      icon: Users,
      color: "orange",
    },
    {
      label: "Total Revenue",
      value: `₹${formatCurrency(dashboardData?.total_revenue)}`,
      description: "Revenue from confirmed bookings",
      icon: IndianRupee,
      color: "green",
    },
  ];

  const managementItems = [
    {
      title: "Event Management",
      description: "Create, update, deactivate and manage platform events.",
      icon: CalendarDays,
      link: "/admin/events",
      action: "Manage Events",
      color: "purple",
    },
    {
      title: "Booking Management",
      description: "View customer bookings and their booking status.",
      icon: ClipboardList,
      link: "/admin/bookings",
      action: "Manage Bookings",
      color: "blue",
    },
    {
      title: "View All Events",
      description: "Preview the events currently available to customers.",
      icon: Ticket,
      link: "/events",
      action: "Explore Events",
      color: "orange",
    },
  ];

  // Recent activity is not yet provided by the backend.
  const recentActivity = [];

  return (
    <main className="admin-dashboard">
      <section className="admin-dashboard-header">
        <div className="admin-header-content">
          <span className="admin-dashboard-eyebrow">
            <LayoutDashboard size={15} />
            AYOJANA ADMINISTRATION
          </span>

          <h1>Admin Dashboard</h1>

          <p>
            Manage your events, monitor bookings and keep track
            of everything happening on your platform.
          </p>
        </div>

        <Link to="/admin/events/add" className="admin-add-event">
          <PlusCircle size={19} />
          Add New Event
        </Link>
      </section>

      <section className="admin-overview-section">
        <div className="admin-section-heading">
          <div>
            <span>PLATFORM OVERVIEW</span>
            <h2>At a Glance</h2>
          </div>

          <span className="admin-overview-label">
            <Activity size={15} />
            Dashboard Overview
          </span>
        </div>

        {error && (
          <div className="booking-action-message">
            <p>{error}</p>
            <button type="button" onClick={fetchDashboardStats}>
              Retry
            </button>
          </div>
        )}

        <div className="admin-stats-grid">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                className={`admin-stat-card ${stat.color}`}
                key={stat.label}
              >
                <div className="admin-stat-top">
                  <div className="admin-stat-icon">
                    <Icon size={23} />
                  </div>

                  <span>{stat.label}</span>
                </div>

                <h2>
                  {loading ? "..." : stat.value}
                </h2>

                <p>{stat.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="admin-management-section">
        <div className="admin-section-heading">
          <div>
            <span>CONTROL CENTRE</span>
            <h2>Management</h2>
          </div>
        </div>

        <div className="admin-management-grid">
          {managementItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                to={item.link}
                key={item.title}
                className="admin-management-card"
              >
                <div className={`admin-management-icon ${item.color}`}>
                  <Icon size={26} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="admin-management-action">
                  {item.action}
                  <ArrowRight size={17} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="admin-activity-section">
        <div className="admin-section-heading">
          <div>
            <span>PLATFORM UPDATES</span>
            <h2>Recent Activity</h2>
          </div>

          <span className="admin-activity-icon">
            <Clock size={17} />
          </span>
        </div>

        {recentActivity.length > 0 ? (
          <div className="admin-activity-list">
            {recentActivity.map((activity) => (
              <article
                key={activity.id}
                className="admin-activity-item"
              >
                <div className="admin-activity-dot" />

                <div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                  <small>{activity.date}</small>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="admin-activity-empty">
            <div className="admin-activity-empty-icon">
              <ChartNoAxesCombined size={28} />
            </div>

            <h3>No Recent Activity</h3>

            <p>
              New events, bookings and platform updates will
              appear here once activity data is available.
            </p>
          </div>
        )}
      </section>

      <section className="admin-dashboard-footer">
        <div className="admin-footer-icon">
          <Settings size={24} />
        </div>

        <div>
          <h3>Keep Ayojana running smoothly</h3>

          <p>
            Manage your events and stay updated with platform activity.
          </p>
        </div>

        <Link to="/admin/events">
          Manage Platform <ArrowRight size={17} />
        </Link>
      </section>
    </main>
  );
}

export default AdminDashboard;
