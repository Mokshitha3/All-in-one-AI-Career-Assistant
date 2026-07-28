import api from "./api";

export const applyToJob = async (payload) => {
  const response = await api.post("/applications/apply", payload);
  return response.data;
};

export const fetchApplications = async (userId) => {
  const response = await api.get(`/applications/${userId}`);
  return response.data;
};
