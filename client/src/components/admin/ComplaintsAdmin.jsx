// src/components/admin/ComplaintsAdmin.jsx
// -----------------------------------------------------------------------
// Admins view EVERY student's complaints here (not just their own,
// unlike the student-facing Complaints.jsx page) and can mark each one
// resolved with a single button click.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function ComplaintsAdmin() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    const { data } = await api.get("/complaints");
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleResolve = async (id) => {
    await api.put(`/complaints/${id}`);
    fetchItems();
  };

  return (
    <div>
      <h3>All Student Complaints</h3>
      {loading && <p>Loading...</p>}
      {!loading && items.length === 0 && <p>No complaints have been raised.</p>}

      <div className="list">
        {items.map((item) => (
          <div className="card" key={item._id}>
            <div className="row-between">
              <h4>{item.subject}</h4>
              <span className={`badge ${item.status === "resolved" ? "badge-green" : "badge-yellow"}`}>
                {item.status}
              </span>
            </div>
            <p>{item.description}</p>
            <p className="muted">
              Raised by {item.raisedBy?.name} ({item.raisedBy?.email})
              {item.raisedBy?.rollNumber ? ` • Roll No: ${item.raisedBy.rollNumber}` : ""}
            </p>
            {item.status !== "resolved" && (
              <button className="btn" onClick={() => handleResolve(item._id)}>
                Mark as Resolved
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
