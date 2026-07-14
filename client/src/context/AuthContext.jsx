// src/context/AuthContext.jsx
// -----------------------------------------------------------------------
// React "Context" lets us share data (here: the logged-in user) across
// MANY components WITHOUT manually passing it down as props through
// every single component in between ("prop drilling"). Any component can
// call useAuth() to read who is logged in, or to log in/out.
//
// We keep the logged-in user in localStorage too, so refreshing the
// page (or closing/reopening the browser) doesn't log the user out.
// -----------------------------------------------------------------------

import { createContext, useContext, useState } from "react";

// 1) Create the context object itself
const AuthContext = createContext(null);

// 2) The Provider component. We wrap our whole app with this in App.jsx
//    so every page can access the auth state.
export function AuthProvider({ children }) {
  // Lazy initial state: on first render, try to read a saved user
  // from localStorage so a page refresh doesn't log you out.
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("studentHubUser");
    return saved ? JSON.parse(saved) : null;
  });

  // Called after a successful login/register API response
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("studentHubUser", JSON.stringify(userData));
  };

  // Clears the logged-in user everywhere
  const logout = () => {
    setUser(null);
    localStorage.removeItem("studentHubUser");
  };

  const value = {
    user, // null if nobody is logged in, otherwise { _id, name, email, role, token }
    isAuthenticated: !!user,
    isAdmin: user?.role === "admin",
    isStudent: user?.role === "student",
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// 3) A small custom hook so components can simply write:
//    const { user, login, logout } = useAuth();
export function useAuth() {
  return useContext(AuthContext);
}
