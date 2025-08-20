import axios from "axios";

const API_URL = "http://localhost:5000/api/cards";

// CREATE new card
export const createCard = async (cardData) => {
  const response = await axios.post(API_URL, cardData);
  return response.data;
};
// UPDATE card
export const updateCard = async (cardId, updateData) => {
  try {
    const response = await axios.put(`${API_URL}/${cardId}`, updateData);
    return response.data;
  } catch (err) {
    console.error("Failed to update card:", err);
    throw err;
  }
};

// GET all cards
export const getCards = async (userId) => {
  try {
    const response = await axios.get(`${API_URL}?user=${userId}`);
    return response.data;
  } catch (err) {
    console.error("Failed to fetch cards:", err);
    throw err;
  }
};
