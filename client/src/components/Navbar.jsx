// src/components/Navbar.jsx
// -----------------------------------------------------------------------
// The top navigation bar, shown on every page. The LINKS shown change
// depending on the role from AuthContext:
//   - Not logged in (public)  -> Home, Events, Login, Register
//   - Logged in as student    -> + Announcements, Materials, Complaints, Profile
//   - Logged in as admin      -> + Admin Panel, Profile
// -----------------------------------------------------------------------

import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🎓 Student Hub
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>

        {isAuthenticated && !isAdmin && (
          <>
            <Link to="/announcements">Announcements</Link>
            <Link to="/materials">Materials</Link>
            <Link to="/complaints">Complaints</Link>
          </>
        )}

        {isAuthenticated && isAdmin && <Link to="/admin">Admin Panel</Link>}

        {isAuthenticated && <Link to="/profile">Profile</Link>}

        {!isAuthenticated && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

        {isAuthenticated && (
          <button className="btn-link-style" onClick={handleLogout}>
            Logout ({user.name})
          </button>
        )}
      </div>
    </nav>
  );
}
