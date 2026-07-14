// src/components/admin/EventsAdmin.jsx
// -----------------------------------------------------------------------
// Same list + add-form + delete pattern, applied to campus events.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../../api/axios";

const emptyForm = { title: "", description: "", date: "", venue: "" };

export default function EventsAdmin() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    const { data } = await api.get("/events");
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post("/events", form);
    setForm(emptyForm);
    fetchItems();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    await api.delete(`/events/${id}`);
    fetchItems();
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="card">
        <h3>Create an Event</h3>
        <label>Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required />
        <label>Description</label>
        <textarea name="description" value={form.description} onChange={handleChange} rows={3} required />
        <label>Date</label>
        <input type="date" name="date" value={form.date} onChange={handleChange} required />
        <label>Venue (optional)</label>
        <input type="text" name="venue" value={form.venue} onChange={handleChange} />
        <button type="submit" className="btn">Create Event</button>
      </form>

      {loading && <p>Loading...</p>}
      <div className="list">
        {items.map((item) => (
          <div className="card" key={item._id}>
            <div className="row-between">
              <h4>{item.title}</h4>
              <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
            <p>{item.description}</p>
            <p className="muted">
              📅 {new Date(item.date).toLocaleDateString()} | 📍 {item.venue}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
