import React from "react";
import { useNavigate } from "react-router-dom";
import "./Properties.css";

const Properties = () => {
  const navigate = useNavigate();

  const propertyList = [
    {
      id: 1,
      price: "$3,400,000",
      beds: "6 beds",
      baths: "4 baths",
      area: "4,250 sqft.",
      address: "480 12th, Unit 14, San Francisco, CA",
      image: "/assets/pro1.jpeg",
    },
    {
      id: 2,
      price: "$3,400,000",
      beds: "6 beds",
      baths: "4 baths",
      area: "4,250 sqft.",
      address: "480 12th, Unit 14, San Francisco, CA",
      image: "/assets/pro2.jpg",
    },
    {
      id: 3,
      price: "$3,400,000",
      beds: "6 beds",
      baths: "4 baths",
      area: "4,250 sqft.",
      address: "480 12th, Unit 14, San Francisco, CA",
      image: "/assets/pro3.jpg",
    },
    {
      id: 4,
      price: "$3,400,000",
      beds: "6 beds",
      baths: "4 baths",
      area: "4,250 sqft.",
      address: "480 12th, Unit 14, San Francisco, CA",
      image: "/assets/pro4.jpg",
    },
    {
      id: 5,
      price: "$3,800,000",
      beds: "5 beds",
      baths: "5 baths",
      area: "5,000 sqft.",
      address: "210 Ocean Blvd, Miami, FL",
      image: "/assets/pro5.jpg",
    },
    {
      id: 6,
      price: "$2,950,000",
      beds: "4 beds",
      baths: "3 baths",
      area: "3,600 sqft.",
      address: "789 Hill Street, Los Angeles, CA",
      image: "/assets/pro6.jpg",
    },
  ];

  // Handle click on image → navigate to Register page
  const handleImageClick = () => {
    navigate("/register");
  };

  return (
    <section className="properties-section">
      <div className="properties-grid">
        {propertyList.map((property) => (
          <div className="property-card" key={property.id}>
            <div
              className="property-image"
              onClick={handleImageClick}
              style={{ cursor: "pointer" }}
            >
              <img src={property.image} alt={property.address} />
            </div>
            <div className="property-info">
              <h3>{property.price}</h3>
              <p className="details">
                {property.beds} &nbsp;&nbsp; {property.baths} &nbsp;&nbsp; {property.area}
              </p>
              <p className="address">{property.address}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Properties;
