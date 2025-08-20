import { useState, useEffect } from "react";
import { createCard, getCards } from "../services/api";

export default function useAppLogic() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: "", password: "", phoneNumber: "" });
  const [loginError, setLoginError] = useState("");

  const [bars, setBars] = useState({ bar1: [], bar2: [], bar3: [] });
  const [showForm, setShowForm] = useState(false);
  const [cardData, setCardData] = useState({ title: "", description: "", deadline: "" });
  const [error, setError] = useState("");

  // Fetch existing cards from DB on mount
  useEffect(() => {
    const fetchCards = async () => {
      try {
        const cards = await getCards();
        const newBars = { bar1: [], bar2: [], bar3: [] };
        cards.forEach(card => {
          newBars[card.bar]?.push(card);
        });
        setBars(newBars);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCards();
  }, []);

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = () => {
    if (!loginData.username.trim() || !loginData.password.trim() || !loginData.phoneNumber.trim()) {
      setLoginError("All fields are required.");
      return;
    }
    setIsLoggedIn(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardData(prev => ({ ...prev, [name]: value }));
  };

  // Add card and save to DB
  const addCard = async () => {
    if (!cardData.title.trim() || !cardData.deadline.trim()) {
      setError("Title and Deadline are required.");
      return;
    }

    try {
      const newCard = await createCard({ ...cardData, bar: "bar1" }); // default bar
      setBars(prev => ({ ...prev, bar1: [...prev.bar1, newCard] }));
      setCardData({ title: "", description: "", deadline: "" });
      setError("");
      setShowForm(false);
    } catch (err) {
      setError("Failed to add card. Try again.");
    }
  };

  return {
    isLoggedIn, loginData, loginError, handleLoginChange, handleLogin,
    bars, setBars,
    showForm, setShowForm, cardData, error, handleChange, addCard
  };
}
