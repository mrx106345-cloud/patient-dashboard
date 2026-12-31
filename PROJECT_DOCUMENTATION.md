# Project Documentation — Patient Dashboard (project2)

> **Generated:** 2026-12-31 (updated after repository setup)  
> **Workspace / project folder:** `D:\tmp\TEST\TEST1\TEST2\TEST3\TEST3\TEST4\TEST 5\TEST 5\tast\tast\project2`  
> **Git repository:** Yes (initialized locally)  
> **Git remote (origin):** `https://github.com/mrx106345-cloud/patient-dashboard.git`  
> **Default branch (local):** `main` (configured)

This document is a comprehensive, file-by-file and behavior-by-behavior reference for the current state of this project. It is based on direct inspection of the project source, configuration, build artifacts, and installed dependency folders present in the workspace.

---

## 1. Project Overview

- **Project name (package.json):** `patient-dashboard`
- **Version:** `1.0.0`
- **Package description:** "Patient Dashboard for Coalition Technologies FED Skills Test"
- **Privacy:** `private: true`
- **Application type:** Single-page React dashboard (CRA-style structure using `react-scripts`)
- **Primary purpose:** Display a patient dashboard focused on **Jessica Taylor**'s data, including profile, diagnosis history, blood pressure chart, diagnostic list, lab results, and vitals.
- **Data source strategy:** Attempts to fetch live patient data from Coalition Technologies API; falls back to local mock data on 401 Unauthorized or after retry exhaustion/network failure.

### What the UI shows
1. Fixed left sidebar (brand + navigation + doctor/user card)
2. Top bar (page title, disabled search, notification/settings buttons)
3. Dashboard grid with 6 cards:
   - Patient Profile
   - Diagnosis History
   - Blood Pressure chart
   - Diagnostic List
   - Lab Results
   - Vitals
4. Loading state (spinner + text)
5. Error state (retry button reloads page)
6. "No patient data found" state (retry button reloads page)
7. Mock-data warning banner when fallback data is used

---

## 2. Tech Stack & Dependencies

### Runtime dependencies (`package.json > dependencies`)
| Package | Version | Purpose in project |
|---|---:|---|
| `axios` | `^1.6.0` | HTTP client for API requests (`src/services/api.js`) |
| `chart.js` | `^4.4.0` | Chart rendering engine used by blood pressure chart |
| `react` | `^18.2.0` | UI library |
| `react-chartjs-2` | `^5.2.0` | React wrapper for Chart.js (`Line` component) |
| `react-dom` | `^18.2.0` | DOM rendering (`createRoot`) |
| `react-scripts` | `5.0.1` | CRA build/test/start tooling |

### Dev dependencies (`package.json > devDependencies`)
| Package | Version | Purpose |
|---|---:|---|
| `@testing-library/jest-dom` | `^8.0.0` | DOM matchers for tests (imported in `App.test.js`) |
| `@testing-library/react` | `^16.3.3` | React component testing utilities |

### Styling / fonts
- **Plain CSS** (no Tailwind/CSS framework). Each component has its own CSS file; global styles in `src/styles/index.css` and `src/styles/App.css`.
- **Font family used in CSS:** `'Manrope'` is referenced as primary font in `src/styles/index.css` and chart options in `BloodPressureChart.js`.
- **No font import/link** is present in `public/index.html` or source files; Manrope will only render if available on the system or injected externally. Fallback system fonts are configured.

### Browser support targets (`package.json > browserslist`)
- **Production:** `>0.2%`, `not dead`, `not op_mini all`
- **Development:** `last 1 chrome version`, `last 1 firefox version`, `last 1 safari version`

### ESLint config (`package.json > eslintConfig`)
- Extends: `react-app`

---

## 3. NPM Scripts

Defined in `package.json`:

| Script | Command | Notes |
|---|---|---|
| `start` | `react-scripts start` | Starts development server (default CRA port 3000) |
| `build` | `react-scripts build` | Creates production build in `build/` |
| `test` | `react-scripts test` | Runs tests via react-scripts/Jest |
| `eject` | `react-scripts eject` | Ejects CRA config (irreversible) |

---

## 4. Project Structure (Actual)

