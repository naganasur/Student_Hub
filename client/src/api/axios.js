// src/api/axios.js
// -----------------------------------------------------------------------
// "axios" is an external npm package used to make HTTP requests (GET,
// POST, PUT, DELETE) to our backend API, similar to the built-in
// fetch() function but with a nicer syntax.
//
// Instead of typing the full backend URL every time, we create ONE
// pre-configured axios "instance" here and reuse it everywhere.
// -----------------------------------------------------------------------

import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// An axios "interceptor" runs before EVERY request is sent.
// Here we automatically attach the logged-in user's JWT token
// (if one exists in localStorage) to the Authorization header,
// so we don't have to repeat this code in every single API call.
api.interceptors.request.use((config) => {
  const storedUser = localStorage.getItem("studentHubUser");
  if (storedUser) {
    const { token } = JSON.parse(storedUser);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
