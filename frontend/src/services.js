import axios from "axios";

// Baseline URL-ka Django API-kaaga
const API_BASE_URL = "http://127.0.0.1:8000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor: U dir Token-ka request kasta oo u baahan authentication
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// --- AUTHENTICATION SERVICES ---
export const loginUser = async (credentials) => {
  // credentials: { username, password }
  const response = await api.post("/auth/login/", credentials);
  if (response.data.access) {
    localStorage.setItem("access_token", response.data.access);
    localStorage.setItem("refresh_token", response.data.refresh);
    window.dispatchEvent(new Event("authChanged"));
  }
  return response.data;
};

export const registerUser = async (userData) => {
  // userData: { username, email, password, first_name, last_name }
  const response = await api.post("/auth/register/", userData);
  return response.data;
};

export const logoutUser = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("current_user");
  window.dispatchEvent(new Event("authChanged"));
};

// --- ROOM SERVICES ---
export const getRooms = async () => {
  const response = await api.get("/rooms/");
  return response.data;
};

export const getRoomById = async (id) => {
  const response = await api.get(`/rooms/${id}/`);
  return response.data;
};

export const createRoom = async (roomData) => {
  const response = await api.post("/rooms/", roomData);
  return response.data;
};

export const deleteRoom = async (id) => {
  const response = await api.delete(`/rooms/${id}/`);
  return response.data;
};

// --- BOOKING SERVICES ---
export const getBookings = async () => {
  const response = await api.get("/bookings/");
  return response.data;
};

export const createBooking = async (bookingData) => {
  // bookingData: { room, check_in, check_out, total_price }
  const response = await api.post("/bookings/", bookingData);
  return response.data;
};
// Ku dar AUTHENTICATION SERVICES qaybtaada

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me/");
  return response.data;
};

export default api;