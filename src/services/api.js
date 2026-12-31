import axios from 'axios';
import { mockPatient } from '../mockData';

// API Configuration
const API_BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
const USERNAME = 'coalition';
const PASSWORD = 'skills';

// Create axios instance with Basic Auth
const api = axios.create({
  baseURL: API_BASE_URL,
  auth: {
    username: USERNAME,
    password: PASSWORD
  },
  headers: {
    'Content-Type': 'application/json'
  }
});

export const fetchPatientData = async (retries = 3, delay = 1000) => {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await api.get('/api/patients');
      return { data: response.data, usingMockData: false };
    } catch (error) {
      lastError = error;
      // If 401 Unauthorized, credentials are wrong — stop retrying and use mock data
      if (error.response && error.response.status === 401) {
        console.warn('API returned 401 Unauthorized. Falling back to mock data.');
        return { data: [mockPatient], usingMockData: true };
      }
      // If not the last attempt, wait before retrying
      if (attempt < retries) {
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  // All retries exhausted — fall back to mock data
  console.warn('API request failed after retries. Falling back to mock data.', lastError?.message);
  return { data: [mockPatient], usingMockData: true };
};
