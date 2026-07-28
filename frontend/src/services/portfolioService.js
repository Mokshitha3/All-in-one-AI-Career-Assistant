import api from "./api";

export const createPortfolioEntry = async (payload) => {
  const response = await api.post("/portfolio/create", payload);
  return response.data;
};

export const fetchPortfolio = async (userId) => {
  const response = await api.get(`/portfolio/${userId}`);
  return response.data;
};
