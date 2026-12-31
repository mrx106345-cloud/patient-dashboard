import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

// Mock the api service to avoid network calls in tests
jest.mock('./services/api', () => ({
  fetchPatientData: jest.fn(),
}));

import { fetchPatientData } from './services/api';

const mockPatient = {
  id: 1,
  name: 'Jessica Taylor',
  date_of_birth: '1985-03-12',
  gender: 'Female',
  phone_number: '555-0123',
  email: 'jessica@example.com',
  emergency_contact: '555-0199',
  insurance_type: 'Private',
  profile_picture: 'https://example.com/photo.jpg',
  diagnosis_history: [
    { id: 1, name: 'Hypertension', date: '2023-01-15', description: 'High blood pressure', status: 'chronic' },
  ],
  blood_pressure: [
    { date: '2023-01-01', systolic_value: 130, diastolic_value: 85 },
  ],
  diagnostic_list: [
    { id: 1, name: 'Type 2 Diabetes', description: 'Elevated blood sugar', status: 'active' },
  ],
  lab_results: [
    { id: 1, test_name: 'Glucose', result: '95', unit: 'mg/dL', date: '2023-01-10' },
  ],
  vitals: {
    heart_rate: 72,
    temperature: 98.6,
    respiratory_rate: 16,
    oxygen_saturation: 98,
  },
};

describe('App', () => {
  beforeEach(() => {
    fetchPatientData.mockResolvedValue({ data: [mockPatient], usingMockData: false });
  });

  it('renders the dashboard with patient data', async () => {
    render(<App />);
    expect(screen.getByText('Loading patient data...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Jessica Taylor')).toBeInTheDocument();
    });

    expect(screen.getByText('Patient Profile')).toBeInTheDocument();
    expect(screen.getByText('Diagnosis History')).toBeInTheDocument();
    expect(screen.getByText('Blood Pressure')).toBeInTheDocument();
    expect(screen.getByText('Diagnostic List')).toBeInTheDocument();
    expect(screen.getByText('Lab Results')).toBeInTheDocument();
    expect(screen.getByText('Vitals')).toBeInTheDocument();
  });

  it('shows error when data fetch fails', async () => {
    fetchPatientData.mockRejectedValue(new Error('Network error'));
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText('Unable to load data')).toBeInTheDocument();
    });
  });
});
