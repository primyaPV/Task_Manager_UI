import React, { useState } from "react";
import { updateCard } from "../services/api";

export default function DragDropBoard({ bars, setBars }) {
  const [draggedCard, setDraggedCard] = useState(null);

  const handleDragStart = (card, sourceBar) => {
    setDraggedCard({ card, sourceBar });
  };

const handleDrop = async (destinationBar) => {
  if (!draggedCard) return;
  const { card, sourceBar } = draggedCard;
  if (sourceBar === destinationBar) return;

  // Update local state
  const newSource = bars[sourceBar].filter((c) => c._id !== card._id);
  const newDestination = [...bars[destinationBar], card];
  setBars({ ...bars, [sourceBar]: newSource, [destinationBar]: newDestination });

  // Update backend
  try {
    await updateCard(card._id, { bar: destinationBar });
  } catch (err) {
    console.error("Failed to update card bar:", err);
  }

  setDraggedCard(null);
};


  return (
    <div style={{ display: "flex", height: "100%", gap: "10px" }}>
      {Object.keys(bars).map((barId) => (
        <div
          key={barId}
          onDragOver={(e) => e.preventDefault()}
          onDrop={() => handleDrop(barId)}
          style={{
            flex: 1,
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px",
            background: "#f9f9f9",
            minWidth: "250px",
          }}
        >
          <h3 style={{ textAlign: "center" }}>{barId.toUpperCase()}</h3>
          {bars[barId].map((card) => (
            <div
              key={card._id}
              draggable
              onDragStart={() => handleDragStart(card, barId)}
              style={{
                padding: "12px",
                margin: "10px 0",
                background: "white",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                cursor: "grab",
                minHeight: "80px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <strong>{card.title}</strong>
              {card.description && <span>{card.description}</span>}
              <small>Deadline: {new Date(card.deadline).toLocaleDateString()}</small>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
