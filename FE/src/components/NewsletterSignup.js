import React, { useState } from "react";
import axios from "axios";

function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setMessageType("error");
      setMessage("Please enter a valid email address");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/newsletter",
        { email },
      );

      if (response.data.success) {
        setMessageType("success");
        setMessage(response.data.message);
        setEmail("");
      } else {
        setMessageType("error");
        setMessage(response.data.error || "Subscription failed");
      }
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.error || "Failed to subscribe. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="newsletter-form">
      {message && <div className={`${messageType}-message`}>{message}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "0.75rem", fontSize: "1rem" }}
          />
        </div>
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Subscribing..." : "Subscribe to Newsletter"}
        </button>
      </form>
    </div>
  );
}

export default NewsletterSignup;
