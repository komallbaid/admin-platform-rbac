import axios from "axios";

const axiosInstance = axios.create({ baseURL: "http://localhost:3000" });

axiosInstance.interceptors.request.use((config) => {
  // Get values from context or localStorage for demo
  const userRole = localStorage.getItem("x-user-role") || "User";
  const userId = localStorage.getItem("x-user-id") || "1";
  config.headers["x-user-role"] = userRole;
  config.headers["x-user-id"] = userId;
  return config;
});

export default axiosInstance;
