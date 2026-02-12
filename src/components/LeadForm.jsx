import React, { useState } from "react";
import "../styles/LeadForm.css";

const LeadForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    source: "Website",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      setError("Name and Email are required.");
      return;
    }

    setError("");
    setSuccess("");

    try {
      // 1️⃣ Send lead to your backend
      const response = await fetch("http://localhost:5000/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to create lead");
      }

      const data = await response.json();

      // 2️⃣ Send lead data to webhook
      try {
        await fetch(
          "https://webhook.site/2bf6b3e7-ed38-4c3b-a19b-32edffb0fbfc",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              leadId: data.id || null,
              name: formData.name,
              email: formData.email,
              phone: formData.phone,
              company: formData.company,
              message: formData.message,
              source: formData.source,
              createdAt: new Date().toISOString(),
            }),
          }
        );
        console.log("Webhook sent successfully!");
      } catch (webhookError) {
        console.error("Webhook error:", webhookError);
      }

      setSuccess("Lead submitted successfully!");

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        source: "Website",
      });
    } catch (error) {
      console.error("Error:", error);
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="page-wrapper">
      <div className="form-header">
        <h1>Create Lead</h1>
        <p>Add a new lead</p>
      </div>

      <div className="form-card">
        <h2 className="section-title">Lead Information</h2>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              placeholder="Enter Name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter Phone"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Company</label>
            <input
              type="text"
              name="company"
              placeholder="Enter Company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Message</label>
            <textarea
              name="message"
              placeholder="Enter Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Source</label>
            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
            >
              <option value="Website">Website</option>
              <option value="Instagram">Instagram</option>
              <option value="Referral">Referral</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {error && <div className="error-message full-width">{error}</div>}
          {success && (
            <div className="success-message full-width">{success}</div>
          )}

          <div className="full-width">
            <button type="submit" className="submit-btn">
              Submit Lead
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
