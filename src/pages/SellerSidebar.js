// src/components/SellerSidebar.js
import React, { useState } from "react";
import {
  FaBars,
  FaHome,
  FaPlusCircle,
  FaListAlt,
  FaSignOutAlt,
  FaBuilding,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "./SellerDashboard.css";

const SellerSidebar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate();

  const toggleSidebar = () => setIsOpen(!isOpen);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <FaBars className="hamburger" onClick={toggleSidebar} />
        {isOpen && (
          <h2 className="sidebar-title">
            <FaBuilding className="logo-icon" /> Seller Panel
          </h2>
        )}
      </div>

      <ul className="sidebar-menu">
        <li onClick={() => navigate("/seller-dashboard")}>
          <FaHome className="icon" /> {isOpen && "Dashboard"}
        </li>

        <li onClick={() => navigate("/seller-dashboard/add-property")}>
          <FaPlusCircle className="icon" /> {isOpen && "Add Property"}
        </li>

        <li onClick={() => navigate("/seller-dashboard/manage-properties")}>
          <FaListAlt className="icon" /> {isOpen && "Manage Properties"}
        </li>
      </ul>

      <button className="logout-btn" onClick={handleLogout}>
        <FaSignOutAlt /> {isOpen && "Logout"}
      </button>
    </div>
  );
};

export default SellerSidebar;
