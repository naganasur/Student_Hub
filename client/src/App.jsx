// src/App.jsx
// -----------------------------------------------------------------------
// The root component. Defines every PAGE ROUTE in the app using React
// Router, and decides which ones are public vs protected.
//
// ROUTE OVERVIEW
//   /                -> Home            (public)
//   /events          -> Events          (public)
//   /login           -> Login           (public)
//   /register        -> Register        (public)
//   /announcements   -> Announcements   (any logged-in user)
//   /materials       -> Materials       (any logged-in user)
//   /complaints      -> Complaints      (any logged-in user, student-owned data)
//   /profile         -> Profile         (any logged-in user)
//   /admin           -> AdminPanel      (admin only)
// -----------------------------------------------------------------------

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Events from "./pages/Events";
import Announcements from "./pages/Announcements";
import Materials from "./pages/Materials";
import Complaints from "./pages/Complaints";
import Profile from "./pages/Profile";
import AdminPanel from "./pages/AdminPanel";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          {/* Public routes — anyone can visit these, logged in or not */}
          <Route path="/" element={<Home />} />
          <Route path="/events" element={<Events />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes — must be logged in (student or admin) */}
          <Route
            path="/announcements"
            element={
              <ProtectedRoute>
                <Announcements />
              </ProtectedRoute>
            }
          />
          <Route
            path="/materials"
            element={
              <ProtectedRoute>
                <Materials />
              </ProtectedRoute>
            }
          />
          <Route
            path="/complaints"
            element={
              <ProtectedRoute>
                <Complaints />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          {/* Admin-only route */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute adminOnly>
                <AdminPanel />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </>
  );
}

export default App;
