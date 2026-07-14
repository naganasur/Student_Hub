// src/pages/Announcements.jsx
// -----------------------------------------------------------------------
// Read-only list of announcements for logged-in STUDENTS. (Admins manage
// announcements from the Admin Panel instead — see AdminPanel.jsx.)
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get("/announcements");
        setAnnouncements(data);
      } catch (error) {
        console.error("Failed to load announcements:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="page">
      <h2>Announcements</h2>

      {loading && <p>Loading...</p>}
      {!loading && announcements.length === 0 && <p>No announcements yet.</p>}

      <div className="list">
        {announcements.map((a) => (
          <div className="card" key={a._id}>
            <h3>{a.title}</h3>
            <p>{a.message}</p>
            <p className="muted">
              Posted by {a.postedBy?.name || "Admin"} on{" "}
              {new Date(a.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
