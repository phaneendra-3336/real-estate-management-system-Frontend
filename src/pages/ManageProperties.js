// src/pages/ManageProperties.js
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./SellerDashboard.css";

const BASE_URL = "http://127.0.0.1:8000";

// Helper to build correct image URL
const getImageUrl = (img) => {
  if (!img) return "";

  // If backend already returns full URL
  if (img.startsWith("http://") || img.startsWith("https://")) {
    return img;
  }

  // If backend returns "/media/..."
  if (img.startsWith("/")) {
    return `${BASE_URL}${img}`;
  }

  // If backend returns only filename like "house.jpg"
  return `${BASE_URL}/media/${img}`;
};

const ManageProperties = () => {
  const [username, setUsername] = useState("");
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) setUsername(storedName);
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("access");

      const response = await axios.get(
        "http://127.0.0.1:8000/api/properties/",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Debug: see what image field looks like
      console.log("PROPERTIES FROM API: ", response.data);

      setProperties(response.data);
    } catch (error) {
      console.error("Error fetching properties:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="manage-header">
        <h1>Your Properties</h1>
        <p>Hi {username || "Seller"}, here are the properties you added.</p>
      </div>

      {loading ? (
        <p>Loading properties...</p>
      ) : properties.length === 0 ? (
        <p>No properties added yet.</p>
      ) : (
        <div className="properties-list">
          {properties.map((prop, index) => (
            <div key={index} className="property-card">
              <div className="property-image-wrapper">
                <img
                  // ⬇️ if your field is image1 / property_image, change here
                  src={getImageUrl(prop.image)}
                  alt={prop.name}
                  className="property-image"
                  onError={(e) => {
                    // hide broken image instead of broken icon
                    e.target.style.display = "none";
                    console.warn("Image failed for property:", prop);
                  }}
                />
                <span className="property-tag">{prop.type}</span>
              </div>

              <div className="property-info">
                <h3 className="property-title">{prop.name}</h3>
                <p className="property-location">📍 {prop.location}</p>
                <p className="property-price">₹ {prop.price}</p>
                <p className="property-bhk">
                  🏠 {prop.bhk ? `${prop.bhk} BHK` : "BHK info not added"}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ManageProperties;
