// src/pages/Profile.jsx
// -----------------------------------------------------------------------
// Shown to BOTH students and admins after login. Lets them view and
// update their own profile fields. Demonstrates a "pre-filled" form —
// we load existing data first, then let the user edit and save it.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, login } = useAuth();
  const [form, setForm] = useState({ name: "", rollNumber: "", course: "", year: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // Load the freshest profile data from the server when the page opens.
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/auth/profile");
        setForm({
          name: data.name || "",
          rollNumber: data.rollNumber || "",
          course: data.course || "",
          year: data.year || "",
        });
      } catch (error) {
        console.error("Failed to load profile:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const { data } = await api.put("/auth/profile", form);
      // Update the AuthContext + localStorage so the navbar/name stays in sync,
      // while keeping the existing token (the profile update response has no token).
      login({ ...user, name: data.name });
      setMessage("Profile updated successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Update failed.");
    }
  };

  if (loading) return <div className="page">Loading profile...</div>;

  return (
    <div className="page page-narrow">
      <div className="card">
        <h2>My Profile</h2>
        <p className="muted">
          Email: {user.email} &nbsp;|&nbsp; Role: {user.role}
        </p>
        {message && <p className="success-text">{message}</p>}

        <form onSubmit={handleSubmit}>
          <label>Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />

          {user.role === "student" && (
            <>
              <label>Roll Number</label>
              <input type="text" name="rollNumber" value={form.rollNumber} onChange={handleChange} />

              <label>Course</label>
              <input type="text" name="course" value={form.course} onChange={handleChange} />

              <label>Year</label>
              <input type="text" name="year" value={form.year} onChange={handleChange} />
            </>
          )}

          <button type="submit" className="btn">Save Changes</button>
        </form>
      </div>
    </div>
  );
}
