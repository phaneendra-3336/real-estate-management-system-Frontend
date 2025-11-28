import React, { useEffect, useState } from "react";
import axios from "axios";
import "./TransactionHistory.css";
import AdminSidebar from "../dash/Adminsidebar";  // ← Add sidebar import

const BASE_URL = "http://127.0.0.1:8000/api";

const TransactionHistory = () => {
  const [orders, setOrders] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/admin-login";
  };

  const authHeaders = () => {
    const token = localStorage.getItem("access");
    return token ? { Authorization: `Bearer ${token}` } : {};
  };

  useEffect(() => {
    axios
      .get(`${BASE_URL}/admin/transactions/`, { headers: authHeaders() })
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="admin-layout">
      {/* ------ SIDEBAR HERE ------ */}
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <div className={`admin-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h1 className="page-title">Transaction History</h1>

        <div className="table-card">
          <table className="styled-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Buyer</th>
                <th>Property</th>
                <th>Price</th>
                <th>Transaction ID</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.buyer_full_name}</td>
                  <td>{o.property?.name}</td>
                  <td>₹{o.price}</td>
                  <td>{o.transaction_id}</td>
                  <td>
                    {new Date(o.purchased_at).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TransactionHistory;
