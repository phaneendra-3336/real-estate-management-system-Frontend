import React, { useEffect, useState } from "react";
import axios from "axios";
import AdminSidebar from "../dash/Adminsidebar";
import "./ViewProperty.css";

// 🔔 Toastify imports
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BASE_URL = "http://127.0.0.1:8000"; // Django backend URL

const ViewProperties = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState(null);

  const [editMode, setEditMode] = useState(false);
  const [editedRows, setEditedRows] = useState({});

  // 🔹 New state for delete confirmation modal
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletePropertyId, setDeletePropertyId] = useState(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleLogout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/admin-login";
  };

  useEffect(() => {
    fetchProperties();
  }, []);

 const fetchProperties = async () => {
  try {
    const token = localStorage.getItem("access");

    const res = await axios.get(
      "http://127.0.0.1:8000/api/admin/properties/get-properties/",
      { headers: { Authorization: `Bearer ${token}` } }
    );

    console.log("ADMIN VIEW PROPERTIES RESPONSE:", res.data);

    // FIX HERE
    setProperties(
      Array.isArray(res.data.payload) ? res.data.payload : []
    );

    setLoading(false);

  } catch (error) {
    console.error("Error fetching properties:", error);
    setLoading(false);
    toast.error("Failed to load properties!", {
      position: "top-right",
      autoClose: 3000,
    });
  }
};


  // 🔹 Open delete confirmation modal
  const openDeleteModal = (id) => {
    setDeletePropertyId(id);
    setIsDeleteModalOpen(true);
  };

  // 🔹 Close delete modal
  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setDeletePropertyId(null);
  };

  // 🔹 Confirm delete (called from modal "Yes, Delete" button)
  const confirmDelete = async () => {
    if (!deletePropertyId) return;

    try {
      const token = localStorage.getItem("access");
      await axios.delete(
        `http://127.0.0.1:8000/api/admin/property/delete/${deletePropertyId}/`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Property deleted successfully!", {
        position: "top-right",
        autoClose: 2000,
      });

      closeDeleteModal();
      fetchProperties();
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Failed to delete property!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  // SAVE EDITED ROWS
  const handleSaveAll = async () => {
    try {
      const token = localStorage.getItem("access");

      const updateRequests = Object.keys(editedRows).map((id) => {
        const formData = new FormData();
        const row = editedRows[id];

        if (row.name) formData.append("name", row.name);
        if (row.location) formData.append("location", row.location);
        if (row.price) formData.append("price", row.price);
        if (row.type) formData.append("type", row.type);

        if (row.imageFile) formData.append("image", row.imageFile);

        return axios.put(
          `http://127.0.0.1:8000/api/admin/property/update/${id}/`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "multipart/form-data",
            },
          }
        );
      });

      await Promise.all(updateRequests);

      toast.success("Changes saved successfully!", {
        position: "top-right",
        autoClose: 2000,
      });

      setEditMode(false);
      setEditedRows({});
      fetchProperties();
    } catch (error) {
      console.error("Save error:", error);
      toast.error("Failed to save changes!", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  const filtered = properties
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter((p) => (statusFilter === "all" ? true : p.status === statusFilter));

  // Helper to build full image URL
  const getImageUrl = (imageField) => {
    if (!imageField) return null;
    if (imageField.startsWith("http://") || imageField.startsWith("https://")) {
      return imageField;
    }
    if (imageField.startsWith("/")) {
      return `${BASE_URL}${imageField}`;
    }
    return `${BASE_URL}/media/${imageField}`;
  };

  return (
    <div className="admin-page-container">
      {/* 🔔 Toast container – once per page */}
      <ToastContainer closeButton={false} />

      <AdminSidebar
        isSidebarOpen={isSidebarOpen}
        toggleSidebar={toggleSidebar}
        handleLogout={handleLogout}
      />

      <div className={`admin-main-content ${isSidebarOpen ? "open" : "closed"}`}>
        <h2 className="title">View Properties</h2>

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

          {!editMode ? (
            <button className="btn-edit" onClick={() => setEditMode(true)}>
              Edit
            </button>
          ) : (
            <button
              className="btn-cancel"
              onClick={() => {
                setEditMode(false);
                setEditedRows({});
              }}
            >
              Cancel
            </button>
          )}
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
                  <th>Seller Email</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filtered.length > 0 ? (
                  filtered.map((prop) => (
                    <tr key={prop.id}>
                      <td>{prop.id}</td>

                      <td>
                        {editMode ? (
                          <input
                            type="text"
                            value={editedRows[prop.id]?.name ?? prop.name}
                            onChange={(e) =>
                              setEditedRows({
                                ...editedRows,
                                [prop.id]: {
                                  ...editedRows[prop.id],
                                  name: e.target.value,
                                },
                              })
                            }
                          />
                        ) : (
                          prop.name
                        )}
                      </td>

                      <td>
                        {editMode ? (
                          <input
                            type="text"
                            value={editedRows[prop.id]?.location ?? prop.location}
                            onChange={(e) =>
                              setEditedRows({
                                ...editedRows,
                                [prop.id]: {
                                  ...editedRows[prop.id],
                                  location: e.target.value,
                                },
                              })
                            }
                          />
                        ) : (
                          prop.location
                        )}
                      </td>

                      <td>
                        {editMode ? (
                          <input
                            type="number"
                            value={editedRows[prop.id]?.price ?? prop.price}
                            onChange={(e) =>
                              setEditedRows({
                                ...editedRows,
                                [prop.id]: {
                                  ...editedRows[prop.id],
                                  price: e.target.value,
                                },
                              })
                            }
                          />
                        ) : (
                          `₹${prop.price}`
                        )}
                      </td>

                      <td>{prop.seller_email ?? "No Email"}</td>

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
                        {!editMode && (
                          <>
                            <button
                              className="btn-view"
                              onClick={() => setSelectedProperty(prop)}
                            >
                              View
                            </button>
                            <button
                              className="btn-delete"
                              onClick={() => openDeleteModal(prop.id)}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="no-data">
                      No properties found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {editMode && (
              <div style={{ marginTop: 20, textAlign: "center" }}>
                <button className="btn-save-all" onClick={handleSaveAll}>
                  SAVE CHANGES
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* -------------------- VIEW MODAL -------------------- */}
      {selectedProperty && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProperty(null)}
        >
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-flex">
              {/* LEFT DETAILS */}
              <div className="modal-left">
                <h2 style={{ marginBottom: "10px" }}>
                  {selectedProperty.name}
                </h2>

                <p>
                  <strong>Location:</strong> {selectedProperty.location}
                </p>
                <p>
                  <strong>Price:</strong> ₹{selectedProperty.price}
                </p>
                <p>
                  <strong>Type:</strong> {selectedProperty.type}
                </p>

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    className={
                      selectedProperty.status === "approved"
                        ? "status-approved"
                        : selectedProperty.status === "rejected"
                        ? "status-rejected"
                        : "status-pending"
                    }
                  >
                    {selectedProperty.status.toUpperCase()}
                  </span>
                </p>

                <p>
                  <strong>Seller Email:</strong>{" "}
                  {selectedProperty.seller_email}
                </p>
              </div>

              {/* RIGHT IMAGE */}
              <div className="modal-right">
                {getImageUrl(selectedProperty.image) ? (
                  <img
                    src={getImageUrl(selectedProperty.image)}
                    className="modal-image"
                    alt="Property"
                  />
                ) : (
                  <p>No Image</p>
                )}
              </div>
            </div>

            <div className="close-btn-wrapper">
              <button
                className="btn-close"
                onClick={() => setSelectedProperty(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* -------------------- DELETE CONFIRM MODAL -------------------- */}
      {isDeleteModalOpen && (
        <div className="modal-overlay" onClick={closeDeleteModal}>
          <div className="modal-box small" onClick={(e) => e.stopPropagation()}>
            <h3 style={{ marginBottom: "10px" }}>Delete this property?</h3>
            <p style={{ marginBottom: "20px" }}>
              Are you sure you want to delete this property?
            </p>
                    <div className="delete-modal-actions">
            <button
              className="delete-btn delete-btn-cancel"
              onClick={closeDeleteModal}
            >
              Cancel
            </button>
            <button
              className="delete-btn delete-btn-yes"
              onClick={confirmDelete}
            >
              Yes, Delete
            </button>
          </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default ViewProperties;
