import React from "react";

function AboutUsPage() {
  return (
    <div className="page-container">
      <h1 className="page-title">About Café Fausse</h1>

      <div style={{ marginBottom: "3rem" }}>
        <h2>Our Story</h2>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", marginTop: "1rem" }}>
          Founded in 2010 by Chef Antonio Rossi and restaurateur Maria Lopez,
          Café Fausse blends traditional Italian flavors with modern culinary
          innovation. Our mission is to provide an unforgettable dining
          experience that reflects both quality and creativity.
        </p>
        <p style={{ fontSize: "1.1rem", lineHeight: "1.8", marginTop: "1rem" }}>
          Located in the heart of Washington, DC, we've been serving the
          community with passion and dedication for over a decade. Our
          commitment to using locally sourced ingredients and authentic recipes
          has made us a beloved destination for fine dining enthusiasts.
        </p>
      </div>

      <div className="info-grid" style={{ marginBottom: "3rem" }}>
        <div className="info-card">
          <h3>Chef Antonio Rossi</h3>
          <p style={{ marginTop: "1rem" }}>
            Born in Tuscany, Italy, Chef Antonio brings generations of culinary
            tradition to every dish. His innovative approach to classic Italian
            cuisine has earned him numerous accolades and a loyal following.
          </p>
        </div>

        <div className="info-card">
          <h3>Maria Lopez</h3>
          <p style={{ marginTop: "1rem" }}>
            With over 20 years of experience in restaurant management, Maria
            ensures that every guest receives exceptional service. Her vision
            and leadership have been instrumental in Café Fausse's success.
          </p>
        </div>

        <div className="info-card">
          <h3>Our Commitment</h3>
          <p style={{ marginTop: "1rem" }}>
            We're committed to sustainability, sourcing ingredients from local
            farmers and producers. Every dish is crafted with care, ensuring an
            unforgettable dining experience.
          </p>
        </div>
      </div>

      <div className="awards-section">
        <h2 style={{ textAlign: "center" }}>Our Philosophy</h2>
        <p
          style={{
            textAlign: "center",
            maxWidth: "800px",
            margin: "1rem auto",
            fontSize: "1.1rem",
            lineHeight: "1.8",
          }}
        >
          At Café Fausse, we believe that dining is more than just eating—it's
          an experience. From the moment you walk through our doors, we strive
          to create memories that will last a lifetime through exceptional food,
          warm hospitality, and an inviting atmosphere.
        </p>
      </div>
    </div>
  );
}

export default AboutUsPage;
