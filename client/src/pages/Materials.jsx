// src/pages/Materials.jsx
// -----------------------------------------------------------------------
// Read-only list of study materials for logged-in STUDENTS. Each item
// links out to the actual resource (PDF, Google Drive folder, YouTube
// playlist, etc.) that the admin added.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Materials() {
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const { data } = await api.get("/materials");
        setMaterials(data);
      } catch (error) {
        console.error("Failed to load materials:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="page">
      <h2>Study Materials</h2>

      {loading && <p>Loading...</p>}
      {!loading && materials.length === 0 && <p>No materials uploaded yet.</p>}

      <div className="grid">
        {materials.map((m) => (
          <div className="card" key={m._id}>
            <h3>{m.title}</h3>
            <p className="muted">Subject: {m.subject}</p>
            {m.description && <p>{m.description}</p>}
            <a href={m.resourceUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
              Open Resource
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
