import "./About.css";

const About = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Image */}
        <div className="about-image">
          <img src="/assets/com.jpg" alt="Real Estate Company"/>
        </div>

        {/* Right Content */}
        <div className="about-content">
          <h2>
            We Are The Best <br />
            <span>RealEstate Company</span>
          </h2>
          <p className="about-subtitle">
            NextGen Ventures is a forward-thinking investment firm focused on empowering innovative startups and emerging entrepreneurs.
          </p>
          <p className="about-description">
            Our mission is to support visionary ideas and transform them into impactful ventures that redefine industries.
          </p>

          <ul className="about-list">
            <li>✔️ Investing in innovative and future-ready startups.</li>
            <li>✔️ Empowering entrepreneurs with resources and mentorship</li>
            <li>✔️ Driving growth through technology and strategic partnerships.</li>
          </ul>

          <button className="learn-more-btn">Learn More</button>
        </div>
      </div>
    </section>
  );
};

export default About;
