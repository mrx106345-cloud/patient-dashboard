import React, { useRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import './BloodPressureChart.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const BloodPressureChart = ({ bloodPressureData }) => {
  const chartRef = useRef(null);

  if (!bloodPressureData || bloodPressureData.length === 0) {
    return (
      <div className="card blood-pressure-chart">
        <div className="card-header">
          <h2 className="card-title">Blood Pressure</h2>
        </div>
        <div className="card-body">
          <p className="no-data">No blood pressure data available</p>
        </div>
      </div>
    );
  }

  // Extract data from blood pressure array
  const labels = bloodPressureData.map(bp => bp.date || bp.measurement_date);
  const systolicData = bloodPressureData.map(bp => bp.systolic_value || bp.systolic);
  const diastolicData = bloodPressureData.map(bp => bp.diastolic_value || bp.diastolic);

  // Compute dynamic y-axis range with padding so no readings are clipped
  const allValues = [...systolicData, ...diastolicData].filter(v => v != null);
  let yMin = 60;
  let yMax = 180;
  if (allValues.length > 0) {
    const dataMin = Math.min(...allValues);
    const dataMax = Math.max(...allValues);
    const yPadding = 10;
    yMin = Math.floor((dataMin - yPadding) / 10) * 10;
    yMax = Math.ceil((dataMax + yPadding) / 10) * 10;
  }

  const data = {
    labels: labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#E66FD2',
        backgroundColor: 'rgba(230, 111, 210, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#E66FD2',
        pointBorderColor: '#E66FD2',
        pointRadius: 4,
        pointHoverRadius: 6,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#8C6FE6',
        backgroundColor: 'rgba(140, 111, 230, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#8C6FE6',
        pointBorderColor: '#8C6FE6',
        pointRadius: 4,
        pointHoverRadius: 6,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: 'Manrope, sans-serif'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: {
          size: 14,
          family: 'Manrope, sans-serif'
        },
        bodyFont: {
          size: 12,
          family: 'Manrope, sans-serif'
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11,
            family: 'Manrope, sans-serif'
          }
        }
      },
      y: {
        beginAtZero: false,
        min: yMin,
        max: yMax,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
        ticks: {
          font: {
            size: 11,
            family: 'Manrope, sans-serif'
          }
        }
      }
    }
  };

  return (
    <div className="card blood-pressure-chart">
      <div className="card-header">
        <h2 className="card-title">Blood Pressure</h2>
      </div>
      <div className="card-body">
        <div className="chart-container">
          <Line ref={chartRef} data={data} options={options} />
        </div>
      </div>
    </div>
  );
};

export default BloodPressureChart;
