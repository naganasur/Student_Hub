// src/pages/Register.jsx
// -----------------------------------------------------------------------
// Public registration form. Anyone who signs up here becomes a STUDENT
// (the backend forces role: "student" — see authRoutes.js). There is
// intentionally no way to register as an admin from the website.
// -----------------------------------------------------------------------

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    rollNumber: "",
    course: "",
    year: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data } = await api.post("/auth/register", formData);
      login(data); // registration also logs the student in right away
      navigate("/announcements");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page page-narrow">
      <div className="card">
        <h2>Student Registration</h2>
        {error && <p className="error-text">{error}</p>}

        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />

          <label>Email</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />

          <label>Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            minLength={6}
            required
          />

          <label>Roll Number (optional)</label>
          <input type="text" name="rollNumber" value={formData.rollNumber} onChange={handleChange} />

          <label>Course (optional)</label>
          <input type="text" name="course" value={formData.course} onChange={handleChange} />

          <label>Year (optional)</label>
          <input type="text" name="year" value={formData.year} onChange={handleChange} />

          <button type="submit" className="btn" disabled={loading}>
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
