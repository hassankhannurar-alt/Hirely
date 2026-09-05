import axios from "axios";

const BASE_URL = "http://localhost:7000";

export const getFeaturedWorkers = async () => {
  const response = await axios.get(`${BASE_URL}/worker/featured`);
  return response.data;
};

export const getAllWorkers = async (page = 1) => {
  const response = await axios.get(`${BASE_URL}/worker/all?page=${page}`);
  return response.data;
};

export const searchWorkers = async ({ skills, location }) => {
  const params = new URLSearchParams();
  if (skills)   params.append("skills",   skills);
  if (location) params.append("location", location);
  const response = await axios.get(`${BASE_URL}/worker/search?${params.toString()}`);
  return response.data;
};

export const getWorkerById = async (id) => {
  const response = await axios.get(`${BASE_URL}/worker/${id}`);
  return response.data;
};

export const getWorkerReviews = async (workerId) => {
  const response = await axios.get(`${BASE_URL}/review/worker/${workerId}`);
  return response.data;
};
