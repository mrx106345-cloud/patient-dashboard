/**
 * Mock patient data for Jessica Taylor.
 * Used as fallback when the API is unreachable or returns 401 Unauthorized.
 */
export const mockPatient = {
  id: 1,
  name: 'Jessica Taylor',
  date_of_birth: '1985-03-12',
  gender: 'Female',
  phone_number: '+1 (555) 123-4567',
  email: 'jessica.taylor@example.com',
  emergency_contact: '+1 (555) 987-6543',
  insurance_type: 'Private PPO',
  profile_picture: 'https://via.placeholder.com/150?text=JT',
  diagnosis_history: [
    { id: 1, name: 'Hypertension', date: '2023-01-15', description: 'High blood pressure diagnosed during routine checkup', status: 'chronic' },
    { id: 2, name: 'Type 2 Diabetes', date: '2022-06-20', description: 'Elevated blood sugar levels', status: 'active' },
    { id: 3, name: 'Seasonal Allergies', date: '2021-09-10', description: 'Pollen and dust allergies', status: 'resolved' },
  ],
  blood_pressure: [
    { date: '2024-01-01', systolic_value: 130, diastolic_value: 85 },
    { date: '2024-02-01', systolic_value: 128, diastolic_value: 82 },
    { date: '2024-03-01', systolic_value: 135, diastolic_value: 88 },
    { date: '2024-04-01', systolic_value: 132, diastolic_value: 84 },
    { date: '2024-05-01', systolic_value: 129, diastolic_value: 83 },
    { date: '2024-06-01', systolic_value: 131, diastolic_value: 86 },
  ],
  diagnostic_list: [
    { id: 1, name: 'Hypertension', description: 'Blood pressure consistently above 130/80', status: 'chronic' },
    { id: 2, name: 'Type 2 Diabetes', description: 'HbA1c level of 7.2%', status: 'active' },
    { id: 3, name: 'Vitamin D Deficiency', description: 'Low vitamin D levels', status: 'pending' },
  ],
  lab_results: [
    { id: 1, test_name: 'Glucose', result: '95', unit: 'mg/dL', date: '2024-01-10' },
    { id: 2, test_name: 'HbA1c', result: '7.2', unit: '%', date: '2024-01-10' },
    { id: 3, test_name: 'Cholesterol', result: '189', unit: 'mg/dL', date: '2024-01-10' },
    { id: 4, test_name: 'Creatinine', result: '0.9', unit: 'mg/dL', date: '2024-01-10' },
  ],
  vitals: {
    heart_rate: 72,
    temperature: 98.6,
    respiratory_rate: 16,
    oxygen_saturation: 98,
  },
};
