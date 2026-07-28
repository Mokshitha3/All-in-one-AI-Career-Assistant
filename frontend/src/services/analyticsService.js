import api from "./api";

export const fetchAnalyticsDashboard = async (userId) => {
  const response = await api.get(`/analytics/dashboard/${userId}`);
  return response.data;
};
