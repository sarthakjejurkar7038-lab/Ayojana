
import api from "./api";

export const registerUser = async (userData) => {
  const response = await api.post("/accounts/register/", userData);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/accounts/login/", credentials);

  localStorage.setItem("accessToken", response.data.access);
  localStorage.setItem("refreshToken", response.data.refresh);

  return response.data;
};

export const getUserProfile = async () => {
  const response = await api.get("/accounts/profile/");
  return response.data;
};

export const logoutUser = async () => {
  const refresh = localStorage.getItem("refreshToken");

  try {
    if (refresh) {
      await api.post("/accounts/logout/", { refresh });
    }
  } finally {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  }
};

