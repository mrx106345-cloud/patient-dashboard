import React from 'react';
import './Topbar.css';

const Topbar = ({ patient }) => {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="page-title">Patients Overview</h1>
      </div>
      
      <div className="topbar-right">
        <div className="search-container">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            className="search-input" 
            placeholder="Search..."
            disabled
          />
        </div>
        
        <div className="topbar-actions">
          <button className="action-button">
            <span>🔔</span>
          </button>
          <button className="action-button">
            <span>⚙️</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
