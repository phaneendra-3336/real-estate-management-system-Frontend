// src/pages/PurchaseHistory.jsx
import React, { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import "./BuyerDashboard.css";

const BASE_URL = "http://127.0.0.1:8000";
const API_URL = `${BASE_URL}/api`;

const PurchaseHistory = () => {
  // Context from BuyerDashboard (optional, but we keep in sync)
  const outletContext = useOutletContext() || {};
  const { purchased: purchasedFromCtx = [], setPurchased: setPurchasedCtx } =
    outletContext;

  const [purchased, setPurchased] = useState(purchasedFromCtx);
  const [loading, setLoading] = useState(true);

  const authHeaders = () => {
    const token = localStorage.getItem("access");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  const getImageUrl = (order) => {
    const prop = order.property;
    if (!prop) return "";

    if (prop.image_url) return prop.image_url; // full URL from serializer
    if (prop.image && prop.image.startsWith("http")) return prop.image;
    if (prop.image) return `${BASE_URL}${prop.image}`;
    return "";
  };

  useEffect(() => {
    const fetchPurchases = async () => {
      try {
        const res = await axios.get(`${API_URL}/purchases/`, {
          headers: authHeaders(),
        });

        setPurchased(res.data);

        // keep global state in sync if available
        if (setPurchasedCtx) {
          setPurchasedCtx(res.data);
        }

        localStorage.setItem("purchaseHistory", JSON.stringify(res.data));
      } catch (err) {
        console.error("Error loading purchases from API:", err);
        const stored =
          JSON.parse(localStorage.getItem("purchaseHistory")) || [];
        setPurchased(stored);
      } finally {
        setLoading(false);
      }
    };

    fetchPurchases();
  }, []);

  if (loading) {
    return <p>Loading purchase history...</p>;
  }

  return (
    <>
      <h2>Purchase History</h2>
      <div className="property-grid">
        {purchased.length === 0 && <p>No purchases yet.</p>}

        {purchased.map((order) => {
          const prop = order.property || {};

          return (
            <div key={order.id} className="property-card purchased">
              {/* Property Image */}
              {prop && (
                <img
                  src={getImageUrl(order)}
                  alt={prop.name}
                  className="property-image"
                />
              )}

              {/* Property Basic Info */}
              <h3>{prop.name}</h3>
              {prop.id && <p>Property ID: {prop.id}</p>}
              {prop.location && <p>Location: {prop.location}</p>}
              {prop.type && <p>Type: {prop.type}</p>}
              {prop.status && <p>Status: {prop.status}</p>}

              {/* Purchase Info */}
              <p>Price (at purchase): ₹{order.price}</p>
              <p>Buyer: {order.buyer_full_name}</p>
              <p>Transaction ID: {order.transaction_id}</p>

              {order.purchased_at && (
                <p>
                  Purchased On:{" "}
                  {new Date(order.purchased_at).toLocaleString("en-IN", {
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </p>
              )}

              <p className="status">✅ Purchased</p>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default PurchaseHistory;
