import axios from "axios";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // ngrok có thể không cần credentials
});

// ✅ Add a request interceptor
axiosClient.interceptors.request.use(
  (config) => {
    // Example: attach token from localStorage
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ✅ Add a response interceptor
axiosClient.interceptors.response.use(
  (response) => response.data, // simplify response.data access
  (error) => {
    if (error.response) {
      console.error("API Error:", error.response.data);
      // Optional: handle global errors (401, 500, etc.)
      if (error.response.status === 401) {
        // e.g., redirect to login page
      }
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
