
import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/forgotpassword.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/accounts/forgot-password/", {
        email: email.trim(),
      });

      setMessage(
        response.data.message ||
          "If this email is registered, a password reset link will be sent."
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to process your request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">
        <h2>Forgot Password?</h2>
        <p>
          Enter your registered email address. We'll send you a
          password reset link.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="reset-email">Email Address</label>
          <input
            id="reset-email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {message && <p className="forgot-success">{message}</p>}
          {error && <p className="forgot-error">{error}</p>}

          <button type="submit" disabled={loading}>
            {loading ? "Sending..." : "Send Reset Link"}
          </button>
        </form>

        <Link to="/login">Back to Login</Link>
      </div>
    </div>
  );
}

export default ForgotPassword;
