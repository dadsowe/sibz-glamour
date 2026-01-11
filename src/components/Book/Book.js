import React, { useState } from "react";
import "./Book.css";
import makeup1 from "../../Assets/saloonIMG/makeup1.jpg"

export default function Book() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Booking submitted successfully!");
  }

  return (
    <div className="booking-page"
    style={{
        backgroundImage: `url(${makeup1})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
      }}>
      <div className="booking-card">
        <h2 className="booking-title">Book an Appointment</h2>

        <form onSubmit={handleSubmit} className="booking-form">

          {/* Name */}
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          {/* Phone */}
          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />

          {/* Service */}
          <label>Select Service</label>
          <select
            name="service"
            value={formData.service}
            onChange={handleChange}
            required
          >
            <option value="">Choose a service</option>
            <option value="Hair Styling">Hair Styling</option>
            <option value="Braids">Braids</option>
            <option value="Makeup">Makeup</option>
            <option value="Nails">Nails</option>
            <option value="Pedicure">Pedicure</option>
          </select>

          {/* Date */}
          <label>Choose Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          {/* Time */}
          <label>Choose Time</label>
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            required
          />

          {/* Notes */}
          <label>Notes (optional)</label>
          <textarea
            name="notes"
            placeholder="Add any extra details..."
            value={formData.notes}
            onChange={handleChange}
          ></textarea>

          {/* Submit */}
          <button type="submit" className="submit-btn">
            Book Now
          </button>
        </form>
      </div>
    </div>
  );
}
