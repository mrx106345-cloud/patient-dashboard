import React from 'react';
import './DiagnosticList.css';

const DiagnosticList = ({ diagnosticList }) => {
  if (!diagnosticList || diagnosticList.length === 0) {
    return (
      <div className="card diagnostic-list">
        <div className="card-header">
          <h2 className="card-title">Diagnostic List</h2>
        </div>
        <div className="card-body">
          <p className="no-data">No diagnostic list available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card diagnostic-list">
      <div className="card-header">
        <h2 className="card-title">Diagnostic List</h2>
      </div>
      <div className="card-body">
        <table className="diagnostic-table">
          <thead>
            <tr>
              <th>Problem/Diagnosis</th>
              <th>Description</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {diagnosticList.map((diagnostic, index) => (
              <tr key={diagnostic.id || index}>
                <td className="diagnostic-name">{diagnostic.name || diagnostic.problem}</td>
                <td className="diagnostic-description">{diagnostic.description || diagnostic.details}</td>
                <td className="diagnostic-status">
                  <span className={`status-badge ${diagnostic.status?.toLowerCase() || 'active'}`}>
                    {diagnostic.status || 'Active'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;