```text
project2/
├── .git/                           # Git repository metadata (present)
├── .gitignore                      # Git ignore rules (present)
├── build/                          # Production build output (present)
│   ├── asset-manifest.json
│   ├── index.html
│   └── static/
│       ├── css/
│       │   ├── main.111a317c.css
│       │   └── main.111a317c.css.map
│       └── js/
│           ├── main.ab976e3b.js
│           ├── main.ab976e3b.js.LICENSE.txt
│           └── main.ab976e3b.js.map
├── node_modules/                   # Installed dependencies (present, large; ignored by git)
├── public/
│   └── index.html                  # HTML shell
├── src/
│   ├── App.js                      # Main app component / data loading / layout
│   ├── App.test.js                 # Basic tests for App
│   ├── index.js                    # React entry point
│   ├── mockData.js                 # Fallback patient data
│   ├── components/
│   │   ├── BloodPressureChart.css
│   │   ├── BloodPressureChart.js
│   │   ├── DiagnosisHistory.css
│   │   ├── DiagnosisHistory.js
│   │   ├── DiagnosticList.css
│   │   ├── DiagnosticList.js
│   │   ├── ErrorBoundary.css
│   │   ├── ErrorBoundary.js
│   │   ├── LabResults.css
│   │   ├── LabResults.js
│   │   ├── PatientProfile.css
│   │   ├── PatientProfile.js
│   │   ├── Sidebar.css
│   │   ├── Sidebar.js
│   │   ├── Topbar.css
│   │   ├── Topbar.js
│   │   ├── Vitals.css
│   │   └── Vitals.js
│   ├── services/
│   │   └── api.js                  # Axios API client + fallback logic
│   └── styles/
│       ├── App.css                 # App layout/grid/states/banner styles
│       └── index.css               # Global reset/base styles
├── package.json
├── package-lock.json               # Present (lockfile)
├── PROJECT_DOCUMENTATION.md        # This documentation file
└── README.md                       # Original project README
```

### Notes on structure
- `node_modules/` is present (dependency installation artifacts). It contains many packages and should generally not be manually edited.
- `build/` is present (previous production build output). It is ignored by `.gitignore` for future commits, but the folder exists locally.
- `.gitignore` was added to prevent committing dependencies/build artifacts and common local files.
- There is no `src/setupTests.js`, no `public/manifest.json`, no `public/favicon.ico`, and no `.env` / `jsconfig.json` / custom webpack config in the project root besides the files listed above.

---

## 5. Entry Points & Bootstrapping

### `public/index.html`
- HTML5 document with `lang="en"`.
- Meta tags:
  - `charset="utf-8"`
  - `viewport="width=device-width, initial-scale=1"`
  - `theme-color="#000000"`
  - `description="Patient Dashboard"`
- Title: `Patient Dashboard`
- Body contains:
  - `<noscript>You need to enable JavaScript to run this app.</noscript>`
  - `<div id="root"></div>` (React mount point)

### `src/index.js`
- Imports `React`, `ReactDOM` from `react-dom/client`.
- Imports global styles: `./styles/index.css`.
- Imports `App`.
- Creates root with `ReactDOM.createRoot(document.getElementById('root'))`.
- Renders:
  ```jsx
  <React.StrictMode>
    <App />
  </React.StrictMode>
  ```

---

## 6. Application Behavior (`src/App.js`)

### State
- `patientData` (`null` initially): selected patient object to render.
- `loading` (`true` initially): controls loading screen.
- `error` (`null` initially): error message for fatal load failure.
- `usingMockData` (`false` initially): controls mock-data warning banner.

### Data loading flow (`useEffect`, runs once on mount)
1. Calls `fetchPatientData()` from `src/services/api.js`.
2. Expects a result object shaped as `{ data, usingMockData }`.
3. Stores `usingMockData` in state.
4. Finds Jessica Taylor by case-insensitive name match:
   - `data.find(patient => patient.name.toLowerCase().includes('jessica taylor'))`
5. Sets selected patient to the Jessica match, or falls back to `data[0]` if not found.
6. Sets `loading` to `false`.
7. On exception: sets `error` to `'Failed to load patient data'` and `loading` to `false`.

### Render states
- **Loading:**  
  Renders `.loading` with spinner (`.spinner`) and text `Loading patient data...`
- **Error:**  
  Renders `.error` with heading `Unable to load data`, error message, and `Retry` button that calls `window.location.reload()`.
- **No patient data (`!patientData`):**  
  Renders `.error` with heading `No patient data found`, message `Jessica Taylor's data could not be loaded.`, and `Retry` button (`window.location.reload()`).
- **Success:**  
  Renders main app layout.

### Success layout structure
- Root container: `.app`
- Conditional mock banner (only when `usingMockData` is true):
  - Icon: `⚠️`
  - Text: `API credentials invalid — displaying sample data for Jessica Taylor`
