
import api from "./api";

// Get all active events (public API)
export const getEvents = async () => {
  const response = await api.get("/events/", {
    skipAuth: true,
  });

  return response.data;
};

// Get event details by ID (public API)
export const getEventById = async (id) => {
  const response = await api.get(`/events/${id}/`, {
    skipAuth: true,
  });

  return response.data;
};

// Get event categories (public API)
export const getEventCategories = async () => {
  const response = await api.get("/events/categories/", {
    skipAuth: true,
  });

  return response.data;
};

// Create event (Admin only)
export const createEvent = async (eventData) => {
  const response = await api.post("/events/", eventData);
  return response.data;
};

// Update event (Admin only)
export const updateEvent = async (id, eventData) => {
  const response = await api.put(`/events/${id}/`, eventData);
  return response.data;
};

// Deactivate event (Admin only)
export const deactivateEvent = async (id) => {
  const response = await api.delete(`/events/${id}/`);
  return response.data;
};



// Fetch all events for admin, including inactive events
export const getAdminEvents = async () => {
  const response = await api.get("/events/");
  return response.data;
};

// Activate an inactive event
export const updateEventStatus = async (id, isActive) => {
  const response = await api.patch(`/events/${id}/`, {
    is_active: isActive,
  });
  return response.data;
};
