import api from "./api";
export { clearSession, getSession, getToken, saveSession } from "./session";
import { saveSession } from "./session";

export const registerUser = async (payload) => {
  const response = await api.post("/register", payload);
  return response.data;
};

export const loginUser = async (payload) => {
  const response = await api.post("/login", payload);
  saveSession(response.data);
  return response.data;
};

export const fetchProfile = async () => {
  const response = await api.get("/profile/me");
  return response.data;
};