- `ErrorBoundary` wraps the main UI:
  - `Sidebar`
  - `.main-content`
    - `Topbar` (receives `patient={patientData}`)
    - `.dashboard-content`
      - `.dashboard-grid`
        - `PatientProfile` (`patient={patientData}`)
        - `DiagnosisHistory` (`diagnosisHistory={patientData.diagnosis_history}`)
        - `BloodPressureChart` (`bloodPressureData={patientData.blood_pressure}`)
        - `DiagnosticList` (`diagnosticList={patientData.diagnostic_list}`)
        - `LabResults` (`labResults={patientData.lab_results}`)
        - `Vitals` (`vitals={patientData.vitals}`)

### Important implementation observations
- `Topbar` receives a `patient` prop but does not use it.
- The app does not implement routing; it is a single dashboard view.
- The app relies on the API/fallback returning objects with the expected field names; components include some fallback field-name handling.
- `window.location.reload()` is used for retry actions (both App error states) and ErrorBoundary uses local state reset (different behavior).

---

## 7. API Service (`src/services/api.js`)

### Configuration
- **Base URL:** `https://fedskillstest.coalitiontechnologies.workers.dev`
- **Endpoint used:** `GET /api/patients` (via axios instance baseURL + `/api/patients`)
- **Auth:** Basic Auth
  - Username: `coalition`
  - Password: `skills`
- **Headers:** `Content-Type: application/json`
- **Axios instance:** created with `axios.create({ baseURL, auth, headers })`

### Exported function
`fetchPatientData(retries = 3, delay = 1000)`

#### Behavior
- Attempts up to `retries` times (default 3).
- On success:
  - Returns `{ data: response.data, usingMockData: false }`
- On error:
  - Saves `lastError`.
  - If error is an HTTP 401 (`error.response && error.response.status === 401`):
    - Logs warning: `API returned 401 Unauthorized. Falling back to mock data.`
    - Returns `{ data: [mockPatient], usingMockData: true }` immediately (no further retries).
  - For non-401 errors:
    - Waits `delay` ms before next attempt (except after final attempt).
- After all retries exhausted (non-401 failures):
  - Logs warning: `API request failed after retries. Falling back to mock data.` plus last error message.
  - Returns `{ data: [mockPatient], usingMockData: true }`

#### Practical implications
- The app is resilient to API auth failure and network/API outages because it falls back to mock data.
- Because fallback returns successfully, `App.js` usually shows the dashboard with mock banner instead of the App-level error screen for API failures.
- The App-level error screen would only appear if `fetchPatientData` itself throws unexpectedly (not the handled cases).

---

## 8. Mock Data (`src/mockData.js`)

### Export
- Named export: `mockPatient`

### Exact mock patient data (current values)

| Field | Value |
|---|---|
| `id` | `1` |
| `name` | `"Jessica Taylor"` |
| `date_of_birth` | `"1985-03-12"` |
| `gender` | `"Female"` |
| `phone_number` | `"+1 (555) 123-4567"` |
| `email` | `"jessica.taylor@example.com"` |
| `emergency_contact` | `"+1 (555) 987-6543"` |
| `insurance_type` | `"Private PPO"` |
| `profile_picture` | `"https://via.placeholder.com/150?text=JT"` |

#### `diagnosis_history` (3 items)
1. `{ id: 1, name: "Hypertension", date: "2023-01-15", description: "High blood pressure diagnosed during routine checkup", status: "chronic" }`
2. `{ id: 2, name: "Type 2 Diabetes", date: "2022-06-20", description: "Elevated blood sugar levels", status: "active" }`
3. `{ id: 3, name: "Seasonal Allergies", date: "2021-09-10", description: "Pollen and dust allergies", status: "resolved" }`

#### `blood_pressure` (6 items)
1. `{ date: "2024-01-01", systolic_value: 130, diastolic_value: 85 }`
2. `{ date: "2024-02-01", systolic_value: 128, diastolic_value: 82 }`
3. `{ date: "2024-03-01", systolic_value: 135, diastolic_value: 88 }`
4. `{ date: "2024-04-01", systolic_value: 132, diastolic_value: 84 }`
5. `{ date: "2024-05-01", systolic_value: 129, diastolic_value: 83 }`
6. `{ date: "2024-06-01", systolic_value: 131, diastolic_value: 86 }`

#### `diagnostic_list` (3 items)
1. `{ id: 1, name: "Hypertension", description: "Blood pressure consistently above 130/80", status: "chronic" }`
2. `{ id: 2, name: "Type 2 Diabetes", description: "HbA1c level of 7.2%", status: "active" }`
3. `{ id: 3, name: "Vitamin D Deficiency", description: "Low vitamin D levels", status: "pending" }`

