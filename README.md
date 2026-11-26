# Academic Course Dossier Generator 🎓

An automated, web-based Academic Course Dossier and CO/PO/PSO Attainment Generator tailored for engineering colleges, polytechnics, and accreditation documentation (NBA / NAAC).

This application automates the tedious, multi-day process of calculating Course Outcome (CO) attainments, Programme Outcome (PO) and Programme Specific Outcome (PSO) mappings, generating Inline SVG distribution charts, identifying performance gaps, and compiling a print-ready, publication-grade academic Course Dossier PDF.

---

## 🌟 Key Features

1. **Complete Form & Assessment Workflow**:
   - Course, Faculty, and Institutional profile entry.
   - Syllabus structure, Unit-wise hours, and Bloom’s Taxonomy classification.
   - ABC Analysis of topics (Category A, B, C) for student preparedness.
   - Dynamic CO-PO-PSO mapping matrix with customizable 1-3 mapping strength.
   - Multi-assessment support (Open Book Tests, Continuous Assignments, Midterm Examinations, University End-Semester Exams).
   - CSV Marks Importer with automatic column detection.
2. **Deterministic Academic Calculation Engine**:
   - Direct assessment attainment percentage per CO.
   - Configurable institutional thresholds (Level 1, Level 2, Level 3).
   - Direct vs. Indirect attainment blending (e.g. 80% Direct / 20% Indirect).
   - Weighted Programme Outcome (PO/PSO) attainment derivation.
   - Mathematical gap identification with automated status indicators (`Target Met` / `Gap Identified`).
3. **1-Click 57-Page Reference Demonstration**:
   - Includes full reference data from the 57-page course file: *Foundations of Data Science* (`243AI5-11`), Poornima College of Engineering, Department of Advance Computing.
   - One click fills every single section, unit, mapping, and student marks for 60 students!
4. **Dual Mode Execution**:
   - **n8n Automation Engine**: Processes submissions via an automated n8n webhook workflow (`POST /webhook/academic-dossier`).
   - **Client-Side Fallback Engine**: If n8n or Docker is offline, the browser frontend calculates everything locally and generates the report immediately.
5. **Print-Ready Academic Dossier Report**:
   - Self-contained, responsive HTML output with pure inline SVG charts (no external CDNs or heavy graphing libraries required).
   - Formatted with `@media print` rules for browser **Print → Save as PDF** without clipping.

---

## 🏗️ Architecture & Data Flow

```
┌────────────────────────────────────────────────────────┐
│                   Web Browser UI                       │
│    (frontend/index.html + styles.css + app.js)         │
└───────────────────────────┬────────────────────────────┘
                            │
               POST /webhook/academic-dossier
                            │
      ┌─────────────────────┴──────────────────────┐
      │                                            │
      ▼ (If n8n is active)                         ▼ (Fallback if n8n offline)
┌───────────────────────────────┐        ┌───────────────────────────────┐
│     n8n Workflow Engine       │        │   Client-Side Engine          │
│                               │        │   (In-Browser Execution)      │
│ 1. Webhook Trigger            │        │                               │
│ 2. Validate & Normalize Code  │        │ 1. window.AcademicValidation  │
│ 3. Is Input Valid? (If Node)  │        │ 2. window.AcademicNormalizer  │
│ 4. Run Attainment Calc Code   │        │ 3. window.AcademicCalc        │
│ 5. Generate Dossier HTML Code │        │ 4. window.AcademicReport      │
│ 6. Respond to Webhook         │        │                               │
└───────────────┬───────────────┘        └───────────────┬───────────────┘
                │                                        │
                └───────────────────┬────────────────────┘
                                    ▼
                 ┌──────────────────────────────────────┐
                 │       Print-Ready Course Dossier     │
                 │         (Inline SVG & HTML)          │
                 │       Print -> Save as PDF           │
                 └──────────────────────────────────────┘
```

---

## 🚀 Quick Start Guide

### Option A: Running with Docker Compose (Recommended)

Requires Docker Desktop or Docker Engine installed.

1. **Clone or enter the project directory**:
   ```bash
   cd academic-dossier-generator
   ```

2. **Copy the environment configuration**:
   ```bash
   cp .env.example .env
   ```

3. **Start the application and n8n container**:
   ```bash
   docker compose up -d
   ```

