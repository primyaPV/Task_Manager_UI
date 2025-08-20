import React from "react";

export default function Sidebar() {
  return (
    <aside
      style={{
        width: "200px",
        background: "#2c3e50",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>My App</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ marginBottom: "15px", cursor: "pointer" }}>🏠 Dashboard</li>
        <li style={{ marginBottom: "15px", cursor: "pointer" }}>📂 Projects</li>
        <li style={{ marginBottom: "15px", cursor: "pointer" }}>⚙️ Settings</li>
      </ul>
    </aside>
  );
}
