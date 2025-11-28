import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../dash/Adminsidebar";
import "./BuyersPage.css";

const Buyers = () => {
  const [buyers, setBuyers] = useState([]);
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
    const fetchBuyers = async () => {
      try {
        const token = localStorage.getItem("access");

        if (!token) {
          window.location.href = "/admin-login";
          return;
        }

        const res = await axios.get("http://127.0.0.1:8000/api/admin/buyers/", {
          headers: { Authorization: `Bearer ${token}` },
        });

        setBuyers(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching buyers:", error);
      }
    };

    fetchBuyers();
  }, []);

  const filteredBuyers = buyers.filter((buyer) =>
    buyer.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page-container">
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <div className={`admin-main-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h2 className="title">Buyer Management</h2>

        <input
          type="text"
          placeholder="Search buyer..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <p className="loading-text">Loading buyers...</p>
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
                {filteredBuyers.length > 0 ? (
                  filteredBuyers.map((buyer) => (
                    <tr key={buyer.id}>
                      <td>{buyer.id}</td>
                      <td>{buyer.username}</td>
                      <td>{buyer.full_name}</td>
                      <td>{buyer.email}</td>
                      <td>{buyer.date_joined}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="no-data">
                      No buyers found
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

export default Buyers;
