import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo-icon">🏥</div>
        <span className="logo-text">MediCare</span>
      </div>
      
      <nav className="sidebar-nav">
        <button className="nav-item active">
          <span className="nav-icon">🏠</span>
          <span className="nav-text">Overview</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">📊</span>
          <span className="nav-text">Analytics</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">📅</span>
          <span className="nav-text">Schedule</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">💊</span>
          <span className="nav-text">Medication</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">📋</span>
          <span className="nav-text">Reports</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">👥</span>
          <span className="nav-text">Patients</span>
        </button>
        <button className="nav-item">
          <span className="nav-icon">⚙️</span>
          <span className="nav-text">Settings</span>
        </button>
      </nav>

      <div className="sidebar-footer">
        <div className="user-info">
          <div className="user-avatar">JD</div>
          <div className="user-details">
            <span className="user-name">Dr. John Doe</span>
            <span className="user-role">General Practitioner</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
