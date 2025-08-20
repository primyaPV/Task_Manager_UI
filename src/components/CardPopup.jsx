import React, { useState } from "react";

export default function CardPopup({ onClose, onAdd }) {
  const [card, setCard] = useState({ title: "", description: "", deadline: "" });

  const handleAdd = () => {
    if (!card.title || !card.deadline) {
      alert("Title & Deadline are required");
      return;
    }
    onAdd(card);
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          width: "400px",
          display: "flex",
          flexDirection: "column",
          gap: "10px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3>Add Card</h3>
        <input
          type="text"
          placeholder="Title"
          value={card.title}
          onChange={(e) => setCard({ ...card, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={card.description}
          onChange={(e) => setCard({ ...card, description: e.target.value })}
        />
        <input
          type="date"
          value={card.deadline}
          onChange={(e) => setCard({ ...card, deadline: e.target.value })}
        />
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleAdd}>Add</button>
        </div>
      </div>
    </div>
  );
}
