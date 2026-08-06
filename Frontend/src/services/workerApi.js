import axios from "axios";

const BASE_URL = "http://localhost:7000";

export const getFeaturedWorkers = async () => {
  const response = await axios.get(`${BASE_URL}/worker/featured`);
  return response.data;
};
