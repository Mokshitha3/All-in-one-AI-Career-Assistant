import api from "./api";

export const fetchJobs = async () => {
  const response = await api.get("/jobs");
  return response.data;
};

export const postJob = async (payload) => {
  const response = await api.post("/jobs/post", payload);
  return response.data;
};

export const fetchRecommendedJobs = async (userId) => {
  const response = await api.get(`/jobs/recommend/${userId}`);
  return response.data;
};

export const fetchRankedCandidates = async (jobId) => {
  const response = await api.get(`/jobs/${jobId}/rank-candidates`);
  return response.data;
};
