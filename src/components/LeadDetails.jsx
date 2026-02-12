import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/LeadDetail.css";

const LeadDetail = () => {
  const { id } = useParams(); // lead id from URL
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLead = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/api/leads/${id}`);
        setLead(response.data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch lead");
      } finally {
        setLoading(false);
      }
    };

    fetchLead();
  }, [id]);

  if (loading) return <div className="lead-detail-container">Loading...</div>;
  if (error) return <div className="lead-detail-container">{error}</div>;

  return (
    <div className="lead-detail-container">
      <div className="lead-card">
        <h2 className="lead-card-title">Lead Details</h2>
        <div className="lead-card-content">
          <p><strong>Name:</strong> {lead.name}</p>
          <p><strong>Email:</strong> {lead.email}</p>
          <p><strong>Phone:</strong> {lead.phone || "-"}</p>
          <p><strong>Company:</strong> {lead.company || "-"}</p>
          <p><strong>Message:</strong> {lead.message || "-"}</p>
          <p><strong>Source:</strong> {lead.source || "-"}</p>
          <p><strong>Created At:</strong> {new Date(lead.created_at).toLocaleString()}</p>
        </div>
        <button className="back-btn" onClick={() => navigate("/leads")}>
          Back to List
        </button>
      </div>
    </div>
  );
};

export default LeadDetail;
