import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SellerDashboard.css";

// 🔔 React Toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const AddProperty = () => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const [newProperty, setNewProperty] = useState({
    name: "",
    description: "",   // frontend-only
    type: "",
    bhk: "",           // frontend-only
    furnishing: "",    // frontend-only
    status: "",
    address: "",       // frontend-only
    location: "",
    city: "",          // frontend-only
    state: "",         // frontend-only
    pincode: "",       // frontend-only
    builtup_area: "",  // frontend-only
    carpet_area: "",   // frontend-only
    land_area: "",     // frontend-only
    price: "",
    maintenance: "",   // frontend-only
    booking_amount: "",// frontend-only
    negotiable: false, // frontend-only
    imageFile: null,
  });

  useEffect(() => {
    const storedName = localStorage.getItem("username");
    if (storedName) setUsername(storedName);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewProperty((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setNewProperty((prev) => ({
      ...prev,
      imageFile: file || null,
    }));
  };

  const handleAddProperty = async () => {
    // ✅ Only check fields that backend actually needs
    if (
      !newProperty.name ||
      !newProperty.location ||
      !newProperty.type ||
      !newProperty.price ||
      !newProperty.imageFile
    ) {
      toast.warn(
        "Please fill all required fields (Title, Type, Location, Price, Image).",
        {
          position: "top-right",
          autoClose: 3000,
        }
      );
      return;
    }

    const formData = new FormData();
    // ✅ These names MUST match model/serializer fields exactly
    formData.append("name", newProperty.name);
    formData.append("location", newProperty.location);
    formData.append("type", newProperty.type);
    formData.append("price", newProperty.price);
    formData.append("image", newProperty.imageFile);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/properties/", {
        method: "POST",
        headers: {
          // ❗ don't set Content-Type when sending FormData
          Authorization: `Bearer ${localStorage.getItem("access")}`,
        },
        body: formData,
      });

      if (response.ok) {
        toast.success("Property added successfully!", {
          position: "top-right",
          autoClose: 2500,
          // ⬇️ navigate only AFTER toast closes
          onClose: () => {
            navigate("/seller-dashboard/manage-properties");
          },
        });

        // reset form
        setNewProperty({
          name: "",
          description: "",
          type: "",
          bhk: "",
          furnishing: "",
          status: "",
          address: "",
          location: "",
          city: "",
          state: "",
          pincode: "",
          builtup_area: "",
          carpet_area: "",
          land_area: "",
          price: "",
          maintenance: "",
          booking_amount: "",
          negotiable: false,
          imageFile: null,
        });
      } else {
        const errorData = await response.json().catch(() => null);
        console.error("Error adding property:", errorData || response.statusText);

        toast.error("Error adding property. Check console for details.", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Something went wrong while adding property.", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  return (
    <>
      {/* 🔔 Toast container for this page */}
      <ToastContainer closeButton={false} />

      <h1>Add New Property</h1>
      <p>Hi {username || "Seller"}, please fill the details below.</p>

      <div className="property-form-container">
        <div className="form-grid-2col">
          <div className="form-group">
            <label>Property Title *</label>
            <input
              type="text"
              name="name"
              value={newProperty.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Property Type *</label>
            <select
              name="type"
              value={newProperty.type}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Apartment">Apartment</option>
              <option value="Villa">Villa</option>
              <option value="Plot">Plot</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>

          <div className="form-group">
            <label>BHK</label>
            <select
              name="bhk"
              value={newProperty.bhk}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="1 BHK">1 BHK</option>
              <option value="2 BHK">2 BHK</option>
              <option value="3 BHK">3 BHK</option>
              <option value="4 BHK">4 BHK</option>
            </select>
          </div>

          <div className="form-group">
            <label>Furnishing</label>
            <select
              name="furnishing"
              value={newProperty.furnishing}
              onChange={handleChange}
            >
              <option value="">Select</option>
              <option value="Unfurnished">Unfurnished</option>
              <option value="Semi Furnished">Semi Furnished</option>
              <option value="Fully Furnished">Fully Furnished</option>
            </select>
          </div>

          <div className="form-group">
            <label>Location *</label>
            <input
              type="text"
              name="location"
              value={newProperty.location}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={newProperty.city}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Price (₹) *</label>
            <input
              type="number"
              name="price"
              value={newProperty.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Built-up Area (sqft)</label>
            <input
              type="number"
              name="builtup_area"
              value={newProperty.builtup_area}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label>Description</label>
          <textarea
            name="description"
            rows="3"
            value={newProperty.description}
            onChange={handleChange}
          ></textarea>
        </div>

        <div className="form-group full-width">
          <label>Upload Property Image *</label>

          <div className="custom-upload">
            <label htmlFor="imageUpload" className="upload-btn">
              📁 Choose Image
            </label>
            <span className="file-name">
              {newProperty.imageFile
                ? newProperty.imageFile.name
                : "No file selected"}
            </span>
            <input
              id="imageUpload"
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
            />
          </div>
        </div>

        <button className="btn-primary" onClick={handleAddProperty}>
          Add Property
        </button>
      </div>
    </>
  );
};

export default AddProperty;
