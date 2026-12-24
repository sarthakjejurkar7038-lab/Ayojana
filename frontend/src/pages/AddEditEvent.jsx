
import { useState } from "react";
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

import { events } from "../data/events";
import "../styles/addeditevent.css";

function AddEditEvent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const existingEvent = id
    ? events.find((event) => event.id === Number(id))
    : null;

  const [formData, setFormData] = useState({
    title: existingEvent?.title || "",
    category: existingEvent?.category || "",
    date: existingEvent?.date || "",
    time: existingEvent?.time || "",
    venue: existingEvent?.venue || "",
    location: existingEvent?.location || "",
    price: existingEvent?.price ?? "",
    capacity: existingEvent?.capacity ?? "",
    image: existingEvent?.image || "",
    description: existingEvent?.description || "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setMessage("");
  };

  const handleSubmit = (e) => {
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

    if (formData.image && !/^https?:\/\/.+/i.test(formData.image.trim())) {
      setMessage("Please enter a valid image URL beginning with http:// or https://.");
      return;
    }

    setMessage(
      "Event details validated successfully. Backend integration is pending."
    );
  };

  if (id && !existingEvent) {
    return (
      <main className="add-edit-event-page">
        <div className="event-not-found">
          <h2>Event not found</h2>
          <p>The event you're trying to access does not exist.</p>
          <Link to="/admin/events" className="back-to-events">
            <ArrowLeft size={17} />
            Back to Event Management
          </Link>
        </div>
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
                  <option value="Music">Music</option>
                  <option value="Technology">Technology</option>
                  <option value="Business">Business</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Sports">Sports</option>
                  <option value="Cultural">Cultural</option>
                </select>
              </div>
            </div>

            <div className="form-group full-width">
              <label htmlFor="event-description">Event Description *</label>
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
              <label htmlFor="event-capacity">Total Ticket Capacity *</label>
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
          >
            Cancel
          </button>

          <button type="submit" className="save-event-btn">
            <Save size={18} />
            {id ? "Update Event" : "Save Event"}
          </button>
        </div>
      </form>
    </main>
  );
}

export default AddEditEvent;