#### `lab_results` (4 items)
1. `{ id: 1, test_name: "Glucose", result: "95", unit: "mg/dL", date: "2024-01-10" }`
2. `{ id: 2, test_name: "HbA1c", result: "7.2", unit: "%", date: "2024-01-10" }`
3. `{ id: 3, test_name: "Cholesterol", result: "189", unit: "mg/dL", date: "2024-01-10" }`
4. `{ id: 4, test_name: "Creatinine", result: "0.9", unit: "mg/dL", date: "2024-01-10" }`

#### `vitals`
- `heart_rate`: `72`
- `temperature`: `98.6`
- `respiratory_rate`: `16`
- `oxygen_saturation`: `98`

---

## 9. Components (Detailed)

## 9.1 `Sidebar` (`src/components/Sidebar.js` + `Sidebar.css`)

### Purpose
Fixed left navigation / branding panel.

### Props
- None.

### Rendered content
- **Header:** logo icon `🏥` + text `MediCare`
- **Navigation buttons (7):**
  1. `Overview` (active, icon `🏠`)
  2. `Analytics` (`📊`)
  3. `Schedule` (`📅`)
  4. `Medication` (`💊`)
  5. `Reports` (`📋`)
  6. `Patients` (`👥`)
  7. `Settings` (`⚙️`)
- **Footer user card:**
  - Avatar initials: `JD`
  - Name: `Dr. John Doe`
  - Role: `General Practitioner`

### Behavior / notes
- No click handlers, routing, or state; buttons are static.
- `Overview` is hardcoded as active.
- Uses `<button>` elements for nav items.

### Styling highlights
- Fixed position, full viewport height, width `260px`, white background, right border.
- Active nav item is blue (`#074da3`) with white text.
- Responsive (`<=768px`): collapses to `60px`, hides logo text/nav text/user details, centers icons/avatar.

---

## 9.2 `Topbar` (`src/components/Topbar.js` + `Topbar.css`)

### Purpose
Top header for dashboard page.

### Props
- `patient` (passed by `App.js`, **unused**)

### Rendered content
- Page title: `Patients Overview`
- Search input with placeholder `Search...` and disabled attribute
- Action buttons: notification `🔔` and settings `⚙️`

### Behavior / notes
- Search is intentionally disabled.
- Action buttons have no handlers.
- No patient-specific content is rendered despite receiving `patient`.

### Styling highlights
- White background, bottom border, horizontal flex layout.
- Left margin `260px` to account for fixed sidebar; reduced to `60px` on mobile.
- Search container styled as gray pill/box (`#f3f4f6`), fixed widths (`280px`, `200px` on mobile).

---

## 9.3 `PatientProfile` (`src/components/PatientProfile.js` + `PatientProfile.css`)

### Purpose
Displays selected patient's personal/contact/insurance details.

### Props
- `patient` (object)

### Behavior
- Returns `null` if no `patient`.
- Renders profile image with fallback logic:
  - `src={patient.profile_picture || 'https://via.placeholder.com/100'}`
  - `onError` replaces image with `https://via.placeholder.com/100?text=JT`
  - `alt={patient.name}`

### Fields displayed (labels)
- Date of Birth -> `patient.date_of_birth`
- Gender -> `patient.gender`
- Phone -> `patient.phone_number`
- Email -> `patient.email`
- Emergency Contact -> `patient.emergency_contact`
- Insurance Type -> `patient.insurance_type`

### Styling highlights
- Card layout (`.card`, `.card-header`, `.card-body`) defined in this CSS file.
- Circular profile image (100x100), border, object-fit cover.
- Detail rows use label/value pairs with min label width.
- Responsive (`<=768px`): stacks profile header vertically and detail items become column-aligned.

**Note:** `PatientProfile.css` defines generic `.card*` and `.no-data` styles used across multiple components (because it is imported when PatientProfile renders).

---

## 9.4 `DiagnosisHistory` (`src/components/DiagnosisHistory.js` + `DiagnosisHistory.css`)

### Purpose
Shows diagnosis history list.

### Props
- `diagnosisHistory` (array)

### Empty state
- If missing or empty: renders card with title `Diagnosis History` and message `No diagnosis history available`.

