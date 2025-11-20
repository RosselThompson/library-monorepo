import axios from "axios";

export const axiosHttp = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "/library-api",
  timeout: 8000,
});

axiosHttp.interceptors.response.use(
  (res) => res,
  (error) => {
    const res = error.response;
    if (res) {
      const msg = res.data?.detail || res.data?.message || `HTTP ${res.status}`;
      const err = new Error(msg) as Error & { status?: number };
      err.status = res.status;
      throw err;
    }
    throw new Error("Network error");
  }
);
