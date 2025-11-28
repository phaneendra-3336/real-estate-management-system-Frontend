import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../dash/Adminsidebar";
import "./AdminProperties.css";

const AdminProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/admin-login";
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // ⭐ FINAL FIXED FETCH FUNCTION
  const fetchProperties = async () => {
    try {
      const token = localStorage.getItem("access");

      const res = await axios.get(
        "http://127.0.0.1:8000/api/admin/properties/get-properties/",
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      console.log("API RESPONSE:", res.data);

      // ⭐ BACKEND RETURNS: { payload: [...] }
      setProperties(res.data.payload || []);

      setLoading(false);

    } catch (error) {
      console.error("Error fetching properties:", error);
      setProperties([]);
      setLoading(false);
    }
  };

  // APPROVE PROPERTY
  const handleApprove = async (id) => {
    try {
      const token = localStorage.getItem("access");

      await axios.post(
        `http://127.0.0.1:8000/api/admin/property/approve/${id}/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchProperties();
    } catch (error) {
      console.error("Approve error:", error);
    }
  };

  // REJECT PROPERTY
  const handleReject = async (id) => {
    try {
      const token = localStorage.getItem("access");

      await axios.post(
        `http://127.0.0.1:8000/api/admin/property/reject/${id}/`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchProperties();
    } catch (error) {
      console.error("Reject error:", error);
    }
  };

  // SEARCH + FILTER
  const filtered = properties
    .filter((p) =>
      p.name?.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) => {
      if (statusFilter === "all") return true;
      return p.status === statusFilter;
    });

  return (
    <div className="admin-page-container">
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <div className={`admin-main-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h2 className="title">Property Management</h2>

        <div className="filters-row">
          <input
            type="text"
            placeholder="Search property..."
            className="search-box"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="filter-dropdown"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        {loading ? (
          <p className="loading-text">Loading properties...</p>
        ) : (
          <div className="table-wrapper">
            <table className="styled-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Property Name</th>
                  <th>Location</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((prop) => (
                    <tr key={prop.id}>
                      <td>{prop.id}</td>
                      <td>{prop.name}</td>
                      <td>{prop.location}</td>
                      <td>₹{prop.price}</td>

                      <td>
                        <span
                          className={
                            prop.status === "approved"
                              ? "status-approved"
                              : prop.status === "rejected"
                              ? "status-rejected"
                              : "status-pending"
                          }
                        >
                          {prop.status.toUpperCase()}
                        </span>
                      </td>

                      <td>
                        {prop.status === "pending" ? (
                          <>
                            <button
                              className="btn-approve"
                              onClick={() => handleApprove(prop.id)}
                            >
                              Approve
                            </button>
                            <button
                              className="btn-reject"
                              onClick={() => handleReject(prop.id)}
                            >
                              Reject
                            </button>
                          </>
                        ) : (
                          <span className="no-action">--</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-data">
                      No properties found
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

export default AdminProperties;
