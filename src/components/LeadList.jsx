// // components/LeadList.jsx
// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios"; // We'll use axios to call your API
// import "../styles/LeadList.css";

// const LeadList = () => {
//   const [leads, setLeads] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   const fetchLeads = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get("http://localhost:5000/api/leads"); // replace with your API URL
//       setLeads(response.data); // assuming your API returns an array of leads
//     } catch (err) {
//       setError("Failed to load leads");
//       console.error(err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchLeads();
//   }, []);

//   return (
//     <div className="lead-container">
//       <div className="lead-header">
//         <h2>Lead List</h2>
//         <button className="new-lead-btn" onClick={() => navigate("/leadform")}>
//           + New Lead
//         </button>
//       </div>

//       {loading ? (
//         <p>Loading leads...</p>
//       ) : error ? (
//         <p className="error">{error}</p>
//       ) : (
//         <table className="lead-table">
//           <thead>
//             <tr>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Source</th>
//               <th>Created Date</th>
//             </tr>
//           </thead>

//           <tbody>
//             {leads.length > 0 ? (
//               leads.map((lead, index) => (
//                 <tr key={index}>
//                   <td>{lead.name}</td>
//                   <td>{lead.email}</td>
//                   <td>{lead.source}</td>
//                   <td>
//                     {lead.createdAt
//                       ? new Date(lead.createdAt).toLocaleString()
//                       : "-"}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="4" className="no-data">
//                   No leads available
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default LeadList;
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // We'll use axios to call your API
import "../styles/LeadList.css";

const LeadList = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchLeads = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:5000/api/leads");
      setLeads(response.data); // your API returns array of leads
    } catch (err) {
      setError("Failed to load leads");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  return (
    <div className="lead-container">
      <div className="lead-header">
        <h2>Lead List</h2>
        <button className="new-lead-btn" onClick={() => navigate("/leadform")}>
          + New Lead
        </button>
      </div>

      {loading ? (
        <p>Loading leads...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : (
        <table className="lead-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Source</th>
              <th>Created Date</th>
            </tr>
          </thead>

          <tbody>
            {leads.length > 0 ? (
              leads.map((lead) => (
              <tr
  key={lead.id}
  onClick={() => navigate(`/leads/${lead.id}`)} // <-- "leads" matches router
  style={{ cursor: "pointer" }}
>

                  <td>{lead.name}</td>
                  <td>{lead.email}</td>
                  <td>{lead.source || "-"}</td>
                  <td>
                    {lead.created_at
                      ? new Date(lead.created_at).toLocaleString()
                      : "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="no-data">
                  No leads available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default LeadList;
