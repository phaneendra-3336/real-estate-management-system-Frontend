// src/pages/SellerDashboard.jsx
import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import SellerSidebar from "./SellerSidebar";
import "./SellerDashboard.css";
import { FaUserCircle } from "react-icons/fa";

const SellerDashboard = () => {
  const [sellerName, setSellerName] = useState("Seller");
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // ✅ Check role first
    const role = localStorage.getItem("role");

    // If not a seller, kick them to login (prevents admin name showing here)
    if (role !== "seller") {
      navigate("/login");
      return;
    }

    // ✅ Now it's safe to read seller name
    const name =
      localStorage.getItem("full_name") || localStorage.getItem("username");

    setSellerName(name || "Seller");
  }, [navigate]);

  const handleLogout = () => {
    // Clear only what you need (optional)
    localStorage.removeItem("role");
    localStorage.removeItem("full_name");
    localStorage.removeItem("username");
    localStorage.removeItem("token"); // if you use this
    navigate("/login");
  };

  const toggleProfileDropdown = () => {
    setIsProfileOpen((prev) => !prev);
  };

  return (
    <div className="seller-container">
      {/* Sidebar */}
      <SellerSidebar />

      {/* Main content */}
      <div className="seller-content">
        {/* 🔝 Top bar with profile icon at top-right */}
        <div className="seller-topbar">
          <div className="seller-topbar-right">
            <div
              className="seller-profile-wrapper"
              onClick={toggleProfileDropdown}
            >
              <FaUserCircle className="seller-profile-icon" />
              <span className="seller-profile-name-short">
                {sellerName}
              </span>
            </div>

            {isProfileOpen && (
              <div className="seller-profile-dropdown">
                <div className="seller-profile-dropdown-name">
                  {sellerName}
                </div>
                <button
                  className="seller-profile-logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Page content (Home, AddProperty, ManageProperties, etc.) */}
        <div className="seller-outlet-wrapper">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default SellerDashboard;
