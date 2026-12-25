
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  CalendarDays,
  Clock,
  MapPin,
  Image,
  IndianRupee,
  Ticket,
  FileText,
  Tag,
  Info,
} from "lucide-react";

import api from "../services/api";
import "../styles/addeditevent.css";

const CATEGORY_OPTIONS = [
  "Music",
  "Technology",
  "Business",
  "Workshop",
  "Sports",
  "Cultural",
];

function AddEditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(Boolean(id));
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    time: "",
    venue: "",
    location: "",
    price: "",
    capacity: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    let cancelled = false;

    const loadData = async () => {
      try {
        const categoryResponse = await api.get("/events/categories/");
        const categoryData = Array.isArray(categoryResponse.data)
          ? categoryResponse.data
          : categoryResponse.data.results || [];

        if (!cancelled) {
          setCategories(categoryData);
        }

        if (id) {
          const eventResponse = await api.get(`/events/${id}/`);
          const event = eventResponse.data;

          if (!cancelled) {
            const matchingCategory = categoryData.find(
              (item) => item.id === event.category
            );

            setFormData({
              title: event.title || "",
              category:
                event.category_name ||
                matchingCategory?.name ||
                "",
              date: event.event_date || "",
              time: event.event_time?.slice(0, 5) || "",
              venue: event.venue || "",
              location: event.location || "",
              price: event.ticket_price ?? "",
              capacity: event.total_capacity ?? "",
              image: event.image || "",
              description: event.description || "",
            });
          }
        }
      } catch (error) {
        if (!cancelled) {
          setMessage(
            error.response?.data?.detail ||
              "Unable to load event information. Please try again."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const getCategoryId = async () => {
    let category = categories.find(
      (item) =>
        item.name.toLowerCase() === formData.category.trim().toLowerCase()
    );

    if (!category) {
      const response = await api.post("/events/categories/", {
        name: formData.category.trim(),
        description: "",
      });

      category = response.data;
      setCategories((previous) => [...previous, category]);
    }

    return category.id;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.category ||
      !formData.date ||
      !formData.time ||
      !formData.venue.trim() ||
      !formData.location.trim() ||
      formData.price === "" ||
      formData.capacity === "" ||
      !formData.description.trim()
    ) {
      setMessage("Please fill in all required fields.");
      return;
    }

    if (
      !Number.isFinite(Number(formData.price)) ||
      Number(formData.price) < 0 ||
      !Number.isInteger(Number(formData.capacity)) ||
      Number(formData.capacity) <= 0
    ) {
      setMessage(
        "Enter a valid ticket price and positive whole-number capacity."
      );
      return;
    }

    if (
      formData.image &&
      !/^https?:\/\/.+/i.test(formData.image.trim())
    ) {
      setMessage(
        "Please enter a valid image URL beginning with http:// or https://."
      );
      return;
    }

    setSubmitting(true);
    setMessage("");

    try {
      const categoryId = await getCategoryId();

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: categoryId,
        event_date: formData.date,
        event_time: formData.time,
        venue: formData.venue.trim(),
        location: formData.location.trim(),
        ticket_price: Number(formData.price),
        total_capacity: Number(formData.capacity),
        image: formData.image.trim() || null,
      };

      if (id) {
        await api.put(`/events/${id}/`, payload);
      } else {
        await api.post("/events/", payload);
      }

      setMessage(
        id
          ? "Event updated successfully!"
          : "Event created successfully!"
      );

      setTimeout(() => {
        navigate("/admin/events");
      }, 1200);
    } catch (error) {
      const errorData = error.response?.data;

      if (errorData && typeof errorData === "object") {
        const firstError = Object.entries(errorData)[0];

        if (firstError) {
          const [field, detail] = firstError;
          const errorMessage = Array.isArray(detail)
            ? detail.join(" ")
            : typeof detail === "string"
              ? detail
              : "Please check the entered details.";

          setMessage(`${field}: ${errorMessage}`);
        } else {
          setMessage("Unable to save event. Please try again.");
        }
      } else {
        setMessage(
          error.message || "Unable to connect to the backend."
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="add-edit-event-page">
        <p>Loading event information...</p>
      </main>
    );
  }

  return (
    <main className="add-edit-event-page">
      <div className="add-edit-event-header">
        <Link to="/admin/events" className="back-to-events">
          <ArrowLeft size={17} />
          Back to Events
        </Link>

        <div className="add-edit-heading-content">
          <span className="admin-section-label">ADMINISTRATION</span>
          <h1>{id ? "Edit Event" : "Create New Event"}</h1>
          <p>
            {id
              ? "Make changes to your event information below."
              : "Add the details below to publish a new event on Ayojana."}
          </p>
        </div>
      </div>

      <form className="event-form" onSubmit={handleSubmit}>
        <div className="event-form-section">
          <div className="event-form-section-heading">
            <div className="event-form-section-icon">
              <Info size={19} />
            </div>
            <div>
              <h2>Basic Information</h2>
              <p>Enter the event name and category.</p>
            </div>
          </div>

          <div className="event-form-grid">
            <div className="form-group">
              <label htmlFor="event-title">Event Title *</label>
              <input
                id="event-title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Annual Music Festival"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="event-category">Category *</label>
              <div className="event-input-with-icon">
                <Tag size={17} />
                <select
                  id="event-category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select category</option>
                  {CATEGORY_OPTIONS.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="event-description">
                Event Description *
              </label>
              <div className="event-textarea-wrapper">
                <FileText size={17} />
                <textarea
                  id="event-description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe the event, its highlights and what attendees can expect..."
                  rows="5"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="event-form-section">
          <div className="event-form-section-heading">
            <div className="event-form-section-icon">
              <CalendarDays size={19} />
            </div>
            <div>
              <h2>Date, Time & Venue</h2>
              <p>Tell attendees when and where the event takes place.</p>
            </div>
          </div>

          <div className="event-form-grid">
            <div className="form-group">
              <label htmlFor="event-date">Event Date *</label>
              <div className="event-input-with-icon">
                <CalendarDays size={17} />
                <input
                  id="event-date"
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="event-time">Event Time *</label>
              <div className="event-input-with-icon">
                <Clock size={17} />
                <input
                  id="event-time"
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="event-venue">Venue *</label>
              <input
                id="event-venue"
                name="venue"
                value={formData.venue}
                onChange={handleChange}
                placeholder="e.g. City Convention Centre"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="event-location">Location *</label>
              <div className="event-input-with-icon">
                <MapPin size={17} />
                <input
                  id="event-location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, State"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="event-form-section">
          <div className="event-form-section-heading">
            <div className="event-form-section-icon">
              <Ticket size={19} />
            </div>
            <div>
              <h2>Ticket & Capacity</h2>
              <p>Set the ticket price and total available seats.</p>
            </div>
          </div>

          <div className="event-form-grid">
            <div className="form-group">
              <label htmlFor="event-price">Ticket Price (₹) *</label>
              <div className="event-input-with-icon">
                <IndianRupee size={17} />
                <input
                  id="event-price"
                  type="number"
                  min="0"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  placeholder="0.00"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="event-capacity">
                Total Ticket Capacity *
              </label>
              <div className="event-input-with-icon">
                <Ticket size={17} />
                <input
                  id="event-capacity"
                  type="number"
                  min="1"
                  step="1"
                  name="capacity"
                  value={formData.capacity}
                  onChange={handleChange}
                  placeholder="e.g. 500"
                  required
                />
              </div>
            </div>
          </div>
        </div>

        <div className="event-form-section">
          <div className="event-form-section-heading">
            <div className="event-form-section-icon">
              <Image size={19} />
            </div>
            <div>
              <h2>Event Image</h2>
              <p>Add a publicly accessible image URL for your event.</p>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="event-image">Image URL</label>
            <input
              id="event-image"
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/event-image.jpg"
            />
          </div>

          {formData.image && (
            <div className="event-image-preview">
              <img
                src={formData.image}
                alt="Event preview"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
                onLoad={(e) => {
                  e.currentTarget.style.display = "block";
                }}
              />
            </div>
          )}
        </div>

        {message && (
          <div
            className={`event-form-message ${
              message.includes("successfully") ? "success" : "error"
            }`}
            role="status"
          >
            {message}
          </div>
        )}

        <div className="event-form-actions">
          <button
            type="button"
            className="cancel-event-btn"
            onClick={() => navigate("/admin/events")}
            disabled={submitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="save-event-btn"
            disabled={submitting}
          >
            <Save size={18} />
            {submitting
              ? "Saving..."
              : id
                ? "Update Event"
                : "Save Event"}
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddEditEvent;
