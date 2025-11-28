// src/pages/SavedListings.jsx
import React from "react";
import { useOutletContext } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import axios from "axios";
import "./BuyerDashboard.css";

const BASE_URL = "http://127.0.0.1:8000";
const API_URL = `${BASE_URL}/api`;

const SavedListings = () => {
  const { saved, setSaved } = useOutletContext();

  const authHeaders = () => {
    const token = localStorage.getItem("access");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const getImageUrl = (img) =>
    img?.startsWith("http") ? img : `${BASE_URL}${img}`;

  const handleUnsave = async (id) => {
    try {
      // delete from DB
      await axios.delete(`${API_URL}/saved/${id}/`, {
        headers: authHeaders(),
      });

      // update state
      const updated = saved.filter((p) => p.id !== id);
      setSaved(updated);
      localStorage.setItem("savedListings", JSON.stringify(updated));
    } catch (err) {
      console.error("Error removing from saved:", err);
    }
  };

  return (
    <>
      <h2>Saved Listings</h2>
      <div className="property-grid">
        {saved.length === 0 && <p>No saved listings yet.</p>}

        {saved.map((p) => (
          <div key={p.id} className="property-card">
            <div
              className="card-heart saved"
              onClick={() => handleUnsave(p.id)}
            >
              <FaHeart />
            </div>

            <img
              src={getImageUrl(p.image)}
              alt={p.name}
              className="property-image"
            />
            <h3>{p.name}</h3>
            <p>₹{p.price}</p>
            <p>📍 {p.location}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default SavedListings;
