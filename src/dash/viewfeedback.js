import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "./Adminsidebar";
import "./viewfeedback.css";

import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

const ViewFeedback = () => {
  const [feedback, setFeedback] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const navigate = useNavigate();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminAccess");
    localStorage.removeItem("adminRefresh");

    toast.success("Logged out successfully!");

    setTimeout(() => {
      navigate("/admin-login");
    }, 800);
  };

  // Load all feedback messages
  const loadFeedback = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/contact/messages/");
      setFeedback(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load feedback!");
    }
  };

  useEffect(() => {
    loadFeedback();
  }, []);

  return (
    <div className="admin-page-layout">
      <ToastContainer />

      {/* SIDEBAR */}
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      {/* CONTENT */}
      <div className={`admin-content ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        <h2>📨 User Feedback</h2>

        <div className="table-container">
          <table className="feedback-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>User Email</th>
                <th>Name</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Replied?</th>
              </tr>
            </thead>
            <tbody>
              {feedback.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.id}</td>
                  <td>{msg.email}</td>
                  <td>{msg.first_name} {msg.last_name}</td>
                  <td>{msg.subject}</td>
                  <td>{msg.message}</td>
                  <td>
                    {msg.reply_message ? (
                      <span className="status-green">✔ Yes</span>
                    ) : (
                      <span className="status-red">✖ No</span>
                    )}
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

export default ViewFeedback;
