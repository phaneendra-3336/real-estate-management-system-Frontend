import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../dash/Adminsidebar";
import "./SellersPage.css";

const Sellers = () => {
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/admin-login";
  };

  useEffect(() => {
    const fetchSellers = async () => {
      try {
        const token = localStorage.getItem("access");

        if (!token) {
          window.location.href = "/admin-login";
          return;
        }

        const res = await axios.get("http://127.0.0.1:8000/api/admin/sellers/", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setSellers(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching sellers:", error);
      }
    };

    fetchSellers();
  }, []);

  const filteredSellers = sellers.filter((seller) =>
    seller.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page-container">
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <div className={`admin-main-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h2 className="title">Seller Management</h2>

        <input
          type="text"
          placeholder="Search seller..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="loading-text">Loading sellers...</p>
        ) : (
          <div className="table-wrapper">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Date Joined</th>
                </tr>
              </thead>

              <tbody>
                {filteredSellers.length > 0 ? (
                  filteredSellers.map((seller) => (
                    <tr key={seller.id}>
                      <td>{seller.id}</td>
                      <td>{seller.username}</td>
                      <td>{seller.full_name}</td>
                      <td>{seller.email}</td>
                      <td>{seller.date_joined}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-data">
                      No sellers found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Sellers;
