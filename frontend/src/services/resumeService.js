import api from "./api";

export const uploadResume = async (payload) => {
  const response = await api.post("/resume/upload", payload);
  return response.data;
};

export const analyzeResume = async () => {
  const response = await api.get("/resume/analyze");
  return response.data;
};
