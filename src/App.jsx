import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import LeadForm from './components/LeadForm';
import LeadList from './components/LeadList';
import LeadDetail from './components/LeadDetails';

function App() {
  return (
    <Router>
      <div style={{ minHeight: "100vh" }}>
        <Routes>
          {/* Dashboard - full width */}
          <Route path="/" element={<Dashboard />} />

          {/* Pages with sidebar */}
            <Route path="/leadform" element={<LeadForm />} />
            <Route path="/leadlist" element={<LeadList />} />
            <Route path="/leads/:id" element={<LeadDetail />} />

          {/* Default → Dashboard */}
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
