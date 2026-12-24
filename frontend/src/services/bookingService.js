
import api from "./api";

// Get logged-in user's bookings
export const getMyBookings = async () => {
  const response = await api.get("/bookings/");
  return response.data;
};

// Create a new booking
export const createBooking = async (bookingData) => {
  const response = await api.post("/bookings/", bookingData);
  return response.data;
};

// Get booking details
export const getBookingById = async (id) => {
  const response = await api.get(`/bookings/${id}/`);
  return response.data;
};

// Cancel a booking
export const cancelBooking = async (id) => {
  const response = await api.post(`/bookings/${id}/cancel/`);
  return response.data;
};

// Admin: Get all bookings
export const getAllBookings = async () => {
  const response = await api.get("/bookings/admin/bookings/");
  return response.data;
};

// Admin: Get dashboard statistics
export const getAdminDashboardStats = async () => {
  const response = await api.get("/bookings/admin/dashboard/");
  return response.data;
};
