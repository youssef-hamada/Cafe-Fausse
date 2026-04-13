import React, { useState } from "react";

function GalleryPage() {
  const [lightboxImage, setLightboxImage] = useState(null);

  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600",
      title: "Elegant Dining Room",
    },
    {
      src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600",
      title: "Signature Dish",
    },
    {
      src: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=600",
      title: "Wine Selection",
    },
    {
      src: "https://images.unsplash.com/photo-1428515613728-6b4607e44363?w=600",
      title: "Chef at Work",
    },
    {
      src: "https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?w=600",
      title: "Cozy Ambiance",
    },
    {
      src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600",
      title: "Special Event",
    },
  ];

  const awards = [
    {
      title: "Culinary Excellence Award",
      year: "2022",
      description: "Recognized for outstanding culinary achievements",
    },
    {
      title: "Restaurant of the Year",
      year: "2023",
      description: "Voted best fine dining establishment",
    },
    {
      title: "Best Fine Dining Experience",
      year: "2023",
      description: "Foodie Magazine's top choice",
    },
  ];

  const reviews = [
    {
      text: "Exceptional ambiance and unforgettable flavors.",
      author: "Gourmet Review",
      rating: 5,
    },
    {
      text: "A must-visit restaurant for food enthusiasts.",
      author: "The Daily Bite",
      rating: 5,
    },
    {
      text: "The best Italian food outside of Italy!",
      author: "DC Food Lover",
      rating: 5,
    },
  ];

  return (
    <div className="page-container">
      <h1 className="page-title">Gallery</h1>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="gallery-item"
            onClick={() => setLightboxImage(image.src)}
          >
            <img src={image.src} alt={image.title} />
          </div>
        ))}
      </div>

      {lightboxImage && (
        <div className="lightbox" onClick={() => setLightboxImage(null)}>
          <img src={lightboxImage} alt="Enlarged view" />
        </div>
      )}

      <div className="awards-section">
        <h2 style={{ textAlign: "center" }}>Awards & Recognition</h2>
        <div className="awards-list">
          {awards.map((award, index) => (
            <div key={index} className="award-item">
              <h3>{award.title}</h3>
              <p>{award.year}</p>
              <p>{award.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="reviews-section">
        <h2 style={{ textAlign: "center" }}>Customer Reviews</h2>
        <div className="reviews-list">
          {reviews.map((review, index) => (
            <div key={index} className="review-item">
              <p style={{ fontSize: "1.1rem", fontStyle: "italic" }}>
                "{review.text}"
              </p>
              <p style={{ marginTop: "1rem", fontWeight: "bold" }}>
                - {review.author}
              </p>
              <p style={{ color: "#d4a574" }}>{"★".repeat(review.rating)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default GalleryPage;
