import React from 'react';
import './PatientProfile.css';

const PatientProfile = ({ patient }) => {
  if (!patient) return null;

  return (
    <div className="card patient-profile">
      <div className="card-header">
        <h2 className="card-title">Patient Profile</h2>
      </div>
      <div className="card-body">
        <div className="profile-header">
          <div className="profile-image">
            <img 
              src={patient.profile_picture || 'https://via.placeholder.com/100'} 
              alt={patient.name}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/100?text=JT';
              }}
            />
          </div>
          <div className="profile-info">
            <h3 className="patient-name">{patient.name}</h3>
            <p className="patient-details">
              <span className="detail-item">
                <span className="detail-label">Date of Birth:</span>
                <span className="detail-value">{patient.date_of_birth}</span>
              </span>
              <span className="detail-item">
                <span className="detail-label">Gender:</span>
                <span className="detail-value">{patient.gender}</span>
              </span>
              <span className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{patient.phone_number}</span>
              </span>
              <span className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{patient.email}</span>
              </span>
              <span className="detail-item">
                <span className="detail-label">Emergency Contact:</span>
                <span className="detail-value">{patient.emergency_contact}</span>
              </span>
              <span className="detail-item">
                <span className="detail-label">Insurance Type:</span>
                <span className="detail-value">{patient.insurance_type}</span>
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientProfile;