### Rendering (per item)
- Name: `diagnosis.name || diagnosis.diagnosis`
- Date: `diagnosis.date || diagnosis.diagnosis_date`
- Description: `diagnosis.description || diagnosis.details`
- Status badge text: `diagnosis.status || 'Active'`
- Status badge class: `status-badge ${diagnosis.status?.toLowerCase() || 'active'}`
- Key: `diagnosis.id || index`

### Styling highlights
- Vertical list of item cards with light background and blue left border.
- Status badge variants: `.active` (green), `.resolved` (blue), `.chronic` (yellow), `.pending` (gray).

---

## 9.5 `BloodPressureChart` (`src/components/BloodPressureChart.js` + `BloodPressureChart.css`)

### Purpose
Visualizes blood pressure trend with Chart.js line chart.

### Props
- `bloodPressureData` (array)

### Empty state
- If missing or empty: renders card titled `Blood Pressure` with `No blood pressure data available`.

### Chart setup
- Registers Chart.js components: `CategoryScale`, `LinearScale`, `PointElement`, `LineElement`, `Title`, `Tooltip`, `Legend`, `Filler`.
- Uses `react-chartjs-2` `Line` component.
- `chartRef` is created via `useRef(null)` but not otherwise used.

### Data mapping
- Labels: `bp.date || bp.measurement_date`
- Systolic: `bp.systolic_value || bp.systolic`
- Diastolic: `bp.diastolic_value || bp.diastolic`

### Dynamic Y-axis scaling
- Collects all systolic/diastolic values (filters out `null`/`undefined`).
- Default range: min `60`, max `180`.
- If data exists:
  - Computes data min/max
  - Padding = `10`
  - `yMin = floor((dataMin - padding) / 10) * 10`
  - `yMax = ceil((dataMax + padding) / 10) * 10`

### Datasets / visual config
- **Systolic dataset**
  - Color: `#E66FD2` (pink)
  - Fill: `rgba(230, 111, 210, 0.1)`
  - Tension: `0.4`, radius 4 / hover 6
- **Diastolic dataset**
  - Color: `#8C6FE6` (purple)
  - Fill: `rgba(140, 111, 230, 0.1)`
  - Tension: `0.4`, radius 4 / hover 6

### Chart options
- Responsive, `maintainAspectRatio: false`
- Legend shown at top/end, uses point style, Manrope font
- Tooltip styled dark with Manrope font
- X grid hidden; Y grid subtle (`rgba(0,0,0,0.05)`)
- Y begins at zero disabled (`beginAtZero: false`) and uses computed min/max

### Styling highlights
- Chart container height `300px` (250px on mobile).

---

## 9.6 `DiagnosticList` (`src/components/DiagnosticList.js` + `DiagnosticList.css`)

### Purpose
Tabular list of diagnostic problems.

### Props
- `diagnosticList` (array)

### Empty state
- If missing/empty: card with `No diagnostic list available`.

### Table columns
- `Problem/Diagnosis` -> `diagnostic.name || diagnostic.problem`
- `Description` -> `diagnostic.description || diagnostic.details`
- `Status` -> badge with `diagnostic.status || 'Active'`

### Behavior / notes
- Row key: `diagnostic.id || index`
- Status badge class uses lowercase status (same class pattern as DiagnosisHistory).

### Styling highlights
- Full-width table, gray header, row hover, status aligned right.
- Responsive reduces padding/font size on small screens.

---

## 9.7 `LabResults` (`src/components/LabResults.js` + `LabResults.css`)

### Purpose
Tabular display of lab test results.

### Props
- `labResults` (array)

### Empty state
- If missing/empty: card with `No lab results available`.

### Table columns
- `Test Name` -> `result.test_name || result.name`
- `Result` -> `result.result || result.value`
- `Unit` -> `result.unit || ''`
- `Date` -> `result.date || result.test_date`

### Behavior / notes
- Row key: `result.id || index`
- Result value styled in accent blue.

### Styling highlights
- Similar table styling to DiagnosticList (header, borders, hover).
- Responsive padding/font-size adjustments.

---

## 9.8 `Vitals` (`src/components/Vitals.js` + `Vitals.css`)

### Purpose
Displays key vital signs.

### Props
- `vitals` (object)

### Empty state
- If missing: card with `No vitals available`.

### Vitals shown (with fallback `N/A`)
- Heart Rate: `${vitals.heart_rate || 'N/A'} bpm` (icon ❤️)
- Temperature: `${vitals.temperature || 'N/A'}°F` (icon 🌡️)
- Respiratory Rate: `${vitals.respiratory_rate || 'N/A'} bpm` (icon 💨)
- Oxygen Saturation: `${vitals.oxygen_saturation || 'N/A'}%` (icon 💧)

