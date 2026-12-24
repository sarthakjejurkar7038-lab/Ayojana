
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  UserRound,
  ShieldCheck,
  LogOut,
} from "lucide-react";

import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isHome = location.pathname === "/";

  // Read the current demo login session
  const adminSession = JSON.parse(
    localStorage.getItem("ayojanaAdmin") || "null"
  );

  const userSession = JSON.parse(
    localStorage.getItem("ayojanaUser") || "null"
  );

  const currentSession = adminSession || userSession;
  const isLoggedIn = Boolean(currentSession?.isLoggedIn);
  const isAdmin = currentSession?.role === "admin";

  // Temporarily generate a display name from the email
  const displayName = isLoggedIn
    ? isAdmin
      ? "Admin"
      : (currentSession.email || "User")
          .split("@")[0]
          .replace(/[._-]/g, " ")
          .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "";

  const closeMenu = () => {
    setMenuOpen(false);
    setLoginOpen(false);
    setProfileOpen(false);
  };

  const toggleLogin = () => {
    setLoginOpen((previous) => !previous);
    setProfileOpen(false);
  };

  const toggleProfile = () => {
    setProfileOpen((previous) => !previous);
    setLoginOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("ayojanaUser");
    localStorage.removeItem("ayojanaAdmin");

    closeMenu();
    navigate("/");
  };

  const logo = isHome
    ? "/images/ayojana-logo.png"
    : "/images/ayojana-logo-dark.png";

  return (
    <header
      className={`site-header ${
        isHome ? "home-header" : "inner-header"
      }`}
    >
      <nav className="navbar">

        {/* Logo */}
        <Link to="/" className="brand" onClick={closeMenu}>
          <img
            src={logo}
            alt="Ayojana - Where Experiences Find Their Moment"
          />
        </Link>

        {/* Navigation Links */}
        <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/events" onClick={closeMenu}>Explore Events</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>

          {/* Mobile Actions */}
          <div className="mobile-nav-actions">

            {!isLoggedIn ? (
              <>
                <button
                  type="button"
                  className="mobile-login-toggle"
                  onClick={toggleLogin}
                  aria-expanded={loginOpen}
                >
                  Login <ChevronDown size={16} />
                </button>

                {loginOpen && (
                  <div className="login-dropdown mobile-login-dropdown">
                    <Link to="/login" onClick={closeMenu}>
                      User Login
                    </Link>

                    <Link to="/login?role=admin" onClick={closeMenu}>
                      Admin Login
                    </Link>
                  </div>
                )}

                <Link
                  to="/register"
                  className="mobile-get-started"
                  onClick={closeMenu}
                >
                  Get Started
                </Link>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="mobile-login-toggle"
                  onClick={toggleProfile}
                  aria-expanded={profileOpen}
                >
                  {isAdmin ? (
                    <ShieldCheck size={18} />
                  ) : (
                    <UserRound size={18} />
                  )}

                  {displayName}
                  <ChevronDown size={16} />
                </button>

                {profileOpen && (
                  <div className="login-dropdown mobile-login-dropdown">

                    {isAdmin ? (
                      <>
                        <Link to="/admin/dashboard" onClick={closeMenu}>
                          Admin Dashboard
                        </Link>
                        <Link to="/admin/events" onClick={closeMenu}>
                          Event Management
                        </Link>
                        <Link to="/admin/bookings" onClick={closeMenu}>
                          Booking Management
                        </Link>
                      </>
                    ) : (
                      <>
                        <Link to="/user-dashboard" onClick={closeMenu}>
                          User Dashboard
                        </Link>
                        <Link to="/my-bookings" onClick={closeMenu}>
                          My Bookings
                        </Link>
                        <Link to="/booking-history" onClick={closeMenu}>
                          Booking History
                        </Link>
                      </>
                    )}

                    <button
                      type="button"
                      className="navbar-logout-btn"
                      onClick={handleLogout}
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </div>
                )}
              </>
            )}

          </div>
        </div>

        {/* Desktop Actions */}
        <div className="nav-actions">

          {!isLoggedIn ? (
            <>
              <div className="login-menu-wrapper">
                <button
                  type="button"
                  className="login-btn"
                  onClick={toggleLogin}
                  aria-expanded={loginOpen}
                >
                  Login <ChevronDown size={15} />
                </button>

                {loginOpen && (
                  <div className="login-dropdown desktop-login-dropdown">
                    <Link to="/login" onClick={closeMenu}>
                      User Login
                    </Link>

                    <Link to="/login?role=admin" onClick={closeMenu}>
                      Admin Login
                    </Link>
                  </div>
                )}
              </div>

              <Link to="/register" className="signup-btn">
                Get Started
              </Link>
            </>
          ) : (
            <div className="login-menu-wrapper">
              <button
                type="button"
                className="login-btn navbar-profile-btn"
                onClick={toggleProfile}
                aria-expanded={profileOpen}
              >
                {isAdmin ? (
                  <ShieldCheck size={18} />
                ) : (
                  <UserRound size={18} />
                )}

                {displayName}
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="login-dropdown desktop-login-dropdown">

                  {isAdmin ? (
                    <>
                      <Link to="/admin/dashboard" onClick={closeMenu}>
                        Admin Dashboard
                      </Link>
                      <Link to="/admin/events" onClick={closeMenu}>
                        Event Management
                      </Link>
                      <Link to="/admin/bookings" onClick={closeMenu}>
                        Booking Management
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/user-dashboard" onClick={closeMenu}>
                        User Dashboard
                      </Link>
                      <Link to="/my-bookings" onClick={closeMenu}>
                        My Bookings
                      </Link>
                      <Link to="/booking-history" onClick={closeMenu}>
                        Booking History
                      </Link>
                    </>
                  )}

                  <button
                    type="button"
                    className="navbar-logout-btn"
                    onClick={handleLogout}
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => {
            setMenuOpen((previous) => !previous);
            setLoginOpen(false);
            setProfileOpen(false);
          }}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </nav>
    </header>
  );
}

export default Navbar;
