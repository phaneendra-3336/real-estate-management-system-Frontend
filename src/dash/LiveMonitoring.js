import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import AdminSidebar from "../dash/Adminsidebar";
import "./LiveMonitoring.css";

ChartJS.register(ArcElement, Tooltip, Legend);

const LiveMonitoring = () => {
  const [stats, setStats] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/admin-login";
  };

  useEffect(() => {
    const fetchStats = () => {
      axios
        .get("http://127.0.0.1:8000/api/admin/live-stats/", {
          headers: { Authorization: `Bearer ${localStorage.getItem("access")}` },
        })
        .then((res) => setStats(res.data.payload))
        .catch((err) => console.error(err));
    };

    fetchStats();
    const interval = setInterval(fetchStats, 3000);

    return () => clearInterval(interval);
  }, []);

  if (!stats) return <p style={{ color: "white" }}>Loading...</p>;

  const data = {
    labels: ["Properties Added (Seller)", "Purchases Made (Buyer)"],
    datasets: [
      {
        data: [stats.properties_added || 0, stats.purchases_made || 0],
        backgroundColor: [
          "rgba(0, 123, 255, 0.7)",
          "rgba(255, 99, 132, 0.7)",
        ],
        borderColor: [
          "rgba(0, 123, 255, 1)",
          "rgba(255, 99, 132, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        labels: { color: "white" },
      },
    },
  };

  return (
    <div className="admin-layout">

      {/* Sidebar EXACTLY like TransactionHistory */}
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <div className={`admin-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h1 className="lm-title">Live Monitoring Overview</h1>

        <div className="chart-container">
          <Pie data={data} options={options} />
        </div>

      </div>
    </div>
  );
};

export default LiveMonitoring;
