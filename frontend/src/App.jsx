
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Routes, Route } from "react-router-dom";

import WelcomeIntro from "./components/WelcomeIntro";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

import Categories from "./components/Categories";
import FeaturedEvents from "./components/FeaturedEvents";
import WhyChooseUs from "./components/WhyChooseUs";
import HomeCTA from "./components/HomeCTA";

import Home from "./pages/Home";
import Events from "./pages/Events";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import EventDetails from "./pages/EventDetails";
import Booking from "./pages/Booking";
import MyBookings from "./pages/MyBookings";
import BookingHistory from "./pages/BookingHistory";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import BookingManagement from "./pages/BookingManagement";
import EventManagement from "./pages/EventManagement";
import AddEditEvent from "./pages/AddEditEvent";
import BookingConfirmation from "./pages/BookingConfirmation";

import "./styles/global.css";
import "./styles/layout.css";
import "./styles/home.css";
import "./styles/categories.css";
import "./styles/featured.css";
import "./styles/why.css";
import "./styles/cta.css";
import "./styles/events.css";
import "./styles/eventlist.css";
import "./styles/ayojana-home.css";

import "./styles/bookingmanagement.css";
import "./styles/addeditevent.css";
import "./styles/eventmanagement.css";
import "./styles/admindashboard.css";
import "./styles/userdashboard.css";
import "./styles/bookinghistory.css";
import "./styles/mybookings.css";
import "./styles/confirmation.css";
import "./styles/booking.css";
import "./styles/eventdetails.css";
import "./styles/auth.css";
import "./styles/contact.css";
import "./styles/about.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <WelcomeIntro
            key="welcome-intro"
            onComplete={() => setShowIntro(false)}
          />
        )}
      </AnimatePresence>

      <div className="app-content">
        <Navbar />

        <Routes>
          {/* Home Page */}
          <Route
            path="/"
            element={
              <>
                <Home />
                <Categories />
                <FeaturedEvents />
                <WhyChooseUs />
                <HomeCTA />
              </>
            }
          />

          {/* General Pages */}
          <Route path="/events" element={<Events />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Authentication */}
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
          <Route
            path="/reset-password/:uid/:token"
            element={<ResetPassword />}
          />

          {/* Event Pages */}
          <Route path="/events/:id" element={<EventDetails />} />

          {/* Booking Pages */}
          <Route path="/booking/:id" element={<Booking />} />
          <Route
            path="/booking-confirmation/:id"
            element={<BookingConfirmation />}
          />

          {/* User Protected Pages */}
          <Route
            path="/user-dashboard"
            element={
              <ProtectedRoute role="user">
                <UserDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-bookings"
            element={
              <ProtectedRoute role="user">
                <MyBookings />
              </ProtectedRoute>
            }
          />

          <Route
            path="/booking-history"
            element={
              <ProtectedRoute role="user">
                <BookingHistory />
              </ProtectedRoute>
            }
          />

          {/* Admin Protected Pages */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/bookings"
            element={
              <ProtectedRoute role="admin">
                <BookingManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events"
            element={
              <ProtectedRoute role="admin">
                <EventManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events/add"
            element={
              <ProtectedRoute role="admin">
                <AddEditEvent />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/events/edit/:id"
            element={
              <ProtectedRoute role="admin">
                <AddEditEvent />
              </ProtectedRoute>
            }
          />
        </Routes>

        <Footer />
      </div>
    </>
  );
}

export default App;
