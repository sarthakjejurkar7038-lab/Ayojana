
import { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import {
  LogIn,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CalendarDays,
  ShieldCheck,
} from "lucide-react";

import {
  loginUser,
  getUserProfile,
} from "../services/authService";

function Login() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const isAdmin = searchParams.get("role") === "admin";

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await loginUser({
        username: formData.username.trim(),
        password: formData.password,
      });

      const user = await getUserProfile();

      if (isAdmin && user.role !== "admin") {
        localStorage.removeItem("accessToken");
        localStorage.removeItem("refreshToken");

        setError("You do not have administrator access.");
        return;
      }

      if (user.role === "admin") {
        localStorage.setItem(
          "ayojanaAdmin",
          JSON.stringify({
            ...user,
            isLoggedIn: true,
          })
        );

        localStorage.removeItem("ayojanaUser");
        navigate("/admin/dashboard");
      } else {
        localStorage.setItem(
          "ayojanaUser",
          JSON.stringify({
            ...user,
            isLoggedIn: true,
          })
        );

        localStorage.removeItem("ayojanaAdmin");
        navigate("/user-dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Login failed. Please check your username and password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-layout">

        {/* Left visual section */}
        <div className="auth-visual">
          <div className="auth-visual-content">
            <span className="auth-visual-label">
              <CalendarDays size={16} />
              YOUR NEXT EXPERIENCE STARTS HERE
            </span>

            <h1>
              Every great
              <br />
              experience begins
              <br />
              with a <span>moment.</span>
            </h1>

            <p>
              Discover exciting events, connect with people
              and make memories worth remembering with Ayojana.
            </p>

            <div className="auth-visual-footer">
              <ShieldCheck size={19} />
              <span>Your event journey, all in one place.</span>
            </div>
          </div>

          <div className="auth-visual-decoration"></div>
        </div>

        {/* Right login section */}
        <div className="auth-form-section">
          <div className="auth-card">

            <div className="auth-icon">
              {isAdmin ? (
                <ShieldCheck size={25} />
              ) : (
                <LogIn size={25} />
              )}
            </div>

            <span className="auth-form-label">
              {isAdmin ? "ADMIN ACCESS" : "WELCOME BACK"}
            </span>

            <h2>
              {isAdmin ? "Admin Login" : "Sign in to Ayojana"}
            </h2>

            <p className="auth-description">
              {isAdmin
                ? "Enter your administrator credentials to continue."
                : "Enter your details to access your account."}
            </p>

            <form onSubmit={handleSubmit}>

              {/* Username */}
              <div className="auth-field">
                <label htmlFor="login-username">
                  Username
                </label>

                <div className="auth-input-wrapper">
                  <Mail size={18} />

                  <input
                    id="login-username"
                    type="text"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="auth-field">
                <div className="auth-password-heading">
                  <label htmlFor="login-password">
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="forgot-password"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="auth-input-wrapper">
                  <LockKeyhole size={18} />

                  <input
                    id="login-password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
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
              </div>

              {/* Remember me */}
              <div className="auth-form-options">
                <label className="remember-option">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) =>
                      setRememberMe(e.target.checked)
                    }
                  />
                  <span>Remember me</span>
                </label>
              </div>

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
                {loading
                  ? "Signing in..."
                  : isAdmin
                    ? "Login as Admin"
                    : "Login to Account"}

                {!loading && <ArrowRight size={18} />}
              </button>

            </form>

            {!isAdmin && (
              <>
                <div className="auth-divider">
                  <span>NEW TO AYOJANA?</span>
                </div>

                <p className="auth-switch">
                  Don't have an account?
                  <Link to="/register"> Create Account</Link>
                </p>
              </>
            )}

            {isAdmin && (
              <p className="auth-switch">
                Are you a user?
                <Link to="/login"> User Login</Link>
              </p>
            )}

            <div className="auth-security-note">
              <ShieldCheck size={15} />
              <span>Welcome to a better event experience.</span>
            </div>

          </div>
        </div>

      </section>
    </main>
  );
}

export default Login;
