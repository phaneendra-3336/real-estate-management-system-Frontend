import React, { useState } from "react";
import axios from "axios";
import "./AdminLogin.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminLogin = () => {
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(
        "http://127.0.0.1:8000/api/admin-login/",
        formData
      );

      // ⭐ STORE ADMIN TOKENS CORRECTLY
      localStorage.setItem("adminAccess", res.data.access);
      localStorage.setItem("adminRefresh", res.data.refresh);
      localStorage.setItem("adminUsername", res.data.username);
      localStorage.setItem("role", "admin");

      toast.success("Admin logged in successfully!", {
        position: "top-right",
        autoClose: 1500,
      });

      // ⭐ Redirect to admin dashboard after toast
      setTimeout(() => {
        window.location.href = "/admin/dashboard";
      }, 1500);
    } catch (err) {
      console.error("Login failed:", err.response?.data || err.message);

      const msg = "Invalid credentials or not an admin.";
      setError(msg);

      toast.error(msg, {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-login-container">
      <ToastContainer />

      <h2>Admin Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Admin Username"
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default AdminLogin;
