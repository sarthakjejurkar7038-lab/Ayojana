
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Pencil,
  Power,
  CalendarDays,
  MapPin,
  IndianRupee,
  Ticket,
  CalendarCheck,
  CalendarX,
  X,
} from "lucide-react";

import {
  getAdminEvents,
  getEventCategories,
  deactivateEvent,
  updateEventStatus,
} from "../services/eventService";

import "../styles/eventmanagement.css";

function EventManagement() {
  const [eventList, setEventList] = useState([]);
  const [categoryList, setCategoryList] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  // Fetch events and categories from Django
  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError("");

      const [eventsData, categoriesData] = await Promise.all([
        getAdminEvents(),
        getEventCategories(),
      ]);

      setEventList(
        Array.isArray(eventsData)
          ? eventsData
          : eventsData.results || []
      );

      setCategoryList(
        Array.isArray(categoriesData)
          ? categoriesData
          : categoriesData.results || []
      );
    } catch (err) {
      console.error("Failed to fetch events:", err);
      setError(
        err.response?.data?.detail ||
          "Unable to load events. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const categories = [
    "All",
    ...categoryList.map((item) => item.name),
  ];

  const filteredEvents = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return eventList.filter((event) => {
      const matchesSearch =
        event.title?.toLowerCase().includes(searchText) ||
        event.venue?.toLowerCase().includes(searchText);

      const matchesCategory =
        category === "All" || event.category_name === category;

      return matchesSearch && matchesCategory;
    });
  }, [eventList, search, category]);

  const activeCount = eventList.filter(
    (event) => event.is_active
  ).length;

  const inactiveCount = eventList.length - activeCount;

  const formatDate = (date) => {
    if (!date) return "Date not available";

    return new Date(`${date}T00:00:00`).toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "short",
        year: "numeric",
      }
    );
  };

  const formatPrice = (price) => {
    return Number(price || 0).toLocaleString("en-IN");
  };

  // Activate or deactivate event through backend
  const toggleStatus = async (event) => {
    const action = event.is_active ? "deactivate" : "activate";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} "${event.title}"?`
    );

    if (!confirmed) return;

    try {
      setActionLoading(event.id);
      setError("");

      if (event.is_active) {
        await deactivateEvent(event.id);
      } else {
        await updateEventStatus(event.id, true);
      }

      await fetchEvents();
    } catch (err) {
      console.error("Event status update failed:", err);

      setError(
        err.response?.data?.detail ||
          `Unable to ${action} this event. Please try again.`
      );
    } finally {
      setActionLoading(null);
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
  };

  return (
    <main className="admin-events-page">
      <section className="admin-events-header">
        <div className="admin-events-heading">
          <span className="admin-section-label">
            ADMINISTRATION
          </span>

          <h1>Event Management</h1>

          <p>
            Manage your events, update details and control event
            availability.
          </p>
        </div>

        <Link
          to="/admin/events/add"
          className="add-event-btn"
        >
          <Plus size={19} />
          Add New Event
        </Link>
      </section>

      <section className="event-management-summary">
        <div className="event-summary-card">
          <div className="event-summary-icon total">
            <Ticket size={21} />
          </div>

          <div>
            <strong>{eventList.length}</strong>
            <span>Total Events</span>
          </div>
        </div>

        <div className="event-summary-card">
          <div className="event-summary-icon active">
            <CalendarCheck size={21} />
          </div>

          <div>
            <strong>{activeCount}</strong>
            <span>Active Events</span>
          </div>
        </div>

        <div className="event-summary-card">
          <div className="event-summary-icon inactive">
            <CalendarX size={21} />
          </div>

          <div>
            <strong>{inactiveCount}</strong>
            <span>Inactive Events</span>
          </div>
        </div>
      </section>

      <section className="event-management-content">
        <div className="event-management-topbar">
          <div>
            <h2>All Events</h2>

            <p>
              Showing {filteredEvents.length} of {eventList.length} events
            </p>
          </div>
        </div>

        {error && (
          <div className="booking-action-message">
            {error}
          </div>
        )}

        <div className="event-management-toolbar">
          <div className="event-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search by event name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {search && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearch("")}
                aria-label="Clear search"
              >
                <X size={17} />
              </button>
            )}
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Filter events by category"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Categories" : item}
              </option>
            ))}
          </select>
        </div>

        <div className="managed-events-list">
          {loading ? (
            <div className="no-managed-events">
              <h3>Loading events...</h3>
              <p>Please wait while we fetch events.</p>
            </div>
          ) : filteredEvents.length > 0 ? (
            filteredEvents.map((event) => (
              <article
                className="managed-event-card"
                key={event.id}
              >
                <div className="managed-event-image-wrapper">
                  <img
                    src={
                      event.image ||
                      "https://placehold.co/600x400?text=Ayojana+Event"
                    }
                    alt={event.title}
                    className="managed-event-image"
                    loading="lazy"
                  />

                  <span
                    className={`managed-event-status ${
                      event.is_active ? "active" : "inactive"
                    }`}
                  >
                    {event.is_active ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="managed-event-info">
                  <span className="managed-event-category">
                    {event.category_name || "Uncategorized"}
                  </span>

                  <h3>{event.title}</h3>

                  <div className="managed-event-details">
                    <span>
                      <CalendarDays size={16} />
                      {formatDate(event.event_date)}
                    </span>

                    <span>
                      <MapPin size={16} />
                      {event.venue}
                    </span>

                    <span>
                      <IndianRupee size={16} />
                      {formatPrice(event.ticket_price)}
                    </span>
                  </div>
                </div>

                <div className="managed-event-actions">
                  <Link
                    to={`/admin/events/edit/${event.id}`}
                    className="edit-event-btn"
                  >
                    <Pencil size={16} />
                    Edit Event
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleStatus(event)}
                    disabled={actionLoading === event.id}
                    className={`toggle-event-btn ${
                      event.is_active ? "deactivate" : "activate"
                    }`}
                  >
                    <Power size={16} />

                    {actionLoading === event.id
                      ? "Updating..."
                      : event.is_active
                      ? "Deactivate"
                      : "Activate"}
                  </button>
                </div>
              </article>
            ))
          ) : (
            <div className="no-managed-events">
              <div className="no-events-icon">
                <Search size={25} />
              </div>

              <h3>No events found</h3>

              <p>
                We couldn't find any events matching your search
                or category.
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

export default EventManagement;
