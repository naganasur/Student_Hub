// src/pages/Events.jsx
// -----------------------------------------------------------------------
// PUBLIC page — no login required. Demonstrates fetching data on page
// load using React's useEffect + useState, a very common beginner
// pattern you'll use constantly in React apps.
// -----------------------------------------------------------------------

import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Events() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // useEffect with an empty dependency array [] runs ONCE, right after
  // the component first renders — perfect for "load data on page load".
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const { data } = await api.get("/events");
        setEvents(data);
      } catch (error) {
        console.error("Failed to load events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return (
    <div className="page">
      <h2>Upcoming Events</h2>
      <p className="muted">Open to everyone — no login required.</p>

      {loading && <p>Loading events...</p>}
      {!loading && events.length === 0 && <p>No events posted yet.</p>}

      <div className="grid">
        {events.map((event) => (
          <div className="card" key={event._id}>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <p className="muted">
              📅 {new Date(event.date).toLocaleDateString()} &nbsp;|&nbsp; 📍{" "}
              {event.venue}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