4. **Access the web application**:
   - **Frontend UI**: [http://localhost:8080](http://localhost:8080)
   - **n8n Automation Dashboard**: [http://localhost:5678](http://localhost:5678)
     - Username: `admin` (or as configured in `.env`)
     - Password: `changeme` (or as configured in `.env`)

---

### Option B: Running Standalone Without Docker

You can run the frontend statically and execute unit tests locally using standard Node.js (16+):

1. **Open the frontend directly**:
   - Double-click `frontend/index.html` in your file explorer, OR
   - Run a lightweight static server:
     ```bash
     npx serve frontend -l 8080
     ```
   - Open [http://localhost:8080](http://localhost:8080).
2. The frontend runs completely standalone with client-side calculation and report generation.

---

## ⚡ 1-Click Reference Demo

To experience the system in 5 seconds without typing:

1. Open the application in your browser ([http://localhost:8080](http://localhost:8080) or `frontend/index.html`).
2. In the top navigation bar, click:
   **📋 Load Sample Data**
3. The application will instantly load the exact 57-page academic dataset:
   - **Institution**: Poornima College of Engineering
   - **Department**: Department of Advance Computing
   - **Course**: Foundations of Data Science (`243AI5-11`), B.Tech II Year, Sem III
   - **Faculty**: Ms. Reena Sharma
   - **Units, Textbooks, Reference Books, and Online Resources**.
   - **ABC Topic Analysis and Bloom's Taxonomy Matrix**.
   - **CO-PO-PSO Mapping Matrix with Justifications**.
   - **5 Assessments** (OBT, Assignment, Midterm-I, Midterm-II, RTU ESE) with **60 student scores**.
   - **Attainment Configuration, Gap Analysis, Projects, and CQI Comments**.
4. Click **⚡ Generate Report** in the top navigation bar.
5. The complete academic Course Dossier opens in a new tab with interactive SVG charts, attainment gauges, and tables ready to print!

---

## 🔄 Importing the n8n Workflow

1. Open the n8n dashboard at [http://localhost:5678](http://localhost:5678).
2. Complete the initial admin login setup if prompted.
3. In the left menu, click **Workflows** → **Add Workflow** (or **Import from File**).
4. Select the file:
   `workflows/academic-dossier-generator.workflow.json`
5. Click **Activate** (toggle switch in the top-right corner of the workflow editor).
6. The workflow will listen on `POST /webhook/academic-dossier` and automatically process submissions from the frontend!

### Understanding the Workflow Nodes

- **Webhook Trigger**: Receives the raw JSON payload from the teacher's web browser.
- **Validate & Normalize Input (Code Node)**: Checks required fields, sanitizes data, ensures all numeric values are safe, and checks thresholds.
- **Is Input Valid? (If Node)**: Branches execution based on validation results:
  - If valid: continues to calculation.
  - If invalid: routes to `Respond with Validation Error` (HTTP 400 with details).
- **Run Attainment Calculations (Code Node)**: Pure mathematical calculation of assessment attainments, weighted CO attainments, PO/PSO scores, and gaps.
- **Generate Dossier HTML (Code Node)**: Renders the complete dossier with inline SVG bar charts, gauges, tables, and printable layout.
- **Respond with Dossier HTML (Respond to Webhook Node)**: Returns the generated HTML string directly with `Content-Type: text/html`.

---

## 📐 Academic Calculation Methodology & Formulas

### 1. Assessment-Level CO Attainment
For an assessment $k$ and Course Outcome $j$:
$$\text{Threshold Marks} = \frac{\text{Passing Threshold}}{100} \times \text{CO Max Marks}$$

$$\text{Attainment } \% = \left( \frac{\text{Number of students scoring } \ge \text{Threshold Marks}}{\text{Total students assessed on } \text{CO}_j} \right) \times 100$$

### 2. Direct CO Attainment
The weighted contribution of all direct assessment components testing $\text{CO}_j$:
$$\text{Direct Attainment}(\text{CO}_j) = \frac{\sum (w_k \times \text{Attainment}_{k,j})}{\sum w_k}$$
where $w_k$ is the weight of assessment $k$ (normalized to 100%).

### 3. Overall CO Attainment
Combines Direct Assessment and Indirect Assessment (surveys, feedback):
$$\text{Overall Attainment}(\text{CO}_j) = \left( \frac{W_{\text{direct}}}{100} \times \text{Direct}(\text{CO}_j) \right) + \left( \frac{W_{\text{indirect}}}{100} \times \text{Indirect}(\text{CO}_j) \right)$$
*(Default configuration: 80% Direct + 20% Indirect)*

### 4. Programme Outcome (PO / PSO) Attainment
Weighted average of CO attainments according to the institutional mapping matrix ($M_{j,i} \in \{1, 2, 3\}$):
$$\text{Attainment}(\text{PO}_i) = \frac{\sum_{j} (\text{Attainment}(\text{CO}_j) \times M_{j,i})}{\sum_{j} M_{j,i}}$$

### 5. Attainment Levels
Based on NBA/NAAC institutional guidelines:
- **Level 3 (High)**: $\ge 70\%$ of students meet threshold
- **Level 2 (Medium)**: $60\% \le \text{Attainment} < 70\%$
- **Level 1 (Low)**: $40\% \le \text{Attainment} < 60\%$
- **Level 0 (Unattained)**: $< 40\%$

### 6. Gap Analysis
$$\text{Gap} = \text{Target Attainment } \% - \text{Attained } \%$$
- If $\text{Gap} \le 0$: Target is **Met**.
- If $\text{Gap} > 0$: **Gap Identified**; remedial action plan required.

---

## 🧪 Automated Testing

The project includes unit tests for calculations, validation, data normalization, and an end-to-end test verifying the reference dataset.

Run all tests from the project root:
```bash
node tests/run_tests.js
```

### Test Coverage Summary:
- `tests/test_calculations.js`: 10 unit tests verifying CO pass rates, level categorization, weighted sums, null handling, PO weighting, and gap calculations.
- `tests/test_validation.js`: 8 unit tests checking required field enforcement, numeric bounds, matrix value bounds, CSV parsing, and XSS sanitization.
- `tests/test_normalizer.js`: 6 unit tests checking array/string sanitization, schema unification, and marks structuring.
- End-to-end integration test: Verifies that `sample-dossier-data.json` passes validation, normalizes, executes calculations, and produces a complete 79KB+ dossier report.

---

## 📁 Project Directory Structure

```
academic-dossier-generator/
├── backend/
│   ├── calculations.js       # Core mathematical attainment engine
│   ├── data-normalizer.js    # Schema cleaner & data normalizer
│   ├── report-generator.js   # Full HTML & inline SVG dossier generator
│   └── validation.js         # Input validator & CSV parser
├── frontend/
│   ├── index.html            # Web application interface (A-L sections)
│   ├── styles.css            # Responsive styles & print layout
│   ├── app.js                # State management, UI logic & sample loader
│   └── js/                   # Browser-bundled backend modules
│       ├── calculations.js
│       ├── data-normalizer.js
│       ├── report-generator.js
│       └── validation.js
├── workflows/
│   └── academic-dossier-generator.workflow.json  # Importable n8n workflow
├── templates/
│   └── report-template.html  # Standalone HTML report template
├── tests/
│   ├── sample-dossier-data.json  # 57-page reference dataset
│   ├── test_calculations.js      # Calculations unit tests
│   ├── test_validation.js        # Validation unit tests
│   ├── test_normalizer.js        # Normalizer unit tests
│   └── run_tests.js              # Master test runner
├── reference/
│   └── DATA SCIENCE COURSE FILE.pdf  # 57-page teacher reference file
├── docker-compose.yml        # Docker compose configuration
├── nginx.conf                # Nginx proxy configuration
├── .env.example              # Sample environment variables
└── README.md                 # Complete documentation
```

---

## 🖨️ How to Export to PDF

1. When the generated report opens in your browser, press `Ctrl + P` (or `Cmd + P` on Mac), or click the **🖨️ Print / Save as PDF** button at the top of the report.
2. In the browser print dialog:
   - **Destination**: *Save as PDF*
   - **Layout**: *Portrait*
   - **Paper Size**: *A4*
   - **Margins**: *Default*
   - **Options**: Enable *Background graphics* (to ensure table headers and badges render in color).
3. Click **Save**. Your academic course file is ready for submission!

---

## 📄 License
MIT License. Free for educational institutions, faculty, and academic automation developers.
