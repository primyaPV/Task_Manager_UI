import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { login, logout } from "./redux/authSlice";
import DragDropBoard from "./components/DragDropBoard";
import Header from "./components/Header";
import { getCards, createCard } from "./services/api";
import Login from "./screens/Login";
import Register from "./screens/Register";
export default function App() {
  const { isLoggedIn, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [bars, setBars] = useState({ todo: [], inProgress: [], done: [] });
  const [showForm, setShowForm] = useState(false);
  const [cardData, setCardData] = useState({ title: "", description: "", deadline: "" });
  const [error, setError] = useState("");
    const [authPage, setAuthPage] = useState("login"); 
  // Fetch cards for logged-
useEffect(() => {
  if (!user) return;
  getCards(user._id).then((cards) => {
    const newBars = { todo: [], inProgress: [], done: [] };
    cards.forEach((card) => {
      const barKey = card.bar; // bar is stored in DB
      if (newBars[barKey]) newBars[barKey].push(card);
    });
    setBars(newBars);
  });
}, [user]);
useEffect(() => {
  const savedUser = JSON.parse(localStorage.getItem("user"));
  if (savedUser) dispatch(login(savedUser));
}, [dispatch]);
const handleLoginSuccess = (userData) => {
  dispatch(login(userData)); // will store in Redux AND localStorage
};


  const handleLogout = () => {
    dispatch(logout());
    setBars({ todo: [], inProgress: [], done: [] });
  };

  const handleAddClick = () => setShowForm(true);

  const addCard = async () => {
    if (!cardData.title.trim() || !cardData.deadline.trim()) {
      setError("Title and Deadline are required.");
      return;
    }
    try {
     const newCard = await createCard({
  ...cardData,
  bar: "todo",
  user: user._id, // link card to logged-in user
});

      setBars((prev) => ({ ...prev, todo: [...prev.todo, newCard] }));
      setCardData({ title: "", description: "", deadline: "" });
      setShowForm(false);
      setError("");
    } catch (err) {
      console.error("Failed to create card:", err);
      setError("Failed to add card.");
    }
  };

 if (!isLoggedIn) {
  return authPage === "login" ? (
    <Login
      onLoginSuccess={handleLoginSuccess}
      goToRegister={() => setAuthPage("register")}
    />
  ) : (
    <Register
      onRegisterSuccess={handleLoginSuccess}
      goToLogin={() => setAuthPage("login")}
    />
  );
}

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar onLogout={handleLogout} />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Header onAdd={handleAddClick} user={user} />

        {showForm && (
  <div style={styles.modalOverlay}>
    <div style={styles.modalContent}>
      <h3>Add New Card</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}

      <input
        placeholder="Title"
        value={cardData.title}
        onChange={(e) => setCardData({ ...cardData, title: e.target.value })}
        style={styles.input}
      />
      <input
        type="date"
        value={cardData.deadline}
        onChange={(e) => setCardData({ ...cardData, deadline: e.target.value })}
        style={styles.input}
      />
      <textarea
        placeholder="Description"
        value={cardData.description}
        onChange={(e) => setCardData({ ...cardData, description: e.target.value })}
        style={{ ...styles.input, height: "80px" }}
      />

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
        <button onClick={() => setShowForm(false)} style={styles.cancelButton}>
          Cancel
        </button>
        <button onClick={addCard} style={styles.addButton}>
          Add
        </button>
      </div>
    </div>
  </div>
)}

        <div style={{ flex: 1, padding: "20px" }}>
          <DragDropBoard bars={bars} setBars={setBars} />
        </div>
      </div>
      
    </div>
  );
 
}

// Sidebar component
function Sidebar({ onLogout }) {
  return (
    <div
      style={{
        width: "200px",
        background: "#222",
        color: "white",
        padding: "20px",
        height: "100vh",
      }}
    >
      <h2>Sidebar</h2>
      <button onClick={onLogout} style={{ marginTop: "20px" }}>
        Logout
      </button>
    </div>
  );
}
const styles = {
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  modalContent: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    minWidth: "300px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "100%",
    boxSizing: "border-box",
  },
  cancelButton: {
    background: "#ccc",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  addButton: {
    background: "#27ae60",
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};