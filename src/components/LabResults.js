import React from 'react';
import './LabResults.css';

const LabResults = ({ labResults }) => {
  if (!labResults || labResults.length === 0) {
    return (
      <div className="card lab-results">
        <div className="card-header">
          <h2 className="card-title">Lab Results</h2>
        </div>
        <div className="card-body">
          <p className="no-data">No lab results available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card lab-results">
      <div className="card-header">
        <h2 className="card-title">Lab Results</h2>
      </div>
      <div className="card-body">
        <table className="lab-results-table">
          <thead>
            <tr>
              <th>Test Name</th>
              <th>Result</th>
              <th>Unit</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {labResults.map((result, index) => (
              <tr key={result.id || index}>
                <td className="test-name">{result.test_name || result.name}</td>
                <td className="test-result">{result.result || result.value}</td>
                <td className="test-unit">{result.unit || ''}</td>
                <td className="test-date">{result.date || result.test_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LabResults;