### Styling highlights
- 2-column grid, item cards with icon + label + value.
- Responsive (`<=768px`): single-column grid and smaller padding/value font.

---

## 9.9 `ErrorBoundary` (`src/components/ErrorBoundary.js` + `ErrorBoundary.css`)

### Purpose
Catches render-time errors in wrapped component tree.

### Type
- React class component (`extends Component`).

### State
- `hasError` (boolean)
- `error` (error object or null)
- `errorInfo` (component stack info or null)

### Lifecycle/handlers
- `static getDerivedStateFromError(error)`: sets `hasError: true`, stores `error`.
- `componentDidCatch(error, errorInfo)`: stores `errorInfo` and logs to console (`console.error('ErrorBoundary caught an error:', error, errorInfo)`).
- `resetError()`: clears error state (`hasError`, `error`, `errorInfo`).

### Render
- On error: shows fallback UI with title `Something went wrong`, message (`error.message` or default), and `Try Again` button (calls `resetError`).
- Otherwise renders `this.props.children`.

### Styling highlights
- Centered fallback card with red heading and blue retry button.

### Important note
- `Try Again` resets boundary state only; it does **not** reload data or remount children with a different key. If the same render error persists, the boundary may catch it again.

---

## 10. Styling System (Global / Layout / Responsive)

## 10.1 Global styles (`src/styles/index.css`)
- Universal reset: `margin: 0; padding: 0; box-sizing: border-box;`
- Body font stack starts with `'Manrope'`, with common system fallbacks.
- Body background: `#f5f6fa`.
- Code font stack configured for `code` elements.
- Base `.loading, .error` styles (centered full-height).
- `.error` color set to red (`#e74c3c`).

## 10.2 App-level styles (`src/styles/App.css`)
- `.app`: flex container, min-height 100vh, background `#f5f6fa`.
- `.main-content`: vertical flex column, `overflow: hidden`.
- `.dashboard-content`: scrollable area (`overflow-y: auto`), padding 24px.
- `.dashboard-grid`: CSS grid, 12 columns, 24px gap, max width 1600px centered.

### Grid placement (desktop)
- `.patient-profile`: span 4
- `.diagnosis-history`: span 8
- `.blood-pressure-chart`: span 8
- `.diagnostic-list`: span 4
- `.lab-results`: span 6
- `.vitals`: span 6

### Tablet (`max-width: 1200px`)
- Profile 6, Diagnosis history 6, Blood pressure 12, Diagnostic list 6, Lab results 6, Vitals 6

### Mobile (`max-width: 768px`)
- Grid becomes single column (`1fr`), gap 16px, content padding 16px, all cards span 1.

### State/UI styles
- Loading spinner animation (`spin`) and loading/error layout overrides.
- Retry button styling (blue with hover darken).
- Mock banner styling (yellow warning palette, sticky top, z-index 200).

### Styling overlap / duplication notes
- `.loading`, `.error`, `.retry-button` are styled in both `src/styles/index.css` and/or `src/styles/App.css` and `ErrorBoundary.css` (with slight differences). This is not breaking, but it means styling is somewhat duplicated.
- `.card`, `.card-header`, `.card-title`, `.card-body`, `.no-data` are defined in `PatientProfile.css` and reused by other components relying on class names.

---

## 11. Data Shapes Expected by the UI (as implemented)

The UI is tolerant to some alternate field names (likely to accommodate API response variations).

### Patient object (used fields)
- `name`
- `date_of_birth`
- `gender`
- `phone_number`
- `email`
- `emergency_contact`
- `insurance_type`
- `profile_picture`
- `diagnosis_history` (array)
- `blood_pressure` (array)
- `diagnostic_list` (array)
- `lab_results` (array)
- `vitals` (object)

### Diagnosis history item (accepted aliases)
- name: `name` or `diagnosis`
- date: `date` or `diagnosis_date`
- description: `description` or `details`
- status: `status` (defaults to `Active` / class `active`)

### Blood pressure item (accepted aliases)
- date: `date` or `measurement_date`
- systolic: `systolic_value` or `systolic`
- diastolic: `diastolic_value` or `diastolic`

### Diagnostic list item (accepted aliases)
- name: `name` or `problem`
- description: `description` or `details`
- status: `status` (defaults to `Active` / class `active`)

### Lab result item (accepted aliases)
- test name: `test_name` or `name`
- result: `result` or `value`
- unit: `unit` (defaults empty string)
- date: `date` or `test_date`

