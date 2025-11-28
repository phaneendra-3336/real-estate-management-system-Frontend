import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBars,
  FaUsers,
  FaHome,
  FaChartLine,
  FaComments,
  FaChartBar,
  FaSignOutAlt,
  FaBuilding,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import "./AdminSidebar.css";

const AdminSidebar = ({ isSidebarOpen, toggleSidebar, handleLogout }) => {
  const navigate = useNavigate();

  const [dropdown, setDropdown] = useState({
    users: false,
    properties: false,
    stocks: false,
    feedback: false,
  });

  const toggleDropdown = (menu) => {
    setDropdown((prev) => ({
      users: false,
      properties: false,
      stocks: false,
      feedback: false,
      [menu]: !prev[menu],
    }));
  };

  const goToPage = (path) => {
    navigate(path);
  };

  return (
    <aside className={`sidebar ${isSidebarOpen ? "open" : "closed"}`}>
      <div className="sidebar-header">
        <FaBars className="hamburger" onClick={toggleSidebar} />
        {isSidebarOpen && (
          <h2 className="sidebar-title">
            <FaBuilding className="logo-icon" /> Admin Panel
          </h2>
        )}
      </div>

      <ul className="sidebar-menu">
        {/* USERS */}
        <li className="dropdown-item" onClick={() => toggleDropdown("users")}>
          <FaUsers className="icon" />
          {isSidebarOpen && (
            <>
              <span>Manage Users</span>
              {dropdown.users ? <FaChevronUp /> : <FaChevronDown />}
            </>
          )}
        </li>

        {dropdown.users && isSidebarOpen && (
          <ul className="submenu">
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/sellers")}
            >
              Seller
            </li>
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/buyers")}
            >
              Buyer
            </li>
          </ul>
        )}

        {/* PROPERTIES */}
        <li
          className="dropdown-item"
          onClick={() => toggleDropdown("properties")}
        >
          <FaHome className="icon" />
          {isSidebarOpen && (
            <>
              <span>Manage Properties</span>
              {dropdown.properties ? <FaChevronUp /> : <FaChevronDown />}
            </>
          )}
        </li>

        {dropdown.properties && isSidebarOpen && (
          <ul className="submenu">
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/property-status")}
            >
              Property Status
            </li>
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/view-property")}
            >
              View Properties
            </li>
          </ul>
        )}

        {/* STOCKS */}
        <li className="dropdown-item" onClick={() => toggleDropdown("stocks")}>
          <FaChartLine className="icon" />
          {isSidebarOpen && (
            <>
              <span>Manage Stocks</span>
              {dropdown.stocks ? <FaChevronUp /> : <FaChevronDown />}
            </>
          )}
        </li>

        {dropdown.stocks && isSidebarOpen && (
          <ul className="submenu">
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/transactions")}
            >
              Transaction History
            </li>
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/live-monitoring")}
            >
              Live Monitoring
            </li>
          </ul>
        )}

  
        {/* FEEDBACK */}
        <li
          className="dropdown-item"
          onClick={() => toggleDropdown("feedback")}
        >
          <FaComments className="icon" />
          {isSidebarOpen && (
            <>
              <span>Manage Feedback</span>
              {dropdown.feedback ? <FaChevronUp /> : <FaChevronDown />}
            </>
          )}
        </li>

        {dropdown.feedback && isSidebarOpen && (
          <ul className="submenu">
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/contact")}
            >
              Contact
            </li>
            <li
              className="submenu-item"
              onClick={() => goToPage("/admin/view-feedback")}
            >
              View Feedback
            </li>
          </ul>
        )}
      </ul>

      <button className="logout-btn" onClick={handleLogout}>
        <FaSignOutAlt /> {isSidebarOpen && "Logout"}
      </button>
    </aside>
  );
};

export default AdminSidebar;
