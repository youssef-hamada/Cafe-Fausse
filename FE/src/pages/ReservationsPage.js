import React, { useState } from "react";
import axios from "axios";

function ReservationsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "",
    time_slot: "",
    newsletter: false,
  });

  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    console.log(value);
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await axios.post(
        "http://localhost:5000/api/reservations",
        formData,
      );

      if (response.data.success) {
        setMessageType("success");
        setMessage(response.data.message);
        setFormData({
          name: "",
          email: "",
          phone: "",
          guests: "",
          time_slot: "",
          newsletter: false,
        });
      } else {
        setMessageType("error");
        setMessage(response.data.message);
      }
    } catch (error) {
      setMessageType("error");
      setMessage(
        error.response?.data?.error ||
          "Failed to make reservation. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  // Generate time slots (next 7 days, every hour from 5 PM to 10 PM)
  const getTimeSlots = () => {
    const slots = [];
    const today = new Date();

    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const dayOfWeek = date.getDay();
      const isSunday = dayOfWeek === 0;
      const maxHour = isSunday ? 21 : 22; // 9 PM Sunday, 10 PM other days

      for (let hour = 17; hour <= maxHour; hour++) {
        const slotDate = new Date(date);
        slotDate.setHours(hour, 0, 0);

        // Don't include past times for today
        if (i === 0 && slotDate < new Date()) continue;

        slots.push({
          value: slotDate.toISOString(),
          label: slotDate.toLocaleString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }),
        });
      }
    }

    return slots;
  };

  return (
    <div className="page-container">
      <h1 className="page-title">Make a Reservation</h1>

      <form onSubmit={handleSubmit} className="reservation-form">
        {message && <div className={`${messageType}-message`}>{message}</div>}

        <div className="form-group">
          <label htmlFor="name">Full Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number (Optional)</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="guests">Number of Guests *</label>
          <select
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            required
          >
            <option value="">Select number of guests</option>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
              <option key={num} value={num}>
                {num} {num === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="time_slot">Date & Time *</label>
          <select
            id="time_slot"
            name="time_slot"
            value={formData.time_slot}
            onChange={handleChange}
            required
          >
            {getTimeSlots().map((slot, index) => (
              <option key={index} value={slot.value}>
                {slot.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              name="newsletter"
              checked={formData.newsletter}
              onChange={handleChange}
            />
            Subscribe to our newsletter
          </label>
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Processing..." : "Make Reservation"}
        </button>
      </form>
    </div>
  );
}

export default ReservationsPage;
