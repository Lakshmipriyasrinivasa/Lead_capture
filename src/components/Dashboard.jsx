import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import "./Dashboard.css";

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell,
} from "recharts";

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [leadSources, setLeadSources] = useState([]);
  const [totalLeads, setTotalLeads] = useState(0);
  const [selectedSource, setSelectedSource] = useState("All");

  // Fetch leads from backend
  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/leads");
        const data = await response.json();

        // Sort leads by created_at descending (most recent first)
        const sortedLeads = data.sort(
          (a, b) => new Date(b.created_at) - new Date(a.created_at)
        );

        setLeads(sortedLeads);

        // Calculate lead sources dynamically
        const sourceCounts = {};
        data.forEach((lead) => {
          const src = lead.source || "Other";
          sourceCounts[src] = (sourceCounts[src] || 0) + 1;
        });

        const sourcesArray = Object.entries(sourceCounts).map(([name, count], idx) => ({
          name,
          count,
          color: ["#6366f1", "#a855f7", "#ec4899", "#f97316", "#10b981"][idx % 5],
        }));

        setLeadSources(sourcesArray);
        setTotalLeads(data.length);
      } catch (error) {
        console.error("Error fetching leads:", error);
      }
    };

    fetchLeads();
  }, []);

  // Filter leads by selected source
  const filteredLeads = selectedSource === "All"
    ? leads
    : leads.filter((lead) => lead.source === selectedSource);

  // Take only the 5 most recent leads
  const recentLeads = filteredLeads.slice(0, 5);

  const barData = leadSources.map((source) => ({
    name: source.name,
    Leads: source.count,
  }));

  const COLORS = leadSources.map((s) => s.color);

  return (
    <div className="dashboard-wrapper">
      <Header title="Leads Dashboard" />

      <main className="dashboard-main">
        {/* Source filter card */}
        <div className="top-card">
          <label>Select Source:</label>
          <select
            value={selectedSource}
            onChange={(e) => setSelectedSource(e.target.value)}
          >
            <option value="All">All</option>
            {["Website", "Instagram", "Referral", "Other"].map((src) => (
              <option key={src} value={src}>{src}</option>
            ))}
          </select>
        </div>

        {/* Total Leads */}
        <div className="stat-card">
          <h2>Total Leads</h2>
          <p className="stat-number">{totalLeads}</p>
        </div>

        {/* Charts */}
        <div className="charts-grid">
          <div className="chart-card">
            <h2>Lead Sources</h2>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leadSources}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius="80%"
                    label
                    paddingAngle={2}
                  >
                    {leadSources.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend verticalAlign="bottom" height={40} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <h2>Leads by Source</h2>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={barData}
                  margin={{ top: 20, right: 20, left: -10, bottom: 70 }}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Leads" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Tables Row */}
        <div className="tables-row">
          {/* Recent Leads Table */}
          <div className="table-card">
            <h3>Recent Leads {selectedSource !== "All" && `- ${selectedSource}`}</h3>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Source</th>
                    <th>Created At</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.length === 0 ? (
                    <tr>
                      <td colSpan="4" style={{ textAlign: "center" }}>No leads found</td>
                    </tr>
                  ) : (
                    recentLeads.map((lead) => (
                      <tr key={lead.id}>
                        <td>{lead.name}</td>
                        <td>{lead.email}</td>
                        <td>{lead.source}</td>
                        <td>{new Date(lead.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lead Sources Breakdown Table */}
          <div className="table-card">
            <h3>Lead Sources Breakdown</h3>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Source</th>
                    <th>Leads</th>
                    <th>Percentage</th>
                  </tr>
                </thead>
                <tbody>
                  {leadSources.map((source, i) => (
                    <tr key={i}>
                      <td>{source.name}</td>
                      <td>{source.count}</td>
                      <td>{totalLeads > 0 ? ((source.count / totalLeads) * 100).toFixed(1) : 0}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
