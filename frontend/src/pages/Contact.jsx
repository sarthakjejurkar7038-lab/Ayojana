
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import api from "../services/api";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: "", message: "" });

    try {
      await api.post("/contact/", formData, {
  skipAuth: true,
});

      setFeedback({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact form error:", error);

      setFeedback({
        type: "error",
        message:
          error.response?.data?.detail ||
          "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="contact-page">
      <section className="contact-header">
        <span>GET IN TOUCH</span>
        <h1>We'd Love to Hear From You</h1>
        <p>
          Have a question or need assistance? Send us a message.
          We're here to help.
        </p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <h2>Contact Information</h2>
          <p>Reach out to us using the details below.</p>

          <div>
            <Mail />
            <span>
              <strong>Email</strong>
              support@ayojana.com
            </span>
          </div>

          <div>
            <Phone />
            <span>
              <strong>Phone</strong>
              +91 00000 00000
            </span>
          </div>

          <div>
            <MapPin />
            <span>
              <strong>Location</strong>
              India
            </span>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <h2>Send Us a Message</h2>

          <label>Your Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label>Email Address</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Subject</label>
          <input
            type="text"
            name="subject"
            placeholder="Enter subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <label>Message</label>
          <textarea
            name="message"
            placeholder="Write your message..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          />

          {feedback.message && (
            <p
              role="status"
              style={{
                color: feedback.type === "success" ? "green" : "red",
              }}
            >
              {feedback.message}
            </p>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Message"}
            {!loading && <Send size={17} />}
          </button>
        </form>
      </section>
    </main>
  );
}

export default Contact;
