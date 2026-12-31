import React from 'react';
import './DiagnosisHistory.css';

const DiagnosisHistory = ({ diagnosisHistory }) => {
  if (!diagnosisHistory || diagnosisHistory.length === 0) {
    return (
      <div className="card diagnosis-history">
        <div className="card-header">
          <h2 className="card-title">Diagnosis History</h2>
        </div>
        <div className="card-body">
          <p className="no-data">No diagnosis history available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card diagnosis-history">
      <div className="card-header">
        <h2 className="card-title">Diagnosis History</h2>
      </div>
      <div className="card-body">
        <div className="diagnosis-list">
          {diagnosisHistory.map((diagnosis, index) => (
            <div key={diagnosis.id || index} className="diagnosis-item">
              <div className="diagnosis-header">
                <span className="diagnosis-name">{diagnosis.name || diagnosis.diagnosis}</span>
                <span className="diagnosis-date">{diagnosis.date || diagnosis.diagnosis_date}</span>
              </div>
              <p className="diagnosis-description">{diagnosis.description || diagnosis.details}</p>
              <div className="diagnosis-status">
                <span className={`status-badge ${diagnosis.status?.toLowerCase() || 'active'}`}>
                  {diagnosis.status || 'Active'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiagnosisHistory;