### Vitals object (used fields)
- `heart_rate`
- `temperature`
- `respiratory_rate`
- `oxygen_saturation`

---

## 12. Test Coverage (`src/App.test.js`)

### Test setup
- Imports `render`, `screen`, `waitFor` from `@testing-library/react`.
- Imports `@testing-library/jest-dom`.
- Mocks `./services/api` module (`fetchPatientData` mocked with `jest.fn()`).
- Uses a local `mockPatient` object (test fixture) with representative fields.

### Test fixture data (in test file)
- Patient: Jessica Taylor (`id: 1`, female, etc.)
- Includes one diagnosis history item, one blood pressure point, one diagnostic item, one lab result, and vitals.
- Not identical to `src/mockData.js` (dates/values/fields differ slightly).

### Test cases
1. **`renders the dashboard with patient data`**
   - Mocks API success: `{ data: [mockPatient], usingMockData: false }`
   - Asserts loading text appears initially.
   - Waits for `Jessica Taylor` to appear.
   - Asserts presence of section titles: `Patient Profile`, `Diagnosis History`, `Blood Pressure`, `Diagnostic List`, `Lab Results`, `Vitals`.

2. **`shows error when data fetch fails`**
   - Mocks API rejection (`Network error`).
   - Asserts `Unable to load data` appears.

### Coverage observations
- Tests cover happy path render and top-level fetch rejection.
- No tests for: mock-data banner, 401 fallback behavior, no-patient-found state, component-level empty states, chart rendering details, or ErrorBoundary.

---

## 13. Build Output (`build/`) (Present in Project)

A production build is already present in the repository/folder.

### `build/asset-manifest.json`
- `main.css`: `/static/css/main.111a317c.css`
- `main.js`: `/static/js/main.ab976e3b.js`
- `index.html`: `/index.html`
- Maps for CSS/JS included
- Entrypoints: `static/css/main.111a317c.css`, `static/js/main.ab976e3b.js`

### `build/index.html`
- Minified HTML shell similar to `public/index.html`
- Includes deferred script `/static/js/main.ab976e3b.js`
- Includes stylesheet `/static/css/main.111a317c.css`

### Build static assets present
- `build/static/css/main.111a317c.css`
- `build/static/css/main.111a317c.css.map`
- `build/static/js/main.ab976e3b.js`
- `build/static/js/main.ab976e3b.js.LICENSE.txt`
- `build/static/js/main.ab976e3b.js.map`

### Note
- Build artifacts may not match source exactly if source changed after build; this document reflects the source files as currently present.

---

## 14. README (`README.md`) Summary vs. Actual Project

The included `README.md` is generally aligned with the project but there are some differences/omissions relative to the actual current codebase.

### README aligns with code on
- React + Chart.js + react-chartjs-2 + Axios + plain CSS stack
- Jessica Taylor-focused dashboard
- Component list and general purpose
- API base URL and Basic Auth mention
- Disabled search / no dropdown / no settings interaction / no sidebar ellipsis interaction notes
- Responsive breakpoints (1200px / 768px)

### Differences / omissions in README compared to actual project
- README project structure omits:
  - `src/components/ErrorBoundary.js` and `ErrorBoundary.css`
  - `src/mockData.js`
  - `src/App.test.js`
  - `build/` directory
  - `node_modules/` directory
  - `package-lock.json`
  - `.gitignore`
  - this documentation file
- README does not mention:
  - API retry logic (3 attempts, 1s delay)
  - 401-specific fallback behavior
  - fallback-to-mock-data after retries exhausted
  - mock-data warning banner in UI
  - `ErrorBoundary` wrapping the app UI
  - test setup/devDependencies
- README says "Search input (disabled as per requirements)" and Topbar implementation matches.
- README says "Axios ... for API calls" and code uses an axios instance with Basic Auth (matches).

---

## 15. Observations, Risks, and Implementation Notes (Factual)

These are notable facts discovered during inspection (useful for maintenance):

