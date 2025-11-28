// src/pages/SellerDashboardHome.js
import React, { useEffect, useState } from "react";

const SellerDashboardHome = () => {
  const [username, setUsername] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("username");
    if (name) {
      setUsername(name);
    }
  }, []);

  return (
    <div>
      <h1>Welcome, {username || "Seller"} 👋</h1>
      <p>Your property management dashboard.</p>
    </div>
  );
};

export default SellerDashboardHome;
