import React, { useState, useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import axios from "axios";
import BuyerSidebar from "./BuyerSidebar";
import "./BuyerDashboard.css";
import { FaUserCircle } from "react-icons/fa";

const BASE_URL = "http://127.0.0.1:8000";
const API_URL = `${BASE_URL}/api`;

const BuyerDashboard = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [saved, setSaved] = useState([]);
  const [purchased, setPurchased] = useState([]);
  const [buyerName, setBuyerName] = useState("");
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const navigate = useNavigate();

  const authHeaders = () => {
    const token = localStorage.getItem("access"); // JWT from login
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  useEffect(() => {
    // ⭐ Get buyer name from localStorage (set this during login/after profile fetch)
    const storedName =
      localStorage.getItem("full_name") || localStorage.getItem("username");
    setBuyerName(storedName || "Buyer");

    // ------------ Saved listings from backend ------------
    const fetchSaved = async () => {
      try {
        const res = await axios.get(`${API_URL}/saved/`, {
          headers: authHeaders(),
        });
        const properties = res.data.map((item) => item.property);
        setSaved(properties);
        localStorage.setItem("savedListings", JSON.stringify(properties));
      } catch (err) {
        console.error("Error loading saved from API:", err);
        const savedFromStorage =
          JSON.parse(localStorage.getItem("savedListings")) || [];
        setSaved(savedFromStorage);
      }
    };

    // ------------ Purchase history from backend ------------
    const fetchPurchases = async () => {
      try {
        const res = await axios.get(`${API_URL}/purchases/`, {
          headers: authHeaders(),
        });
        setPurchased(res.data);
        localStorage.setItem("purchaseHistory", JSON.stringify(res.data));
      } catch (err) {
        console.error("Error loading purchases from API:", err);
        const purchasedFromStorage =
          JSON.parse(localStorage.getItem("purchaseHistory")) || [];
        setPurchased(purchasedFromStorage);
      }
    };

    fetchSaved();
    fetchPurchases();
  }, []);

  const toggleSidebar = () => setIsOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const toggleProfileDropdown = () => {
    setIsProfileOpen((prev) => !prev);
  };

  return (
    <div className="buyer-container">
      <BuyerSidebar
        isOpen={isOpen}
        toggleSidebar={toggleSidebar}
        onLogout={handleLogout}
      />

      <div
        className={`buyer-content ${
          isOpen ? "sidebar-open" : "sidebar-closed"
        }`}
      >
        {/* 🔝 Top bar with profile icon */}
        <div className="buyer-topbar">
          <div className="buyer-topbar-right">
            <div className="buyer-profile-wrapper" onClick={toggleProfileDropdown}>
              <FaUserCircle className="buyer-profile-icon" />
              <span className="buyer-profile-name-short">
                {buyerName || "Buyer"}
              </span>
            </div>

            {isProfileOpen && (
              <div className="buyer-profile-dropdown">
                <div className="buyer-profile-dropdown-name">
                  {buyerName || "Buyer"}
                </div>
                <button
                  className="buyer-profile-logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Main content below topbar */}
        <div className="buyer-outlet-wrapper">
          <Outlet context={{ saved, setSaved, purchased, setPurchased }} />
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
