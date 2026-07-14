// src/pages/AdminPanel.jsx
// -----------------------------------------------------------------------
// One single page for admins to manage everything: announcements,
// materials, events, and complaints. We use a "tabs" pattern (a piece
// of state called `activeTab`) so the admin can switch sections without
// navigating to a different URL. Each section is its own small
// component defined further down in this same file, to keep related
// admin logic together and easy to study.
// -----------------------------------------------------------------------

import { useState } from "react";
import AnnouncementsAdmin from "../components/admin/AnnouncementsAdmin";
import MaterialsAdmin from "../components/admin/MaterialsAdmin";
import EventsAdmin from "../components/admin/EventsAdmin";
import ComplaintsAdmin from "../components/admin/ComplaintsAdmin";

const TABS = ["Announcements", "Materials", "Events", "Complaints"];

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("Announcements");

  return (
    <div className="page">
      <h2>Admin Panel</h2>

      <div className="tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={`tab-btn ${activeTab === tab ? "tab-btn-active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tab-content">
        {activeTab === "Announcements" && <AnnouncementsAdmin />}
        {activeTab === "Materials" && <MaterialsAdmin />}
        {activeTab === "Events" && <EventsAdmin />}
        {activeTab === "Complaints" && <ComplaintsAdmin />}
      </div>
    </div>
  );
}
