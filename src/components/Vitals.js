import React from 'react';
import './Vitals.css';

const Vitals = ({ vitals }) => {
  if (!vitals) {
    return (
      <div className="card vitals">
        <div className="card-header">
          <h2 className="card-title">Vitals</h2>
        </div>
        <div className="card-body">
          <p className="no-data">No vitals available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card vitals">
      <div className="card-header">
        <h2 className="card-title">Vitals</h2>
      </div>
      <div className="card-body">
        <div className="vitals-grid">
          <div className="vital-item">
            <div className="vital-icon">❤️</div>
            <div className="vital-info">
              <span className="vital-label">Heart Rate</span>
              <span className="vital-value">{vitals.heart_rate || 'N/A'} bpm</span>
            </div>
          </div>
          <div className="vital-item">
            <div className="vital-icon">🌡️</div>
            <div className="vital-info">
              <span className="vital-label">Temperature</span>
              <span className="vital-value">{vitals.temperature || 'N/A'}°F</span>
            </div>
          </div>
          <div className="vital-item">
            <div className="vital-icon">💨</div>
            <div className="vital-info">
              <span className="vital-label">Respiratory Rate</span>
              <span className="vital-value">{vitals.respiratory_rate || 'N/A'} bpm</span>
            </div>
          </div>
          <div className="vital-item">
            <div className="vital-icon">💧</div>
            <div className="vital-info">
              <span className="vital-label">Oxygen Saturation</span>
              <span className="vital-value">{vitals.oxygen_saturation || 'N/A'}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vitals;
