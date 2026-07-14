// src/pages/Complaints.jsx
// -----------------------------------------------------------------------
// STUDENT page: raise a new complaint via a form, and see a list of only
// the complaints THEY raised, along with each one's status (pending /
// resolved). Demonstrates a form that POSTs data, then refreshes a list.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({ subject: "", description: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Reusable function so we can call it both on page load AND after
  // submitting a new complaint (to refresh the list).
  const fetchMyComplaints = async () => {
    try {
      const { data } = await api.get("/complaints/mine");
      setComplaints(data);
    } catch (err) {
      console.error("Failed to load complaints:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyComplaints();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await api.post("/complaints", form);
      setForm({ subject: "", description: "" }); // clear the form
      fetchMyComplaints(); // refresh the list to show the new complaint
    } catch (err) {
      setError(err.response?.data?.message || "Could not submit complaint.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page">
      <h2>Complaints / Queries</h2>

      <div className="card">
        <h3>Raise a New Complaint</h3>
        {error && <p className="error-text">{error}</p>}
        <form onSubmit={handleSubmit}>
          <label>Subject</label>
          <input type="text" name="subject" value={form.subject} onChange={handleChange} required />

          <label>Description</label>
          <textarea name="description" value={form.description} onChange={handleChange} rows={4} required />

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Complaint"}
          </button>
        </form>
      </div>

      <h3>My Complaints</h3>
      {loading && <p>Loading...</p>}
      {!loading && complaints.length === 0 && <p>You haven't raised any complaints yet.</p>}

      <div className="list">
        {complaints.map((c) => (
          <div className="card" key={c._id}>
            <div className="row-between">
              <h4>{c.subject}</h4>
              <span className={`badge ${c.status === "resolved" ? "badge-green" : "badge-yellow"}`}>
                {c.status}
              </span>
            </div>
            <p>{c.description}</p>
            <p className="muted">Raised on {new Date(c.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