1. **API credentials are hardcoded in source** (`src/services/api.js`): username/password are embedded in client-side code.
2. **Fallback masks API failures**: because API failures return mock data successfully, the app will usually display mock data + banner instead of an explicit error screen.
3. **Topbar prop unused:** `Topbar` accepts `patient` but never uses it.
4. **Sidebar/Topbar actions are non-functional by design/current implementation** (buttons/disabled search).
5. **Potential chart Y-axis edge case:** if `allValues` is empty but `bloodPressureData` is non-empty (e.g., malformed records), code defaults to yMin 60/yMax 180; chart may render with missing points.
6. **Status badge class fallback differs by field:** when status missing, text defaults to `'Active'` in DiagnosticList/DiagnosisHistory but class fallback is `'active'` only when status is falsy; this is consistent in effect.
7. **Duplicate/conflicting global-ish styles:** some selectors are defined in multiple CSS files (`.error`, `.retry-button`, `.loading`, `.card*`), which can make styling precedence depend on import/load order.
8. **ErrorBoundary reset behavior:** resets local error state but does not reload the page or reset data; may not recover from deterministic render errors.
9. **Font dependency:** 'Manrope' is referenced but not imported/linked.
10. **No routing/state management library:** simple local component state in `App.js` only.
11. **No environment variable usage:** API URL/credentials are constants.
12. **`node_modules` and `build` are present** in the workspace, increasing folder size substantially.

---

## 16. Files Inventory (Project-Relevant)

### Root files
- `.gitignore` — Git ignore rules (node_modules, build, coverage, env/local log files)
- `package.json` — package manifest, scripts, deps, browserslist, eslint config
- `package-lock.json` — npm lockfile (present)
- `README.md` — original project readme
- `PROJECT_DOCUMENTATION.md` — this comprehensive documentation

### Public
- `public/index.html` — HTML template / mount point

### Source (`src/`)
- `src/index.js` — React bootstrap
- `src/App.js` — main app logic/layout
- `src/App.test.js` — tests for App
- `src/mockData.js` — mock Jessica Taylor data
- `src/services/api.js` — API client + retry/fallback
- `src/styles/index.css` — global reset/base styles
- `src/styles/App.css` — app layout/responsive/state styles
- `src/components/Sidebar.js/.css` — sidebar navigation
- `src/components/Topbar.js/.css` — top bar
- `src/components/PatientProfile.js/.css` — patient info card
- `src/components/DiagnosisHistory.js/.css` — diagnosis history list
- `src/components/BloodPressureChart.js/.css` — blood pressure line chart
- `src/components/DiagnosticList.js/.css` — diagnostics table
- `src/components/LabResults.js/.css` — lab results table
- `src/components/Vitals.js/.css` — vitals grid
- `src/components/ErrorBoundary.js/.css` — render error boundary

### Build artifacts (`build/`)
- `build/index.html`
- `build/asset-manifest.json`
- `build/static/css/main.111a317c.css`
- `build/static/css/main.111a317c.css.map`
- `build/static/js/main.ab976e3b.js`
- `build/static/js/main.ab976e3b.js.LICENSE.txt`
- `build/static/js/main.ab976e3b.js.map`

### Dependency/install folders
- `node_modules/` — installed packages (present)

---

## 17. How to Run / Build / Test (from current project config)

From the project folder:

```bash
npm install
npm start
```

Other commands:

```bash
npm test
npm run build
```

- Dev server (CRA default): `http://localhost:3000`
- Production build output: `build/`

---

## 18. Quick Reference (Key Runtime Constants)

- **Target patient name match:** `"jessica taylor"` (case-insensitive substring match)
- **API base URL:** `https://fedskillstest.coalitiontechnologies.workers.dev`
- **API path:** `/api/patients`
- **API auth:** Basic (`coalition` / `skills`)
- **Retry policy:** 3 attempts, 1000ms delay between retries (except no delay needed after final failure)
- **Fallback trigger:** 401 response OR all retries exhausted / request failure path -> mock data
- **Mock banner text:** `API credentials invalid — displaying sample data for Jessica Taylor`

---

## 19. Git / Repository State

- **Git initialized:** Yes (`.git/` exists)
- **`.gitignore`:** Present
- **Remote:** `origin` -> `https://github.com/mrx106345-cloud/patient-dashboard.git`
- **Branch:** `main` (tracks `origin/main` after push)
- **Initial commit:** Created locally (`Initial commit`) and pushed to `origin/main` during this session.
- **Local git identity configured for this repo (used for commit):**
  - `user.name = mrx106345-cloud`
  - `user.email = mrx106345-cloud@users.noreply.github.com`

### `.gitignore` contents (current)
```gitignore
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# production
/build

# misc
.DS_Store
.env.local
.env.development.local
.env.test.local
.env.production.local

npm-debug.log*
yarn-debug.log*
yarn-error.log*
```

---

## 20. Documentation Scope Note

This document covers all project source/config/build files present in the workspace and the observable project structure. The `node_modules/` directory is present but its individual package contents are not enumerated here because they are third-party dependency artifacts (thousands of files) rather than project-authored source; documenting every dependency file would be non-actionable and would obscure the actual project details.
