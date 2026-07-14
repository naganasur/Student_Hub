// src/main.jsx
// -----------------------------------------------------------------------
// The very first JavaScript file that runs in the browser (linked from
// index.html). Its only job is to render our <App /> component into the
// #root div, wrapped with the tools every page needs:
//   - BrowserRouter: enables page navigation (React Router)
//   - AuthProvider: makes login state available everywhere
// -----------------------------------------------------------------------

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./styles/index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);
