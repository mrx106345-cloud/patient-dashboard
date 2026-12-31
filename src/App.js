import React, { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import PatientProfile from './components/PatientProfile';
import DiagnosisHistory from './components/DiagnosisHistory';
import BloodPressureChart from './components/BloodPressureChart';
import DiagnosticList from './components/DiagnosticList';
import LabResults from './components/LabResults';
import Vitals from './components/Vitals';
import { fetchPatientData } from './services/api';
import ErrorBoundary from './components/ErrorBoundary';
import './styles/App.css';

function App() {
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingMockData, setUsingMockData] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      try {
        const result = await fetchPatientData();
        const data = result.data;
        setUsingMockData(result.usingMockData);
        const jessicaData = data.find(patient =>
          patient.name.toLowerCase().includes('jessica taylor')
        );
        setPatientData(jessicaData || data[0]);
        setLoading(false);
      } catch (err) {
        setError('Failed to load patient data');
        setLoading(false);
      }
    };

    loadData();
  }, []);

  if (loading) return (
    <div className="loading">
      <div className="spinner"></div>
      <p>Loading patient data...</p>
    </div>
  );
  if (error) return (
    <div className="error">
      <h2>Unable to load data</h2>
      <p>{error}</p>
      <button className="retry-button" onClick={() => window.location.reload()}>
        Retry
      </button>
    </div>
  );
  if (!patientData) return (
    <div className="error">
      <h2>No patient data found</h2>
      <p>Jessica Taylor's data could not be loaded.</p>
      <button className="retry-button" onClick={() => window.location.reload()}>
        Retry
      </button>
    </div>
  );

  return (
    <div className="app">
      {usingMockData && (
        <div className="mock-banner">
          <span className="mock-icon">⚠️</span>
          <span className="mock-text">
            API credentials invalid — displaying sample data for Jessica Taylor
          </span>
        </div>
      )}
      <ErrorBoundary>
        <Sidebar />
        <div className="main-content">
          <Topbar patient={patientData} />
          <div className="dashboard-content">
            <div className="dashboard-grid">
              <PatientProfile patient={patientData} />
              <DiagnosisHistory diagnosisHistory={patientData.diagnosis_history} />
              <BloodPressureChart bloodPressureData={patientData.blood_pressure} />
              <DiagnosticList diagnosticList={patientData.diagnostic_list} />
              <LabResults labResults={patientData.lab_results} />
              <Vitals vitals={patientData.vitals} />
            </div>
          </div>
        </div>
      </ErrorBoundary>
    </div>
  );
}

export default App;