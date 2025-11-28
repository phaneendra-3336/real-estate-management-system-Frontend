// src/pages/ViewProperties.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaHeart } from "react-icons/fa";
import { useOutletContext } from "react-router-dom";
import "./BuyerDashboard.css";

// 🔔 Toastify imports
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BASE_URL = "http://127.0.0.1:8000";
const API_URL = `${BASE_URL}/api`;

const ViewProperties = () => {
  const [properties, setProperties] = useState([]);

  // from BuyerDashboard
  const { saved, setSaved, purchased, setPurchased } = useOutletContext();

  const authHeaders = () => {
    const token = localStorage.getItem("access");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  useEffect(() => {
    axios
      .get(`${API_URL}/properties/all/`)
      .then((res) => setProperties(res.data))
      .catch((err) => {
        console.error("Error fetching properties:", err);
        toast.error("Failed to load properties.", {
          position: "top-right",
          autoClose: 3000,
        });
      });
  }, []);

  // ------------------ SAVE / UNSAVE (HEART) ------------------
  const isSaved = (id) => saved.some((p) => String(p.id) === String(id));

  const handleSave = async (property) => {
    if (!localStorage.getItem("access")) {
      toast.info("Please login as buyer to save properties.", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    try {
      let updated;

      if (isSaved(property.id)) {
        // UNLIKE → delete row from SavedProperty
        await axios.delete(`${API_URL}/saved/${property.id}/`, {
          headers: authHeaders(),
        });
        updated = saved.filter((p) => p.id !== property.id);

        toast.info("Property removed from saved list.", {
          position: "top-right",
          autoClose: 2000,
        });
      } else {
        // LIKE → create row in SavedProperty
        const res = await axios.post(
          `${API_URL}/saved/`,
          { property_id: property.id },
          { headers: authHeaders() }
        );
        const newProp = res.data.property || property;
        updated = [...saved, newProp];

        toast.success("Property saved!", {
          position: "top-right",
          autoClose: 2000,
        });
      }

      setSaved(updated);
      localStorage.setItem("savedListings", JSON.stringify(updated));
    } catch (err) {
      console.error("Error saving/unsaving property:", err);
      toast.error("Something went wrong. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  // ------------------ BUY (CREATE PURCHASE) ------------------
  const handlePurchase = async (property) => {
    if (!localStorage.getItem("access")) {
      toast.info("Please login as buyer to purchase.", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const alreadyPurchased = purchased.some(
      (item) =>
        item?.property?.id === property.id || item.id === property.id
    );
    if (alreadyPurchased) {
      toast.warn("You already purchased this property.", {
        position: "top-right",
        autoClose: 3000,
      });
      return;
    }

    const transactionId = `TXN-${Date.now()}`;

    try {
      const res = await axios.post(
        `${API_URL}/purchases/`,
        {
          property_id: property.id,
          transaction_id: transactionId,
        },
        { headers: authHeaders() }
      );

      const newPurchase = res.data;
      const updated = [...purchased, newPurchase];

      setPurchased(updated);
      localStorage.setItem("purchaseHistory", JSON.stringify(updated));

      toast.success(`You purchased: ${property.name}`, {
        position: "top-right",
        autoClose: 2500,
      });
    } catch (err) {
      console.error("Error creating purchase:", err.response || err);
      toast.error("Failed to complete purchase.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  // ------------------ IMAGE URL ------------------
  const getImageUrl = (property) => {
    if (property.image_url) return property.image_url;
    if (property.image && property.image.startsWith("http")) return property.image;
    if (property.image) return `${BASE_URL}${property.image}`;
    return "/no-image.jpg";
  };

  return (
    <>
      {/* Toast container for this page */}
      <ToastContainer closeButton={false} />

      <h2>Available Properties</h2>

      <div className="property-grid">
        {properties.map((p) => (
          <div key={p.id} className="property-card">
            <div
              className={`card-heart ${isSaved(p.id) ? "saved" : ""}`}
              onClick={() => handleSave(p)}
            >
              <FaHeart />
            </div>

            <img
              src={getImageUrl(p)}
              alt={p.name}
              className="property-image"
            />
            <h3>{p.name}</h3>
            <p>💰 ₹{p.price}</p>
            <p>📍 {p.location}</p>
            <p>🏷 Type: {p.type}</p>

            <button className="buy-btn" onClick={() => handlePurchase(p)}>
              🛒 Buy
            </button>
          </div>
        ))}
      </div>
    </>
  );
};

export default ViewProperties;
