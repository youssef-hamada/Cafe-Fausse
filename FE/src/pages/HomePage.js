import React from "react";
import NewsletterSignup from "../components/NewsletterSignup";

function HomePage() {
  return (
    <div className="main-content">
      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to Café Fausse</h1>
          <p>Experience Fine Dining at Its Finest</p>
        </div>
      </div>

      <div className="page-container">
        <div className="info-grid">
          <div className="info-card">
            <h3>📍 Location</h3>
            <p>1234 Culinary Ave, Suite 100</p>
            <p>Washington, DC 20002</p>
          </div>

          <div className="info-card">
            <h3>🕒 Hours</h3>
            <p>Monday-Saturday: 5:00PM - 11:00PM</p>
            <p>Sunday: 5:00PM - 9:00PM</p>
          </div>

          <div className="info-card">
            <h3>📞 Contact</h3>
            <p>Phone: (202) 555-4567</p>
            <p>Email: info@cafefausse.com</p>
          </div>
        </div>

        <div style={{ marginTop: "3rem" }}>
          <h2 style={{ textAlign: "center", marginBottom: "2rem" }}>
            Subscribe to Our Newsletter
          </h2>
          <NewsletterSignup />
        </div>
      </div>
    </div>
  );
}

export default HomePage;
