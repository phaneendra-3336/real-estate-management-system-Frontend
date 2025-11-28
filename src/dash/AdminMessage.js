import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminMessage.css";
import AdminSidebar from "../dash/Adminsidebar";

// Toast
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AdminMessage = () => {
  const [messages, setMessages] = useState([]);
  const [selectedMsg, setSelectedMsg] = useState(null);
  const [replyText, setReplyText] = useState("");

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Fetch messages
  const loadMessages = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/contact/messages/");
      setMessages(res.data);
    } catch (error) {
      toast.error("Failed to load messages!", { position: "top-right" });
      console.error("Error loading messages:", error);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  // Send reply
  const sendReply = async () => {
    if (!replyText.trim()) {
      toast.error("Reply cannot be empty!", { position: "top-right" });
      return;
    }

    try {
      await axios.post(
        `http://localhost:8000/api/contact/reply/${selectedMsg.id}/`,
        { reply_message: replyText }
      );

      toast.success("Reply sent successfully!", { position: "top-right" });

      setReplyText("");
      setSelectedMsg(null);
      loadMessages();
    } catch (error) {
      console.error("Error sending reply:", error);
      toast.error("Failed to send reply!", { position: "top-right" });
    }
  };

  return (
    <div className="admin-page-layout">
      <ToastContainer /> {/* Toast Renderer */}

      {/* SIDEBAR */}
      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={() => {}}
      />

      {/* MAIN CONTENT */}
      <div className={`admin-content ${isSidebarOpen ? "sidebar-open" : "sidebar-closed"}`}>
        <h2>📩 User Messages</h2>

        <div className="table-container">
          <table className="messages-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Subject</th>
                <th>Message</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id}>
                  <td>{msg.id}</td>
                  <td>{msg.first_name}</td>
                  <td>{msg.last_name}</td>
                  <td>{msg.email}</td>
                  <td>{msg.subject}</td>
                  <td>{msg.message}</td>
                  <td>
                    <button
                      className="reply-btn-table"
                      onClick={() => setSelectedMsg(msg)}
                    >
                      Reply
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* POPUP */}
        {selectedMsg && (
          <div className="reply-popup-overlay">
            <div className="reply-popup">
              <h3>Reply to {selectedMsg.email}</h3>

              <textarea
                className="reply-textarea"
                placeholder="Type your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
              />

              <div className="popup-buttons">
                <button className="send-btn" onClick={sendReply}>
                  Send Reply
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => {
                    setSelectedMsg(null);
                    setReplyText("");
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminMessage;
