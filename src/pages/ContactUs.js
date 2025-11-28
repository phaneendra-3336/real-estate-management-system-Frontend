import React, { useState } from "react";
import axios from "axios";
import "./ContactUs.css";

// Toast
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function ContactUs() {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Submit to API
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post("http://localhost:8000/api/contact/", form);

      toast.success("Message sent successfully! 🎉", {
        position: "top-right",
      });

      setForm({
        first_name: "",
        last_name: "",
        email: "",
        subject: "",
        message: "",
      });

    } catch (error) {
      toast.error("Failed to send message. Try again!", {
        position: "top-right",
      });
    }

    setLoading(false);
  };

  return (
    <>
      <ToastContainer /> {/* Toast Renderer */}

      <div className="contact-section">
        <div className="contact-container">
          <div className="contact-form">
            <h2>Contact Form</h2>

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input
                    name="first_name"
                    value={form.first_name}
                    onChange={handleChange}
                    type="text"
                    placeholder="First Name"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Last Name</label>
                  <input
                    name="last_name"
                    value={form.last_name}
                    onChange={handleChange}
                    type="text"
                    placeholder="Last Name"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="Enter email"
                  required
                />
              </div>

              <div className="form-group">
                <label>Subject</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  type="text"
                  placeholder="Subject"
                  required
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Write your message here..."
                  required
                />
              </div>

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? "Sending..." : "Submit"}
              </button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="contact-info">
            <h3>Address</h3>
            <p>One Apple Park Way, Cupertino, CA 95014, United States</p>

            <h3>📞 Phone</h3>
            <p className="highlight">+1 489 965-7859</p>

            <h3>📩 Email Address</h3>
            <p className="highlight">mphanindra111@gmail.com</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ContactUs;
