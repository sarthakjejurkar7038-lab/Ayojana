
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserPlus,
  User,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import { registerUser } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const fullName = formData.fullName.trim();
    const email = formData.email.trim().toLowerCase();

    if (fullName.length < 2) {
      setError("Please enter a valid full name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!agreeTerms) {
      setError("Please agree to the Terms and Conditions.");
      return;
    }

    const nameParts = fullName.split(/\s+/);
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(" ");

    // Generate username from email
    const username = email.split("@")[0]
      .replace(/[^a-zA-Z0-9_.-]/g, "");

    if (!username) {
      setError("Unable to generate a username from this email.");
      return;
    }

    const userData = {
      username,
      email,
      password: formData.password,
      first_name: firstName,
      last_name: lastName,
    };

    setLoading(true);

    try {
      await registerUser(userData);

      alert(
        `Account created successfully!\n\nYour username is: ${username}\nPlease use this username to log in.`
      );

      navigate("/login");

    } catch (err) {
      const data = err.response?.data;

      if (data) {
        const messages = Object.entries(data)
          .map(([field, value]) => {
            const message = Array.isArray(value)
              ? value.join(", ")
              : typeof value === "string"
                ? value
                : "Invalid value";

            return `${field}: ${message}`;
          });

        setError(messages.join("\n"));
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page register-page">
      <section className="auth-layout register-layout">

        {/* Left visual section */}
        <div className="auth-visual register-visual">
          <div className="auth-visual-content">
            <span className="auth-visual-label">
              <CalendarDays size={16} />
              DISCOVER · CONNECT · CELEBRATE
            </span>

            <h1>
              Your moments.
              <br />
              Your people.
              <br />
              Your <span>experiences.</span>
            </h1>

            <p>
              Create your Ayojana account and explore events
              that bring people together. Your next memorable
              experience is just a step away.
            </p>

            <div className="register-benefits">
              <div>
                <CheckCircle2 size={18} />
                <span>Discover exciting events</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Book your favourite experiences</span>
              </div>

              <div>
                <CheckCircle2 size={18} />
                <span>Manage all your bookings</span>
              </div>
            </div>

            <div className="auth-visual-footer">
              <ShieldCheck size={19} />
              <span>One account. Countless experiences.</span>
            </div>
          </div>

          <div className="auth-visual-decoration"></div>
        </div>

        {/* Right registration section */}
        <div className="auth-form-section register-form-section">
          <div className="auth-card register-card">

            <div className="auth-icon">
              <UserPlus size={25} />
            </div>

            <span className="auth-form-label">
              JOIN AYOJANA
            </span>

            <h2>Create Your Account</h2>

            <p className="auth-description">
              Fill in your details to get started.
            </p>

            <form onSubmit={handleSubmit}>

              {/* Full name */}
              <div className="auth-field">
                <label htmlFor="register-name">
                  Full Name
                </label>

                <div className="auth-input-wrapper">
                  <User size={18} />

                  <input
                    id="register-name"
                    type="text"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                    minLength={2}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="auth-field">
                <label htmlFor="register-email">
                  Email Address
                </label>

                <div className="auth-input-wrapper">
                  <Mail size={18} />

                  <input
                    id="register-email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="auth-field">
                <label htmlFor="register-password">
                  Password
                </label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={18} />

                  <input
                    id="register-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    minLength={8}
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>

                <small className="register-field-hint">
                  Use at least 8 characters.
                </small>
              </div>

              {/* Confirm password */}
              <div className="auth-field">
                <label htmlFor="register-confirm-password">
                  Confirm Password
                </label>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={18} />

                  <input
                    id="register-confirm-password"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    minLength={8}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              {/* Terms */}
              <label className="register-terms">
                <input
                  type="checkbox"
                  checked={agreeTerms}
                  onChange={(e) => setAgreeTerms(e.target.checked)}
                />

                <span>
                  I agree to the Terms and Conditions and
                  Privacy Policy.
                </span>
              </label>

              {/* Error message */}
              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                className="auth-submit-btn"
                disabled={loading}
              >
                {loading ? "Creating Account..." : "Create Account"}
                {!loading && <ArrowRight size={18} />}
              </button>

            </form>

            <div className="auth-divider">
              <span>ALREADY A MEMBER?</span>
            </div>

            <p className="auth-switch">
              Already have an account?
              <Link to="/login"> Login</Link>
            </p>

            <div className="auth-security-note">
              <ShieldCheck size={15} />
              <span>Your event journey starts here.</span>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}

export default Register;
