export default function Header({ onAdd, user }) {
  return (
    <header
      style={{
        height: "60px",
        background: "#34495e",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      <h2>Kanban Board</h2>
      {user && <span>Welcome, {user.username}</span>}
      <button
        onClick={onAdd}
        style={{
          background: "#27ae60",
          color: "white",
          border: "none",
          borderRadius: "6px",
          padding: "8px 12px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        + Add Card
      </button>
    </header>
  );
}
