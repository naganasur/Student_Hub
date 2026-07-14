// src/pages/Home.jsx
// -----------------------------------------------------------------------
// PUBLIC landing page. Anyone can see this without logging in — it's
// what a "public role" visitor lands on, explaining what the site does
// and inviting them to register or log in.
// -----------------------------------------------------------------------

import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Announcements from "./Announcements";

export default function Home() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="page">
      <div className="card hero">
        <h1>Welcome to Student Hub</h1>
        <p>
          A simple portal for our institution's students and admins:
          announcements, study materials, campus events and a complaint box —
          all in one place.
        </p>

        {!isAuthenticated ? (
          <div className="hero-actions">
            <Link to="/register" className="btn">
              Register as Student
            </Link>
            <Link to="/login" className="btn btn-outline">
              Login
            </Link>
          </div>
        ) : (
          <p>
            You're logged in as <strong>{user.name}</strong> ({user.role}).
            Use the navigation bar above to explore.
          </p>
        )}
      </div>

      <div className="grid">
        <div className="card">
          <h3>📢 Announcements</h3>
          <p>Stay updated with official notices posted by the admin.</p>
          <button onClick={Announcements}>click here</button>
        </div>
        <div className="card">
          <h3>📚 Study Materials</h3>
          <p>Browse subject-wise notes and resource links shared by admins.</p>
        </div>
        <div className="card">
          <h3>📅 Events</h3>
          <p>See upcoming campus events — visible to everyone, even guests.</p>
        </div>
        <div className="card">
          <h3>📝 Complaints</h3>
          <p>Raise an issue and track whether the admin has resolved it.</p>
        </div>
      </div>
    </div>
  );
}
