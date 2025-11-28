import React from "react";

const Home = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('/assets/real.jpg')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <div className="hero-content">
        <h1>Investment Building the Future</h1>
        <p>
          Creating a future of possibilities through innovation, trust, and
          purpose-driven investments.
        </p>
      </div>
    </section>
  );
};

export default Home;
