// src/components/Header.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const Header = ({ title }) => {
  return (
    <header className="header">
      <div className="header-container">
        
        <h1 className="header-title">{title}</h1>

        {/* Lead Module Button */}
        <Link to="/leadlist" className="lead-btn">
          Lead Module
        </Link>

      </div>
    </header>
  );
};

export default Header;
