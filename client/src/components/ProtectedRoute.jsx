// src/components/ProtectedRoute.jsx
// -----------------------------------------------------------------------
// A "wrapper" component used inside our routes (see App.jsx) to guard
// pages that should NOT be visible to everyone.
//
// Usage:
//   <ProtectedRoute><Profile /></ProtectedRoute>                -> any logged-in user
//   <ProtectedRoute adminOnly><AdminPanel /></ProtectedRoute>   -> admins only
//
// If the check fails, we redirect the visitor to the login page instead
// of showing the protected content.
// -----------------------------------------------------------------------

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (adminOnly && !isAdmin) {
    // A logged-in student trying to access an admin-only page
    return <Navigate to="/" replace />;
  }

  return children;
}
