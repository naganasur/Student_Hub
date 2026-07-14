// src/components/admin/MaterialsAdmin.jsx
// -----------------------------------------------------------------------
// Same list + add-form + delete pattern as AnnouncementsAdmin, applied
// to study materials.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyForm = { title: "", subject: "", description: "", resourceUrl: "" };

export default function MaterialsAdmin() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    const { data } = await api.get("/materials");
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post("/materials", form);
    setForm(emptyForm);
    fetchItems();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this material?")) return;
    await api.delete(`/materials/${id}`);
    fetchItems();
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="card">
        <h3>Add Study Material</h3>
        <label>Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required />
        <label>Subject</label>
        <input type="text" name="subject" value={form.subject} onChange={handleChange} required />
        <label>Description (optional)</label>
        <input type="text" name="description" value={form.description} onChange={handleChange} />
        <label>Resource Link (URL)</label>
        <input type="url" name="resourceUrl" value={form.resourceUrl} onChange={handleChange} required placeholder="https://..." />
        <button type="submit" className="btn">Add Material</button>
      </form>

      {loading && <p>Loading...</p>}
      <div className="list">
        {items.map((item) => (
          <div className="card" key={item._id}>
            <div className="row-between">
              <h4>{item.title} <span className="muted">({item.subject})</span></h4>
              <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
            {item.description && <p>{item.description}</p>}
            <a href={item.resourceUrl} target="_blank" rel="noreferrer">{item.resourceUrl}</a>
          </div>
        ))}
      </div>
    </div>
  );
}
