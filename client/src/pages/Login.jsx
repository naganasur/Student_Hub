// src/pages/Login.jsx
// -----------------------------------------------------------------------
// Login form used by BOTH students and admins — the backend decides the
// role from the database, the frontend just sends email + password.
// -----------------------------------------------------------------------

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  // "formData" holds the current values typed into the form.
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Runs on every keystroke in either input field.
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the browser from doing a full page reload
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/login", formData);
      login(data); // save the logged-in user (with token) into AuthContext
      navigate(data.role === "admin" ? "/admin" : "/announcements");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-narrow">
      <div className="card">
        <h2>Login</h2>
        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p>
          New student? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
