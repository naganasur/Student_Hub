// src/components/admin/AnnouncementsAdmin.jsx
// -----------------------------------------------------------------------
// Full CRUD (Create, Read, Update-less here for simplicity, Delete) UI
// for announcements, used only inside the Admin Panel. This is a good
// file to study the full "list + add form + delete button" pattern that
// repeats across Materials/Events admin components too.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AnnouncementsAdmin() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ title: "", message: "" });
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    const { data } = await api.get("/announcements");
    setItems(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post("/announcements", form);
    setForm({ title: "", message: "" });
    fetchItems();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    await api.delete(`/announcements/${id}`);
    fetchItems();
  };

  return (
    <div>
      <form onSubmit={handleAdd} className="card">
        <h3>Post a New Announcement</h3>
        <label>Title</label>
        <input type="text" name="title" value={form.title} onChange={handleChange} required />
        <label>Message</label>
        <textarea name="message" value={form.message} onChange={handleChange} rows={3} required />
        <button type="submit" className="btn">Post Announcement</button>
      </form>

      {loading && <p>Loading...</p>}
      <div className="list">
        {items.map((item) => (
          <div className="card" key={item._id}>
            <div className="row-between">
              <h4>{item.title}</h4>
              <button className="btn btn-danger" onClick={() => handleDelete(item._id)}>Delete</button>
            </div>
            <p>{item.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
