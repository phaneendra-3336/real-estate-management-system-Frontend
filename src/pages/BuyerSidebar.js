// src/pages/BuyerSidebar.jsx
import React from "react";
import {
  FaBars,
  FaHome,
  FaHeart,
  FaListAlt,
  FaSignOutAlt,
  FaBuilding,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";
import "./BuyerDashboard.css";

const BuyerSidebar = ({ isOpen, toggleSidebar, onLogout }) => {
  return (
    <div className={`sidebar ${isOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <FaBars className="hamburger" onClick={toggleSidebar} />
        {isOpen && (
          <h2 className="sidebar-title">
            <FaBuilding className="logo-icon" /> Buyer Panel
          </h2>
        )}
      </div>

      <ul className="sidebar-menu">
        <li>
          <NavLink
            to="/buyer-dashboard/viewproperty"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FaHome className="icon" /> {isOpen && "View Properties"}
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/buyer-dashboard/saved"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FaHeart className="icon" /> {isOpen && "Saved Listings"}
          </NavLink>
        </li>

        <li>
          <NavLink
            to="/buyer-dashboard/purchases"
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FaListAlt className="icon" /> {isOpen && "Purchase History"}
          </NavLink>
        </li>
      </ul>

      <button className="logout-btn" onClick={onLogout}>
        <FaSignOutAlt /> {isOpen && "Logout"}
      </button>
    </div>
  );
};

export default BuyerSidebar;
