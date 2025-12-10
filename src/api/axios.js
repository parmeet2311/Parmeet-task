import axios from "axios";

const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (res) => res,
  (err) => {
    console.error("Api Error", err);
    return Promise.reject(err);
  }
);

export default api;
