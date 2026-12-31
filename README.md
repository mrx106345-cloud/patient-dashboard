# Patient Dashboard

A complete single-page responsive patient dashboard built with React.js for the Coalition Technologies FED Skills Test.

## Features

- **Patient Profile**: Displays Jessica Taylor's personal information including name, date of birth, gender, contact details, and insurance information
- **Diagnosis History**: Shows patient's medical diagnosis history with dates and status
- **Blood Pressure Chart**: Interactive Chart.js visualization showing systolic and diastolic blood pressure trends
- **Diagnostic List**: Table displaying current diagnostic problems with descriptions and status
- **Lab Results**: Comprehensive lab results table with test names, values, units, and dates
- **Vitals**: Key vital signs including heart rate, temperature, respiratory rate, and oxygen saturation

## Tech Stack

- **React.js** (v18.2.0) - UI framework
- **Chart.js** (v4.4.0) - Blood pressure chart visualization
- **react-chartjs-2** (v5.2.0) - React wrapper for Chart.js
- **Axios** (v1.6.0) - HTTP client for API calls
- **Plain CSS** - Styling (no Tailwind or CSS frameworks)

## Project Structure

```
patient-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.js
│   │   ├── Sidebar.css
│   │   ├── Topbar.js
│   │   ├── Topbar.css
│   │   ├── PatientProfile.js
│   │   ├── PatientProfile.css
│   │   ├── DiagnosisHistory.js
│   │   ├── DiagnosisHistory.css
│   │   ├── BloodPressureChart.js
│   │   ├── BloodPressureChart.css
│   │   ├── DiagnosticList.js
│   │   ├── DiagnosticList.css
│   │   ├── LabResults.js
│   │   ├── LabResults.css
│   │   ├── Vitals.js
│   │   └── Vitals.css
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── index.css
│   │   └── App.css
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd project2
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

## API Integration

The dashboard fetches patient data from the Coalition Technologies Patient Data API:
- **Base URL**: `https://fedskillstest.coalitiontechnologies.workers.dev`
- **Authentication**: Basic Auth (credentials handled securely in api.js)
- **Patient Filter**: Only displays Jessica Taylor's data as required

## Component Details

### Sidebar
- Fixed navigation sidebar with menu items
- Collapses to icons on mobile devices
- User profile section at bottom

### Topbar
- Page title
- Search input (disabled as per requirements)
- Action buttons for notifications and settings

### Patient Profile Card
- Patient photo with fallback
- Personal information display
- Contact details
- Insurance information

### Diagnosis History
- List of past diagnoses
- Date and status for each diagnosis
- Color-coded status badges

### Blood Pressure Chart
- Line chart showing systolic and diastolic trends
- Interactive tooltips
- Responsive design
- Custom colors matching design specifications

### Diagnostic List
- Table format for diagnostic problems
- Status indicators
- Hover effects for better UX

### Lab Results
- Comprehensive table of lab tests
- Results with units
- Test dates

### Vitals
- Grid layout for vital signs
- Icon-based visual indicators
- Clear value displays

## Responsive Design

The dashboard is fully responsive with breakpoints for:
- **Desktop**: Full layout with all components visible
- **Tablet** (≤1200px): Adjusted grid layout
- **Mobile** (≤768px): Single column layout, collapsed sidebar

## Notes

- Search functionality is disabled as per requirements
- Dropdown functionality is not implemented as per requirements
- Settings interaction is not implemented as per requirements
- Sidebar ellipsis interaction is not implemented as per requirements
- Only Jessica Taylor's data is displayed from the API
- Data manipulation may be required to match design mockups exactly

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project was created for the Coalition Technologies FED Skills Test.
