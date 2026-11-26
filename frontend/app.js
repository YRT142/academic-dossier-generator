/**
 * Academic Course Dossier Generator - Frontend Application
 * STRICT n8n-ONLY BACKEND ARCHITECTURE
 * All validation, calculations, normalizations, and report generation
 * are strictly executed inside the n8n workflow engine.
 */

// Embedded 57-Page Reference Sample Dataset (Foundations of Data Science - 243AI5-11)
const DEFAULT_SAMPLE_DATA = {
  "courseInfo": {
    "institutionName": "Poornima College of Engineering",
    "department": "Department of Advance Computing",
    "campus": "Main Campus, Jaipur",
    "academicSession": "2025-2026",
    "facultyName": "Ms. Reena Sharma",
    "facultyDesignation": "Assistant Professor",
    "courseName": "Foundations of Data Science",
    "courseCode": "243AI5-11",
    "branch": "Computer Science & Engineering (AI)",
    "year": 2,
    "semester": "3",
    "section": "D",
    "totalStudents": 60,
    "dateOfReport": "2026-03-15"
  },
  "syllabus": [
    {
      "unitNo": "Unit I",
      "title": "Descriptive Statistics & Overview of Data Science",
      "plannedHours": 6,
      "actualHours": 6,
      "topics": [
        "Sampling and Sampling Distributions",
        "Point estimation and interval estimation",
        "Confidence intervals and hypothesis testing",
        "Overview of Data Science"
      ]
    },
    {
      "unitNo": "Unit II",
      "title": "Hypothesis Testing & Sampling Distributions",
      "plannedHours": 8,
      "actualHours": 8,
      "topics": [
        "None and alternative hypotheses",
        "p-values and significance levels",
        "Type I and Type II errors",
        "Simple random & Stratified sampling",
        "Sampling Distributions of sample statistics"
      ]
    },
    {
      "unitNo": "Unit III",
      "title": "Parametric and Non-parametric Tests",
      "plannedHours": 10,
      "actualHours": 10,
      "topics": [
        "t-tests (independent & paired samples)",
        "Analysis of variance (ANOVA)",
        "Chi-squared tests",
        "Wilcoxon signed-rank & Mann-Whitney U-test",
        "Kruskal-Wallis & Kolmogorov-Smirnov test"
      ]
    },
    {
      "unitNo": "Unit IV",
      "title": "Model Evaluation & Time Series Analysis",
      "plannedHours": 8,
      "actualHours": 8,
      "topics": [
        "Model evaluation metrics and interpretation",
        "Time series data and trend components",
        "Autocorrelation and partial autocorrelation",
        "ARIMA model formulation"
      ]
    },
    {
      "unitNo": "Unit V",
      "title": "Data Visualization & Ethics in Data Science",
      "plannedHours": 8,
      "actualHours": 8,
      "topics": [
        "Storytelling through effective visualization",
        "Statistical plot designs and dashboards",
        "Ethical considerations in data collection",
        "Privacy, fairness, and governance in AI"
      ]
    }
  ],
  "courseObjectives": [
    "Understand the fundamental concepts of Data Science, statistical distributions, and hypothesis testing.",
    "Explore parametric and non-parametric statistical methods for data analysis.",
    "Master data collection, management, cleaning, and storage techniques.",
    "Build predictive models, time series analysis, and apply visualization techniques for effective data storytelling."
  ],
  "textbooks": [
    {
      "code": "T1",
      "title": "Introduction to Data Science",
      "authors": "B. Uma Maheshwari, R. Sujatha",
      "publisher": "Wiley"
    },
    {
      "code": "T2",
      "title": "Data Science & Analytics",
      "authors": "V. K. Jain",
      "publisher": "Khanna Publishing"
    }
  ],
  "referenceBooks": [
    {
      "code": "R1",
      "title": "Data Science from Scratch",
      "authors": "Joel Grus",
      "publisher": "O'Reilly"
    },
    {
      "code": "R2",
      "title": "Data Science for Beginners",
      "authors": "Andrew Park",
      "publisher": "Wiley"
    }
  ],
  "onlineResources": [
    {
      "name": "NPTEL NOC-IITM: Introduction to Data Science",
      "url": "https://nptel.ac.in/courses/106106212"
    },
    {
      "name": "Analytics Vidhya Data Science Portal",
      "url": "https://www.analyticsvidhya.com"
    }
  ],
  "courseOutcomes": [
    {
      "id": "CO1",
      "code": "CO1",
      "description": "Understand the Data Science process and describe the significance of data science.",
      "targetAttainment": 3.0
    },
    {
      "id": "CO2",
      "code": "CO2",
      "description": "Explain how data is collected, managed and stored for data science.",
      "targetAttainment": 3.0
    },
    {
      "id": "CO3",
      "code": "CO3",
      "description": "Build, and prepare data for use with a variety of statistical methods and models.",
      "targetAttainment": 3.0
    },
    {
      "id": "CO4",
      "code": "CO4",
      "description": "Analyze Data using various Visualization techniques.",
      "targetAttainment": 3.0
    }
  ],
  "abcAnalysis": [
    {
      "unit": "Unit I",
      "topic": "Descriptive Statistics",
      "category": "A",
      "importance": "High",
      "studentPreparedness": "Numerical problems and detailed notes",
      "remarks": "Covered with real datasets in class"
    },
    {
      "unit": "Unit II",
      "topic": "Hypothesis Testing (Type I/II errors, p-values)",
      "category": "A",
      "importance": "High",
      "studentPreparedness": "Numerical question bank provided",
      "remarks": "Conducted interactive simulations"
    },
    {
      "unit": "Unit III",
      "topic": "ANOVA and Non-parametric tests",
      "category": "A",
      "importance": "High",
      "studentPreparedness": "Algorithm steps and Python coding sessions",
      "remarks": "Extra tutorial class taken"
    },
    {
      "unit": "Unit IV",
      "topic": "Time Series Analysis & ARIMA",
      "category": "B",
      "importance": "Medium",
      "studentPreparedness": "Practical demonstrations in computing lab",
      "remarks": "Assignment given"
    },
    {
      "unit": "Unit V",
      "topic": "Data Visualization & Ethics",
      "category": "C",
      "importance": "Essential Awareness",
      "studentPreparedness": "Case study discussions and presentations",
      "remarks": "Project based evaluation"
    }
  ],
  "bloomsTaxonomy": [
    {
      "unit": "Unit I",
      "topic": "Overview of Data Science & Sampling",
      "level": "Understand",
      "coMapping": [
        "CO1"
      ]
    },
    {
      "unit": "Unit II",
      "topic": "Hypothesis Testing & Distribution stats",
      "level": "Apply",
      "coMapping": [
        "CO2"
      ]
    },
    {
      "unit": "Unit III",
      "topic": "ANOVA & Non-parametric Inference",
      "level": "Analyze",
      "coMapping": [
        "CO3"
      ]
    },
    {
      "unit": "Unit IV & V",
      "topic": "Model Evaluation & Data Storytelling",
      "level": "Create",
      "coMapping": [
        "CO4"
      ]
    }
  ],
  "teachingActivities": {
    "methodology": "Interactive lectures, Smart classroom presentations, Case studies, Hands-on statistical programming labs, Expert guest lectures, and Continuous Quality Improvement reviews.",
    "smartClassroom": [
      "Sampling Distributions & Central Limit Theorem simulation on interactive whiteboard",
      "Time Series Decomposition demo with live Python Jupyter notebook"
    ],
    "practicalDemos": [
      "Hypothesis testing (t-test, ANOVA) on real medical datasets in Computing Lab 3",
      "Data Cleaning & Feature Engineering using Pandas & Seaborn"
    ],
    "caseStudies": [
      "Predictive Analytics in Healthcare Patient Readmission",
      "E-Commerce Customer Churn Analysis & Retention Strategy"
    ],
    "expertLectures": [
      "Industry Trends in Machine Learning and Data Engineering by Er. Alok Mathur, Senior Data Architect"
    ],
    "assignments": [
      "Assignment 1: Probability Distributions & Hypothesis Formulation (CO1, CO2)",
      "Assignment 2: Non-parametric Tests & Data Storytelling Dashboards (CO3, CO4)"
    ],
    "revisionActivities": [
      "Midterm Pre-Exam Doubt Clearing & Numerical Problem Solving (4 hours)",
      "End-Semester Comprehensive Formula Revision & Mock Questions (6 hours)"
    ]
  },
  "mapping": [
    {
      "coId": "CO1",
      "PO1": 3,
      "PO2": null,
      "PO3": null,
      "PO4": null,
      "PO5": null,
      "PO6": null,
      "PO7": null,
      "PO8": null,
      "PO9": null,
      "PO10": null,
      "PO11": null,
      "PO12": 3,
      "PSO1": 2,
      "PSO2": null,
      "PSO3": 2,
      "justification": "Applies mathematics and foundational engineering concepts to understand the data science workflow."
    },
    {
      "coId": "CO2",
      "PO1": null,
      "PO2": 3,
      "PO3": null,
      "PO4": null,
      "PO5": null,
      "PO6": null,
      "PO7": null,
      "PO8": null,
      "PO9": null,
      "PO10": null,
      "PO11": null,
      "PO12": 3,
      "PSO1": 3,
      "PSO2": null,
      "PSO3": 3,
      "justification": "Identifies, formulates, and prepares structured and unstructured data to analyze complex problems."
    },
    {
      "coId": "CO3",
      "PO1": null,
      "PO2": null,
      "PO3": 3,
      "PO4": null,
      "PO5": null,
      "PO6": null,
      "PO7": null,
      "PO8": null,
      "PO9": null,
      "PO10": null,
      "PO11": null,
      "PO12": 3,
      "PSO1": null,
      "PSO2": 3,
      "PSO3": 3,
      "justification": "Designs statistical and analytical solutions using predictive models to address real-world needs."
    },
    {
      "coId": "CO4",
      "PO1": null,
      "PO2": null,
      "PO3": null,
      "PO4": 3,
      "PO5": null,
      "PO6": null,
      "PO7": null,
      "PO8": null,
      "PO9": null,
      "PO10": null,
      "PO11": null,
      "PO12": 3,
      "PSO1": null,
      "PSO2": 3,
      "PSO3": 3,
      "justification": "Conducts investigations on data distributions through exploratory visualization to derive valid conclusions."
    }
  ],
  "assessments": [
    {
      "name": "Open Book Test (OBT)",
      "type": "Direct",
      "category": "Class Test",
      "weight": 10,
      "maxMarks": 20,
      "coMaxMarks": {
        "CO1": 5,
        "CO2": 5,
        "CO3": 5,
        "CO4": 5
      },
      "studentMarks": [
        {
          "studentId": "24PCEAI001",
          "studentName": "Student 01",
          "obtainedMarks": 15.9,
          "CO1": 4.0,
          "CO2": 3.9,
          "CO3": 3.7,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI002",
          "studentName": "Student 02",
          "obtainedMarks": 16.6,
          "CO1": 4.3,
          "CO2": 5.0,
          "CO3": 3.8,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI003",
          "studentName": "Student 03",
          "obtainedMarks": 13.3,
          "CO1": 2.3,
          "CO2": 3.5,
          "CO3": 3.0,
          "CO4": 4.5
        },
        {
          "studentId": "24PCEAI004",
          "studentName": "Student 04",
          "obtainedMarks": 14.6,
          "CO1": 3.7,
          "CO2": 3.4,
          "CO3": 3.4,
          "CO4": 4.1
        },
        {
          "studentId": "24PCEAI005",
          "studentName": "Student 05",
          "obtainedMarks": 15.3,
          "CO1": 4.8,
          "CO2": 2.8,
          "CO3": 3.8,
          "CO4": 3.9
        },
        {
          "studentId": "24PCEAI006",
          "studentName": "Student 06",
          "obtainedMarks": 12.0,
          "CO1": 3.6,
          "CO2": 3.8,
          "CO3": 2.1,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI007",
          "studentName": "Student 07",
          "obtainedMarks": 17.2,
          "CO1": 5.0,
          "CO2": 4.0,
          "CO3": 5.0,
          "CO4": 3.2
        },
        {
          "studentId": "24PCEAI008",
          "studentName": "Student 08",
          "obtainedMarks": 15.2,
          "CO1": 3.7,
          "CO2": 4.0,
          "CO3": 5.0,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI009",
          "studentName": "Student 09",
          "obtainedMarks": 15.6,
          "CO1": 5.0,
          "CO2": 3.0,
          "CO3": 3.7,
          "CO4": 3.9
        },
        {
          "studentId": "24PCEAI010",
          "studentName": "Student 10",
          "obtainedMarks": 13.6,
          "CO1": 3.7,
          "CO2": 4.3,
          "CO3": 2.4,
          "CO4": 3.2
        },
        {
          "studentId": "24PCEAI011",
          "studentName": "Student 11",
          "obtainedMarks": 18.6,
          "CO1": 5.0,
          "CO2": 4.5,
          "CO3": 4.1,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI012",
          "studentName": "Student 12",
          "obtainedMarks": 16.2,
          "CO1": 4.7,
          "CO2": 4.5,
          "CO3": 2.9,
          "CO4": 4.1
        },
        {
          "studentId": "24PCEAI013",
          "studentName": "Student 13",
          "obtainedMarks": 15.5,
          "CO1": 4.1,
          "CO2": 5.0,
          "CO3": 2.1,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI014",
          "studentName": "Student 14",
          "obtainedMarks": 16.2,
          "CO1": 2.6,
          "CO2": 5.0,
          "CO3": 3.6,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI015",
          "studentName": "Student 15",
          "obtainedMarks": 15.0,
          "CO1": 5.0,
          "CO2": 4.4,
          "CO3": 2.0,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI016",
          "studentName": "Student 16",
          "obtainedMarks": 12.8,
          "CO1": 3.3,
          "CO2": 4.5,
          "CO3": 1.7,
          "CO4": 3.3
        },
        {
          "studentId": "24PCEAI017",
          "studentName": "Student 17",
          "obtainedMarks": 17.3,
          "CO1": 4.5,
          "CO2": 4.2,
          "CO3": 3.6,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI018",
          "studentName": "Student 18",
          "obtainedMarks": 13.7,
          "CO1": 3.2,
          "CO2": 2.4,
          "CO3": 4.1,
          "CO4": 4.0
        },
        {
          "studentId": "24PCEAI019",
          "studentName": "Student 19",
          "obtainedMarks": 16.5,
          "CO1": 3.6,
          "CO2": 4.3,
          "CO3": 5.0,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI020",
          "studentName": "Student 20",
          "obtainedMarks": 16.7,
          "CO1": 4.3,
          "CO2": 4.3,
          "CO3": 3.1,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI021",
          "studentName": "Student 21",
          "obtainedMarks": 13.6,
          "CO1": 5.0,
          "CO2": 2.4,
          "CO3": 4.5,
          "CO4": 1.7
        },
        {
          "studentId": "24PCEAI022",
          "studentName": "Student 22",
          "obtainedMarks": 16.2,
          "CO1": 4.3,
          "CO2": 5.0,
          "CO3": 3.1,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI023",
          "studentName": "Student 23",
          "obtainedMarks": 16.2,
          "CO1": 4.4,
          "CO2": 3.9,
          "CO3": 4.4,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI024",
          "studentName": "Student 24",
          "obtainedMarks": 14.6,
          "CO1": 5.0,
          "CO2": 4.0,
          "CO3": 2.4,
          "CO4": 3.2
        },
        {
          "studentId": "24PCEAI025",
          "studentName": "Student 25",
          "obtainedMarks": 16.8,
          "CO1": 3.6,
          "CO2": 4.4,
          "CO3": 4.5,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI026",
          "studentName": "Student 26",
          "obtainedMarks": 13.7,
          "CO1": 3.6,
          "CO2": 4.2,
          "CO3": 1.9,
          "CO4": 4.0
        },
        {
          "studentId": "24PCEAI027",
          "studentName": "Student 27",
          "obtainedMarks": 16.3,
          "CO1": 4.1,
          "CO2": 4.9,
          "CO3": 4.0,
          "CO4": 3.3
        },
        {
          "studentId": "24PCEAI028",
          "studentName": "Student 28",
          "obtainedMarks": 17.0,
          "CO1": 4.9,
          "CO2": 5.0,
          "CO3": 3.5,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI029",
          "studentName": "Student 29",
          "obtainedMarks": 15.2,
          "CO1": 4.5,
          "CO2": 3.1,
          "CO3": 5.0,
          "CO4": 2.6
        },
        {
          "studentId": "24PCEAI030",
          "studentName": "Student 30",
          "obtainedMarks": 16.6,
          "CO1": 3.7,
          "CO2": 3.9,
          "CO3": 4.0,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI031",
          "studentName": "Student 31",
          "obtainedMarks": 15.9,
          "CO1": 4.0,
          "CO2": 4.1,
          "CO3": 2.9,
          "CO4": 4.9
        },
        {
          "studentId": "24PCEAI032",
          "studentName": "Student 32",
          "obtainedMarks": 15.1,
          "CO1": 3.8,
          "CO2": 4.3,
          "CO3": 3.3,
          "CO4": 3.7
        },
        {
          "studentId": "24PCEAI033",
          "studentName": "Student 33",
          "obtainedMarks": 12.8,
          "CO1": 4.1,
          "CO2": 3.2,
          "CO3": 3.8,
          "CO4": 1.7
        },
        {
          "studentId": "24PCEAI034",
          "studentName": "Student 34",
          "obtainedMarks": 18.0,
          "CO1": 4.5,
          "CO2": 4.1,
          "CO3": 4.7,
          "CO4": 4.7
        },
        {
          "studentId": "24PCEAI035",
          "studentName": "Student 35",
          "obtainedMarks": 16.7,
          "CO1": 3.7,
          "CO2": 5.0,
          "CO3": 4.7,
          "CO4": 3.3
        },
        {
          "studentId": "24PCEAI036",
          "studentName": "Student 36",
          "obtainedMarks": 14.4,
          "CO1": 3.5,
          "CO2": 4.3,
          "CO3": 3.0,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI037",
          "studentName": "Student 37",
          "obtainedMarks": 13.8,
          "CO1": 3.3,
          "CO2": 3.8,
          "CO3": 2.5,
          "CO4": 4.2
        },
        {
          "studentId": "24PCEAI038",
          "studentName": "Student 38",
          "obtainedMarks": 17.2,
          "CO1": 4.4,
          "CO2": 5.0,
          "CO3": 2.8,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI039",
          "studentName": "Student 39",
          "obtainedMarks": 15.1,
          "CO1": 4.5,
          "CO2": 4.3,
          "CO3": 3.5,
          "CO4": 2.8
        },
        {
          "studentId": "24PCEAI040",
          "studentName": "Student 40",
          "obtainedMarks": 14.8,
          "CO1": 2.9,
          "CO2": 3.7,
          "CO3": 4.0,
          "CO4": 4.2
        },
        {
          "studentId": "24PCEAI041",
          "studentName": "Student 41",
          "obtainedMarks": 15.5,
          "CO1": 5.0,
          "CO2": 3.8,
          "CO3": 3.6,
          "CO4": 3.1
        },
        {
          "studentId": "24PCEAI042",
          "studentName": "Student 42",
          "obtainedMarks": 17.6,
          "CO1": 5.0,
          "CO2": 4.5,
          "CO3": 4.3,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI043",
          "studentName": "Student 43",
          "obtainedMarks": 14.3,
          "CO1": 4.7,
          "CO2": 4.0,
          "CO3": 2.9,
          "CO4": 2.7
        },
        {
          "studentId": "24PCEAI044",
          "studentName": "Student 44",
          "obtainedMarks": 15.2,
          "CO1": 4.2,
          "CO2": 5.0,
          "CO3": 3.5,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI045",
          "studentName": "Student 45",
          "obtainedMarks": 15.1,
          "CO1": 4.4,
          "CO2": 4.6,
          "CO3": 3.8,
          "CO4": 2.3
        },
        {
          "studentId": "24PCEAI046",
          "studentName": "Student 46",
          "obtainedMarks": 16.9,
          "CO1": 5.0,
          "CO2": 5.0,
          "CO3": 4.4,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI047",
          "studentName": "Student 47",
          "obtainedMarks": 15.4,
          "CO1": 3.8,
          "CO2": 4.0,
          "CO3": 3.3,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI048",
          "studentName": "Student 48",
          "obtainedMarks": 16.4,
          "CO1": 3.4,
          "CO2": 4.5,
          "CO3": 5.0,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI049",
          "studentName": "Student 49",
          "obtainedMarks": 16.4,
          "CO1": 5.0,
          "CO2": 5.0,
          "CO3": 3.3,
          "CO4": 3.1
        },
        {
          "studentId": "24PCEAI050",
          "studentName": "Student 50",
          "obtainedMarks": 16.9,
          "CO1": 3.9,
          "CO2": 5.0,
          "CO3": 4.5,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI051",
          "studentName": "Student 51",
          "obtainedMarks": 11.4,
          "CO1": 4.0,
          "CO2": 4.7,
          "CO3": 1.0,
          "CO4": 1.7
        },
        {
          "studentId": "24PCEAI052",
          "studentName": "Student 52",
          "obtainedMarks": 13.7,
          "CO1": 4.1,
          "CO2": 3.8,
          "CO3": 3.8,
          "CO4": 2.0
        },
        {
          "studentId": "24PCEAI053",
          "studentName": "Student 53",
          "obtainedMarks": 13.4,
          "CO1": 3.3,
          "CO2": 3.9,
          "CO3": 3.6,
          "CO4": 2.6
        },
        {
          "studentId": "24PCEAI054",
          "studentName": "Student 54",
          "obtainedMarks": 14.0,
          "CO1": 3.9,
          "CO2": 2.7,
          "CO3": 4.0,
          "CO4": 3.4
        },
        {
          "studentId": "24PCEAI055",
          "studentName": "Student 55",
          "obtainedMarks": 17.5,
          "CO1": 5.0,
          "CO2": 4.4,
          "CO3": 3.6,
          "CO4": 4.5
        },
        {
          "studentId": "24PCEAI056",
          "studentName": "Student 56",
          "obtainedMarks": 17.4,
          "CO1": 4.1,
          "CO2": 4.6,
          "CO3": 5.0,
          "CO4": 3.7
        },
        {
          "studentId": "24PCEAI057",
          "studentName": "Student 57",
          "obtainedMarks": 13.4,
          "CO1": 3.6,
          "CO2": 4.1,
          "CO3": 2.7,
          "CO4": 3.0
        },
        {
          "studentId": "24PCEAI058",
          "studentName": "Student 58",
          "obtainedMarks": 14.9,
          "CO1": 3.8,
          "CO2": 5.0,
          "CO3": 3.1,
          "CO4": 3.0
        },
        {
          "studentId": "24PCEAI059",
          "studentName": "Student 59",
          "obtainedMarks": 16.2,
          "CO1": 4.1,
          "CO2": 3.7,
          "CO3": 3.4,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI060",
          "studentName": "Student 60",
          "obtainedMarks": 16.0,
          "CO1": 3.9,
          "CO2": 4.3,
          "CO3": 4.3,
          "CO4": 3.5
        }
      ]
    },
    {
      "name": "Continuous Assignments",
      "type": "Direct",
      "category": "Assignment",
      "weight": 10,
      "maxMarks": 20,
      "coMaxMarks": {
        "CO1": 5,
        "CO2": 5,
        "CO3": 5,
        "CO4": 5
      },
      "studentMarks": [
        {
          "studentId": "24PCEAI001",
          "studentName": "Student 01",
          "obtainedMarks": 15.2,
          "CO1": 4.2,
          "CO2": 3.3,
          "CO3": 4.1,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI002",
          "studentName": "Student 02",
          "obtainedMarks": 15.8,
          "CO1": 4.6,
          "CO2": 3.3,
          "CO3": 3.7,
          "CO4": 4.2
        },
        {
          "studentId": "24PCEAI003",
          "studentName": "Student 03",
          "obtainedMarks": 15.6,
          "CO1": 4.6,
          "CO2": 3.5,
          "CO3": 4.5,
          "CO4": 3.0
        },
        {
          "studentId": "24PCEAI004",
          "studentName": "Student 04",
          "obtainedMarks": 15.4,
          "CO1": 4.2,
          "CO2": 5.0,
          "CO3": 3.3,
          "CO4": 2.9
        },
        {
          "studentId": "24PCEAI005",
          "studentName": "Student 05",
          "obtainedMarks": 18.0,
          "CO1": 4.1,
          "CO2": 4.6,
          "CO3": 4.3,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI006",
          "studentName": "Student 06",
          "obtainedMarks": 16.9,
          "CO1": 4.0,
          "CO2": 4.4,
          "CO3": 4.7,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI007",
          "studentName": "Student 07",
          "obtainedMarks": 15.7,
          "CO1": 5.0,
          "CO2": 4.3,
          "CO3": 3.5,
          "CO4": 2.9
        },
        {
          "studentId": "24PCEAI008",
          "studentName": "Student 08",
          "obtainedMarks": 16.2,
          "CO1": 4.1,
          "CO2": 5.0,
          "CO3": 3.6,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI009",
          "studentName": "Student 09",
          "obtainedMarks": 17.1,
          "CO1": 5.0,
          "CO2": 3.2,
          "CO3": 4.6,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI010",
          "studentName": "Student 10",
          "obtainedMarks": 17.8,
          "CO1": 4.4,
          "CO2": 4.7,
          "CO3": 4.9,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI011",
          "studentName": "Student 11",
          "obtainedMarks": 17.4,
          "CO1": 4.4,
          "CO2": 4.0,
          "CO3": 4.0,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI012",
          "studentName": "Student 12",
          "obtainedMarks": 15.5,
          "CO1": 4.2,
          "CO2": 3.3,
          "CO3": 4.2,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI013",
          "studentName": "Student 13",
          "obtainedMarks": 17.0,
          "CO1": 4.1,
          "CO2": 4.1,
          "CO3": 5.0,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI014",
          "studentName": "Student 14",
          "obtainedMarks": 16.3,
          "CO1": 3.8,
          "CO2": 4.4,
          "CO3": 5.0,
          "CO4": 3.1
        },
        {
          "studentId": "24PCEAI015",
          "studentName": "Student 15",
          "obtainedMarks": 18.3,
          "CO1": 5.0,
          "CO2": 5.0,
          "CO3": 4.3,
          "CO4": 4.0
        },
        {
          "studentId": "24PCEAI016",
          "studentName": "Student 16",
          "obtainedMarks": 18.0,
          "CO1": 4.5,
          "CO2": 5.0,
          "CO3": 3.9,
          "CO4": 4.6
        },
        {
          "studentId": "24PCEAI017",
          "studentName": "Student 17",
          "obtainedMarks": 16.1,
          "CO1": 5.0,
          "CO2": 3.4,
          "CO3": 3.6,
          "CO4": 4.1
        },
        {
          "studentId": "24PCEAI018",
          "studentName": "Student 18",
          "obtainedMarks": 18.2,
          "CO1": 4.8,
          "CO2": 4.7,
          "CO3": 3.8,
          "CO4": 4.9
        },
        {
          "studentId": "24PCEAI019",
          "studentName": "Student 19",
          "obtainedMarks": 14.5,
          "CO1": 4.0,
          "CO2": 3.8,
          "CO3": 3.9,
          "CO4": 2.8
        },
        {
          "studentId": "24PCEAI020",
          "studentName": "Student 20",
          "obtainedMarks": 15.5,
          "CO1": 4.6,
          "CO2": 3.1,
          "CO3": 4.3,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI021",
          "studentName": "Student 21",
          "obtainedMarks": 17.5,
          "CO1": 5.0,
          "CO2": 4.4,
          "CO3": 3.1,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI022",
          "studentName": "Student 22",
          "obtainedMarks": 16.5,
          "CO1": 4.4,
          "CO2": 3.8,
          "CO3": 4.4,
          "CO4": 3.9
        },
        {
          "studentId": "24PCEAI023",
          "studentName": "Student 23",
          "obtainedMarks": 17.6,
          "CO1": 4.7,
          "CO2": 4.1,
          "CO3": 4.5,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI024",
          "studentName": "Student 24",
          "obtainedMarks": 15.3,
          "CO1": 4.3,
          "CO2": 3.3,
          "CO3": 3.7,
          "CO4": 4.0
        },
        {
          "studentId": "24PCEAI025",
          "studentName": "Student 25",
          "obtainedMarks": 16.8,
          "CO1": 5.0,
          "CO2": 3.9,
          "CO3": 4.7,
          "CO4": 3.2
        },
        {
          "studentId": "24PCEAI026",
          "studentName": "Student 26",
          "obtainedMarks": 17.1,
          "CO1": 4.4,
          "CO2": 3.8,
          "CO3": 4.6,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI027",
          "studentName": "Student 27",
          "obtainedMarks": 17.6,
          "CO1": 3.7,
          "CO2": 4.6,
          "CO3": 4.3,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI028",
          "studentName": "Student 28",
          "obtainedMarks": 16.2,
          "CO1": 4.3,
          "CO2": 5.0,
          "CO3": 2.7,
          "CO4": 4.2
        },
        {
          "studentId": "24PCEAI029",
          "studentName": "Student 29",
          "obtainedMarks": 17.0,
          "CO1": 3.9,
          "CO2": 4.3,
          "CO3": 3.9,
          "CO4": 4.9
        },
        {
          "studentId": "24PCEAI030",
          "studentName": "Student 30",
          "obtainedMarks": 15.8,
          "CO1": 4.3,
          "CO2": 4.0,
          "CO3": 3.2,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI031",
          "studentName": "Student 31",
          "obtainedMarks": 15.3,
          "CO1": 5.0,
          "CO2": 3.0,
          "CO3": 2.9,
          "CO4": 4.4
        },
        {
          "studentId": "24PCEAI032",
          "studentName": "Student 32",
          "obtainedMarks": 15.9,
          "CO1": 4.2,
          "CO2": 4.1,
          "CO3": 3.2,
          "CO4": 4.4
        },
        {
          "studentId": "24PCEAI033",
          "studentName": "Student 33",
          "obtainedMarks": 17.4,
          "CO1": 4.3,
          "CO2": 4.4,
          "CO3": 4.8,
          "CO4": 3.9
        },
        {
          "studentId": "24PCEAI034",
          "studentName": "Student 34",
          "obtainedMarks": 14.0,
          "CO1": 4.0,
          "CO2": 4.0,
          "CO3": 3.5,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI035",
          "studentName": "Student 35",
          "obtainedMarks": 14.6,
          "CO1": 4.3,
          "CO2": 4.0,
          "CO3": 3.5,
          "CO4": 2.8
        },
        {
          "studentId": "24PCEAI036",
          "studentName": "Student 36",
          "obtainedMarks": 18.1,
          "CO1": 4.8,
          "CO2": 3.3,
          "CO3": 5.0,
          "CO4": 5.0
        },
        {
          "studentId": "24PCEAI037",
          "studentName": "Student 37",
          "obtainedMarks": 16.7,
          "CO1": 4.2,
          "CO2": 5.0,
          "CO3": 4.0,
          "CO4": 3.5
        },
        {
          "studentId": "24PCEAI038",
          "studentName": "Student 38",
          "obtainedMarks": 16.8,
          "CO1": 4.2,
          "CO2": 3.7,
          "CO3": 5.0,
          "CO4": 3.9
        },
        {
          "studentId": "24PCEAI039",
          "studentName": "Student 39",
          "obtainedMarks": 14.5,
          "CO1": 3.8,
          "CO2": 3.9,
          "CO3": 3.2,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI040",
          "studentName": "Student 40",
          "obtainedMarks": 16.2,
          "CO1": 3.5,
          "CO2": 4.3,
          "CO3": 4.7,
          "CO4": 3.7
        },
        {
          "studentId": "24PCEAI041",
          "studentName": "Student 41",
          "obtainedMarks": 16.0,
          "CO1": 4.7,
          "CO2": 3.7,
          "CO3": 4.5,
          "CO4": 3.1
        },
        {
          "studentId": "24PCEAI042",
          "studentName": "Student 42",
          "obtainedMarks": 16.0,
          "CO1": 3.9,
          "CO2": 4.0,
          "CO3": 4.3,
          "CO4": 3.8
        },
        {
          "studentId": "24PCEAI043",
          "studentName": "Student 43",
          "obtainedMarks": 15.2,
          "CO1": 4.2,
          "CO2": 2.7,
          "CO3": 4.0,
          "CO4": 4.3
        },
        {
          "studentId": "24PCEAI044",
          "studentName": "Student 44",
          "obtainedMarks": 13.6,
          "CO1": 3.9,
          "CO2": 2.9,
          "CO3": 4.1,
          "CO4": 2.7
        },
        {
          "studentId": "24PCEAI045",
          "studentName": "Student 45",
          "obtainedMarks": 14.9,
          "CO1": 4.2,
          "CO2": 4.5,
          "CO3": 3.5,
          "CO4": 2.7
        },
        {
          "studentId": "24PCEAI046",
          "studentName": "Student 46",
          "obtainedMarks": 15.3,
          "CO1": 5.0,
          "CO2": 3.5,
          "CO3": 3.6,
          "CO4": 3.2
        },
        {
          "studentId": "24PCEAI047",
          "studentName": "Student 47",
          "obtainedMarks": 15.3,
          "CO1": 3.8,
          "CO2": 3.2,
          "CO3": 3.4,
          "CO4": 4.9
        },
        {
          "studentId": "24PCEAI048",
          "studentName": "Student 48",
          "obtainedMarks": 16.5,
          "CO1": 3.8,
          "CO2": 4.0,
          "CO3": 4.2,
          "CO4": 4.5
        },
        {
          "studentId": "24PCEAI049",
          "studentName": "Student 49",
          "obtainedMarks": 16.7,
          "CO1": 4.6,
          "CO2": 4.8,
          "CO3": 3.6,
          "CO4": 3.7
        },
        {
          "studentId": "24PCEAI050",
          "studentName": "Student 50",
          "obtainedMarks": 15.8,
          "CO1": 3.8,
          "CO2": 4.0,
          "CO3": 4.6,
          "CO4": 3.4
        },
        {
          "studentId": "24PCEAI051",
          "studentName": "Student 51",
          "obtainedMarks": 15.1,
          "CO1": 4.0,
          "CO2": 4.2,
          "CO3": 3.3,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI052",
          "studentName": "Student 52",
          "obtainedMarks": 13.9,
          "CO1": 4.5,
          "CO2": 3.7,
          "CO3": 3.2,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI053",
          "studentName": "Student 53",
          "obtainedMarks": 14.3,
          "CO1": 4.1,
          "CO2": 3.9,
          "CO3": 2.1,
          "CO4": 4.2
        },
        {
          "studentId": "24PCEAI054",
          "studentName": "Student 54",
          "obtainedMarks": 17.0,
          "CO1": 4.9,
          "CO2": 4.6,
          "CO3": 5.0,
          "CO4": 2.5
        },
        {
          "studentId": "24PCEAI055",
          "studentName": "Student 55",
          "obtainedMarks": 15.5,
          "CO1": 4.7,
          "CO2": 4.8,
          "CO3": 2.8,
          "CO4": 3.2
        },
        {
          "studentId": "24PCEAI056",
          "studentName": "Student 56",
          "obtainedMarks": 17.4,
          "CO1": 4.9,
          "CO2": 3.7,
          "CO3": 4.3,
          "CO4": 4.5
        },
        {
          "studentId": "24PCEAI057",
          "studentName": "Student 57",
          "obtainedMarks": 17.4,
          "CO1": 4.7,
          "CO2": 4.2,
          "CO3": 4.9,
          "CO4": 3.6
        },
        {
          "studentId": "24PCEAI058",
          "studentName": "Student 58",
          "obtainedMarks": 13.5,
          "CO1": 3.8,
          "CO2": 3.6,
          "CO3": 3.4,
          "CO4": 2.7
        },
        {
          "studentId": "24PCEAI059",
          "studentName": "Student 59",
          "obtainedMarks": 14.3,
          "CO1": 4.4,
          "CO2": 4.5,
          "CO3": 2.1,
          "CO4": 3.3
        },
        {
          "studentId": "24PCEAI060",
          "studentName": "Student 60",
          "obtainedMarks": 14.2,
          "CO1": 5.0,
          "CO2": 4.0,
          "CO3": 3.6,
          "CO4": 1.6
        }
      ]
    },
    {
      "name": "Mid-Term Examination I",
      "type": "Direct",
      "category": "Midterm",
      "weight": 30,
      "maxMarks": 60,
      "coMaxMarks": {
        "CO1": 30,
        "CO2": 30
      },
      "studentMarks": [
        {
          "studentId": "24PCEAI001",
          "studentName": "Student 01",
          "obtainedMarks": 47.3,
          "CO1": 23.6,
          "CO2": 23.7
        },
        {
          "studentId": "24PCEAI002",
          "studentName": "Student 02",
          "obtainedMarks": 50.1,
          "CO1": 28.0,
          "CO2": 22.1
        },
        {
          "studentId": "24PCEAI003",
          "studentName": "Student 03",
          "obtainedMarks": 46.1,
          "CO1": 24.2,
          "CO2": 21.9
        },
        {
          "studentId": "24PCEAI004",
          "studentName": "Student 04",
          "obtainedMarks": 57.2,
          "CO1": 27.6,
          "CO2": 29.6
        },
        {
          "studentId": "24PCEAI005",
          "studentName": "Student 05",
          "obtainedMarks": 47.5,
          "CO1": 27.0,
          "CO2": 20.5
        },
        {
          "studentId": "24PCEAI006",
          "studentName": "Student 06",
          "obtainedMarks": 49.5,
          "CO1": 25.5,
          "CO2": 24.0
        },
        {
          "studentId": "24PCEAI007",
          "studentName": "Student 07",
          "obtainedMarks": 53.5,
          "CO1": 23.9,
          "CO2": 29.6
        },
        {
          "studentId": "24PCEAI008",
          "studentName": "Student 08",
          "obtainedMarks": 42.5,
          "CO1": 24.9,
          "CO2": 17.6
        },
        {
          "studentId": "24PCEAI009",
          "studentName": "Student 09",
          "obtainedMarks": 56.4,
          "CO1": 30.0,
          "CO2": 26.4
        },
        {
          "studentId": "24PCEAI010",
          "studentName": "Student 10",
          "obtainedMarks": 45.3,
          "CO1": 20.0,
          "CO2": 25.3
        },
        {
          "studentId": "24PCEAI011",
          "studentName": "Student 11",
          "obtainedMarks": 50.5,
          "CO1": 25.0,
          "CO2": 25.5
        },
        {
          "studentId": "24PCEAI012",
          "studentName": "Student 12",
          "obtainedMarks": 47.1,
          "CO1": 21.5,
          "CO2": 25.6
        },
        {
          "studentId": "24PCEAI013",
          "studentName": "Student 13",
          "obtainedMarks": 51.2,
          "CO1": 30.0,
          "CO2": 21.2
        },
        {
          "studentId": "24PCEAI014",
          "studentName": "Student 14",
          "obtainedMarks": 39.2,
          "CO1": 18.5,
          "CO2": 20.7
        },
        {
          "studentId": "24PCEAI015",
          "studentName": "Student 15",
          "obtainedMarks": 38.9,
          "CO1": 19.5,
          "CO2": 19.4
        },
        {
          "studentId": "24PCEAI016",
          "studentName": "Student 16",
          "obtainedMarks": 42.8,
          "CO1": 22.9,
          "CO2": 19.9
        },
        {
          "studentId": "24PCEAI017",
          "studentName": "Student 17",
          "obtainedMarks": 44.7,
          "CO1": 27.6,
          "CO2": 17.1
        },
        {
          "studentId": "24PCEAI018",
          "studentName": "Student 18",
          "obtainedMarks": 44.2,
          "CO1": 24.0,
          "CO2": 20.2
        },
        {
          "studentId": "24PCEAI019",
          "studentName": "Student 19",
          "obtainedMarks": 47.5,
          "CO1": 24.0,
          "CO2": 23.5
        },
        {
          "studentId": "24PCEAI020",
          "studentName": "Student 20",
          "obtainedMarks": 49.8,
          "CO1": 24.5,
          "CO2": 25.3
        },
        {
          "studentId": "24PCEAI021",
          "studentName": "Student 21",
          "obtainedMarks": 41.8,
          "CO1": 27.1,
          "CO2": 14.7
        },
        {
          "studentId": "24PCEAI022",
          "studentName": "Student 22",
          "obtainedMarks": 50.7,
          "CO1": 20.7,
          "CO2": 30.0
        },
        {
          "studentId": "24PCEAI023",
          "studentName": "Student 23",
          "obtainedMarks": 43.3,
          "CO1": 24.0,
          "CO2": 19.3
        },
        {
          "studentId": "24PCEAI024",
          "studentName": "Student 24",
          "obtainedMarks": 42.4,
          "CO1": 22.7,
          "CO2": 19.7
        },
        {
          "studentId": "24PCEAI025",
          "studentName": "Student 25",
          "obtainedMarks": 51.5,
          "CO1": 22.9,
          "CO2": 28.6
        },
        {
          "studentId": "24PCEAI026",
          "studentName": "Student 26",
          "obtainedMarks": 42.3,
          "CO1": 22.1,
          "CO2": 20.2
        },
        {
          "studentId": "24PCEAI027",
          "studentName": "Student 27",
          "obtainedMarks": 44.8,
          "CO1": 21.5,
          "CO2": 23.3
        },
        {
          "studentId": "24PCEAI028",
          "studentName": "Student 28",
          "obtainedMarks": 30.2,
          "CO1": 18.6,
          "CO2": 11.6
        },
        {
          "studentId": "24PCEAI029",
          "studentName": "Student 29",
          "obtainedMarks": 42.8,
          "CO1": 25.0,
          "CO2": 17.8
        },
        {
          "studentId": "24PCEAI030",
          "studentName": "Student 30",
          "obtainedMarks": 46.8,
          "CO1": 22.1,
          "CO2": 24.7
        },
        {
          "studentId": "24PCEAI031",
          "studentName": "Student 31",
          "obtainedMarks": 40.8,
          "CO1": 19.3,
          "CO2": 21.5
        },
        {
          "studentId": "24PCEAI032",
          "studentName": "Student 32",
          "obtainedMarks": 54.3,
          "CO1": 30.0,
          "CO2": 24.3
        },
        {
          "studentId": "24PCEAI033",
          "studentName": "Student 33",
          "obtainedMarks": 51.4,
          "CO1": 28.2,
          "CO2": 23.2
        },
        {
          "studentId": "24PCEAI034",
          "studentName": "Student 34",
          "obtainedMarks": 55.7,
          "CO1": 27.2,
          "CO2": 28.5
        },
        {
          "studentId": "24PCEAI035",
          "studentName": "Student 35",
          "obtainedMarks": 57.8,
          "CO1": 30.0,
          "CO2": 27.8
        },
        {
          "studentId": "24PCEAI036",
          "studentName": "Student 36",
          "obtainedMarks": 36.4,
          "CO1": 19.6,
          "CO2": 16.8
        },
        {
          "studentId": "24PCEAI037",
          "studentName": "Student 37",
          "obtainedMarks": 47.6,
          "CO1": 26.7,
          "CO2": 20.9
        },
        {
          "studentId": "24PCEAI038",
          "studentName": "Student 38",
          "obtainedMarks": 56.9,
          "CO1": 30.0,
          "CO2": 26.9
        },
        {
          "studentId": "24PCEAI039",
          "studentName": "Student 39",
          "obtainedMarks": 43.6,
          "CO1": 24.4,
          "CO2": 19.2
        },
        {
          "studentId": "24PCEAI040",
          "studentName": "Student 40",
          "obtainedMarks": 49.3,
          "CO1": 24.1,
          "CO2": 25.2
        },
        {
          "studentId": "24PCEAI041",
          "studentName": "Student 41",
          "obtainedMarks": 44.4,
          "CO1": 20.3,
          "CO2": 24.1
        },
        {
          "studentId": "24PCEAI042",
          "studentName": "Student 42",
          "obtainedMarks": 42.1,
          "CO1": 25.0,
          "CO2": 17.1
        },
        {
          "studentId": "24PCEAI043",
          "studentName": "Student 43",
          "obtainedMarks": 44.3,
          "CO1": 23.3,
          "CO2": 21.0
        },
        {
          "studentId": "24PCEAI044",
          "studentName": "Student 44",
          "obtainedMarks": 33.9,
          "CO1": 19.6,
          "CO2": 14.3
        },
        {
          "studentId": "24PCEAI045",
          "studentName": "Student 45",
          "obtainedMarks": 50.2,
          "CO1": 28.9,
          "CO2": 21.3
        },
        {
          "studentId": "24PCEAI046",
          "studentName": "Student 46",
          "obtainedMarks": 55.1,
          "CO1": 30.0,
          "CO2": 25.1
        },
        {
          "studentId": "24PCEAI047",
          "studentName": "Student 47",
          "obtainedMarks": 52.2,
          "CO1": 22.2,
          "CO2": 30.0
        },
        {
          "studentId": "24PCEAI048",
          "studentName": "Student 48",
          "obtainedMarks": 41.6,
          "CO1": 24.7,
          "CO2": 16.9
        },
        {
          "studentId": "24PCEAI049",
          "studentName": "Student 49",
          "obtainedMarks": 52.7,
          "CO1": 30.0,
          "CO2": 22.7
        },
        {
          "studentId": "24PCEAI050",
          "studentName": "Student 50",
          "obtainedMarks": 47.0,
          "CO1": 30.0,
          "CO2": 17.0
        },
        {
          "studentId": "24PCEAI051",
          "studentName": "Student 51",
          "obtainedMarks": 41.2,
          "CO1": 19.8,
          "CO2": 21.4
        },
        {
          "studentId": "24PCEAI052",
          "studentName": "Student 52",
          "obtainedMarks": 51.7,
          "CO1": 29.1,
          "CO2": 22.6
        },
        {
          "studentId": "24PCEAI053",
          "studentName": "Student 53",
          "obtainedMarks": 50.4,
          "CO1": 21.3,
          "CO2": 29.1
        },
        {
          "studentId": "24PCEAI054",
          "studentName": "Student 54",
          "obtainedMarks": 42.8,
          "CO1": 24.4,
          "CO2": 18.4
        },
        {
          "studentId": "24PCEAI055",
          "studentName": "Student 55",
          "obtainedMarks": 50.1,
          "CO1": 25.3,
          "CO2": 24.8
        },
        {
          "studentId": "24PCEAI056",
          "studentName": "Student 56",
          "obtainedMarks": 49.6,
          "CO1": 21.5,
          "CO2": 28.1
        },
        {
          "studentId": "24PCEAI057",
          "studentName": "Student 57",
          "obtainedMarks": 52.6,
          "CO1": 23.7,
          "CO2": 28.9
        },
        {
          "studentId": "24PCEAI058",
          "studentName": "Student 58",
          "obtainedMarks": 36.4,
          "CO1": 20.4,
          "CO2": 16.0
        },
        {
          "studentId": "24PCEAI059",
          "studentName": "Student 59",
          "obtainedMarks": 37.1,
          "CO1": 15.8,
          "CO2": 21.3
        },
        {
          "studentId": "24PCEAI060",
          "studentName": "Student 60",
          "obtainedMarks": 51.5,
          "CO1": 30.0,
          "CO2": 21.5
        }
      ]
    },
    {
      "name": "Mid-Term Examination II",
      "type": "Direct",
      "category": "Midterm",
      "weight": 30,
      "maxMarks": 60,
      "coMaxMarks": {
        "CO3": 30,
        "CO4": 30
      },
      "studentMarks": [
        {
          "studentId": "24PCEAI001",
          "studentName": "Student 01",
          "obtainedMarks": 51.2,
          "CO3": 23.6,
          "CO4": 27.6
        },
        {
          "studentId": "24PCEAI002",
          "studentName": "Student 02",
          "obtainedMarks": 47.3,
          "CO3": 24.3,
          "CO4": 23.0
        },
        {
          "studentId": "24PCEAI003",
          "studentName": "Student 03",
          "obtainedMarks": 48.9,
          "CO3": 23.0,
          "CO4": 25.9
        },
        {
          "studentId": "24PCEAI004",
          "studentName": "Student 04",
          "obtainedMarks": 50.9,
          "CO3": 24.9,
          "CO4": 26.0
        },
        {
          "studentId": "24PCEAI005",
          "studentName": "Student 05",
          "obtainedMarks": 37.4,
          "CO3": 19.8,
          "CO4": 17.6
        },
        {
          "studentId": "24PCEAI006",
          "studentName": "Student 06",
          "obtainedMarks": 54.0,
          "CO3": 27.7,
          "CO4": 26.3
        },
        {
          "studentId": "24PCEAI007",
          "studentName": "Student 07",
          "obtainedMarks": 51.6,
          "CO3": 26.4,
          "CO4": 25.2
        },
        {
          "studentId": "24PCEAI008",
          "studentName": "Student 08",
          "obtainedMarks": 39.4,
          "CO3": 23.6,
          "CO4": 15.8
        },
        {
          "studentId": "24PCEAI009",
          "studentName": "Student 09",
          "obtainedMarks": 41.9,
          "CO3": 22.7,
          "CO4": 19.2
        },
        {
          "studentId": "24PCEAI010",
          "studentName": "Student 10",
          "obtainedMarks": 49.3,
          "CO3": 25.0,
          "CO4": 24.3
        },
        {
          "studentId": "24PCEAI011",
          "studentName": "Student 11",
          "obtainedMarks": 47.4,
          "CO3": 28.2,
          "CO4": 19.2
        },
        {
          "studentId": "24PCEAI012",
          "studentName": "Student 12",
          "obtainedMarks": 43.7,
          "CO3": 24.8,
          "CO4": 18.9
        },
        {
          "studentId": "24PCEAI013",
          "studentName": "Student 13",
          "obtainedMarks": 43.5,
          "CO3": 24.2,
          "CO4": 19.3
        },
        {
          "studentId": "24PCEAI014",
          "studentName": "Student 14",
          "obtainedMarks": 50.1,
          "CO3": 24.8,
          "CO4": 25.3
        },
        {
          "studentId": "24PCEAI015",
          "studentName": "Student 15",
          "obtainedMarks": 47.0,
          "CO3": 22.7,
          "CO4": 24.3
        },
        {
          "studentId": "24PCEAI016",
          "studentName": "Student 16",
          "obtainedMarks": 48.7,
          "CO3": 19.3,
          "CO4": 29.4
        },
        {
          "studentId": "24PCEAI017",
          "studentName": "Student 17",
          "obtainedMarks": 24.0,
          "CO3": 11.7,
          "CO4": 12.3
        },
        {
          "studentId": "24PCEAI018",
          "studentName": "Student 18",
          "obtainedMarks": 38.9,
          "CO3": 20.0,
          "CO4": 18.9
        },
        {
          "studentId": "24PCEAI019",
          "studentName": "Student 19",
          "obtainedMarks": 56.5,
          "CO3": 30.0,
          "CO4": 26.5
        },
        {
          "studentId": "24PCEAI020",
          "studentName": "Student 20",
          "obtainedMarks": 36.0,
          "CO3": 24.4,
          "CO4": 11.6
        },
        {
          "studentId": "24PCEAI021",
          "studentName": "Student 21",
          "obtainedMarks": 42.0,
          "CO3": 23.9,
          "CO4": 18.1
        },
        {
          "studentId": "24PCEAI022",
          "studentName": "Student 22",
          "obtainedMarks": 47.3,
          "CO3": 26.3,
          "CO4": 21.0
        },
        {
          "studentId": "24PCEAI023",
          "studentName": "Student 23",
          "obtainedMarks": 36.1,
          "CO3": 18.0,
          "CO4": 18.1
        },
        {
          "studentId": "24PCEAI024",
          "studentName": "Student 24",
          "obtainedMarks": 48.9,
          "CO3": 18.9,
          "CO4": 30.0
        },
        {
          "studentId": "24PCEAI025",
          "studentName": "Student 25",
          "obtainedMarks": 48.2,
          "CO3": 26.4,
          "CO4": 21.8
        },
        {
          "studentId": "24PCEAI026",
          "studentName": "Student 26",
          "obtainedMarks": 40.0,
          "CO3": 25.8,
          "CO4": 14.2
        },
        {
          "studentId": "24PCEAI027",
          "studentName": "Student 27",
          "obtainedMarks": 43.6,
          "CO3": 22.2,
          "CO4": 21.4
        },
        {
          "studentId": "24PCEAI028",
          "studentName": "Student 28",
          "obtainedMarks": 27.7,
          "CO3": 12.8,
          "CO4": 14.9
        },
        {
          "studentId": "24PCEAI029",
          "studentName": "Student 29",
          "obtainedMarks": 38.7,
          "CO3": 19.8,
          "CO4": 18.9
        },
        {
          "studentId": "24PCEAI030",
          "studentName": "Student 30",
          "obtainedMarks": 40.4,
          "CO3": 13.4,
          "CO4": 27.0
        },
        {
          "studentId": "24PCEAI031",
          "studentName": "Student 31",
          "obtainedMarks": 48.4,
          "CO3": 23.1,
          "CO4": 25.3
        },
        {
          "studentId": "24PCEAI032",
          "studentName": "Student 32",
          "obtainedMarks": 52.0,
          "CO3": 26.0,
          "CO4": 26.0
        },
        {
          "studentId": "24PCEAI033",
          "studentName": "Student 33",
          "obtainedMarks": 32.3,
          "CO3": 17.6,
          "CO4": 14.7
        },
        {
          "studentId": "24PCEAI034",
          "studentName": "Student 34",
          "obtainedMarks": 41.8,
          "CO3": 22.5,
          "CO4": 19.3
        },
        {
          "studentId": "24PCEAI035",
          "studentName": "Student 35",
          "obtainedMarks": 42.6,
          "CO3": 26.3,
          "CO4": 16.3
        },
        {
          "studentId": "24PCEAI036",
          "studentName": "Student 36",
          "obtainedMarks": 37.7,
          "CO3": 21.1,
          "CO4": 16.6
        },
        {
          "studentId": "24PCEAI037",
          "studentName": "Student 37",
          "obtainedMarks": 39.4,
          "CO3": 16.1,
          "CO4": 23.3
        },
        {
          "studentId": "24PCEAI038",
          "studentName": "Student 38",
          "obtainedMarks": 36.8,
          "CO3": 14.4,
          "CO4": 22.4
        },
        {
          "studentId": "24PCEAI039",
          "studentName": "Student 39",
          "obtainedMarks": 39.4,
          "CO3": 21.4,
          "CO4": 18.0
        },
        {
          "studentId": "24PCEAI040",
          "studentName": "Student 40",
          "obtainedMarks": 48.9,
          "CO3": 23.7,
          "CO4": 25.2
        },
        {
          "studentId": "24PCEAI041",
          "studentName": "Student 41",
          "obtainedMarks": 46.4,
          "CO3": 23.1,
          "CO4": 23.3
        },
        {
          "studentId": "24PCEAI042",
          "studentName": "Student 42",
          "obtainedMarks": 41.7,
          "CO3": 23.4,
          "CO4": 18.3
        },
        {
          "studentId": "24PCEAI043",
          "studentName": "Student 43",
          "obtainedMarks": 47.0,
          "CO3": 23.4,
          "CO4": 23.6
        },
        {
          "studentId": "24PCEAI044",
          "studentName": "Student 44",
          "obtainedMarks": 41.7,
          "CO3": 17.1,
          "CO4": 24.6
        },
        {
          "studentId": "24PCEAI045",
          "studentName": "Student 45",
          "obtainedMarks": 42.4,
          "CO3": 20.5,
          "CO4": 21.9
        },
        {
          "studentId": "24PCEAI046",
          "studentName": "Student 46",
          "obtainedMarks": 38.7,
          "CO3": 15.6,
          "CO4": 23.1
        },
        {
          "studentId": "24PCEAI047",
          "studentName": "Student 47",
          "obtainedMarks": 40.9,
          "CO3": 24.9,
          "CO4": 16.0
        },
        {
          "studentId": "24PCEAI048",
          "studentName": "Student 48",
          "obtainedMarks": 41.1,
          "CO3": 22.7,
          "CO4": 18.4
        },
        {
          "studentId": "24PCEAI049",
          "studentName": "Student 49",
          "obtainedMarks": 42.6,
          "CO3": 20.2,
          "CO4": 22.4
        },
        {
          "studentId": "24PCEAI050",
          "studentName": "Student 50",
          "obtainedMarks": 51.1,
          "CO3": 21.1,
          "CO4": 30.0
        },
        {
          "studentId": "24PCEAI051",
          "studentName": "Student 51",
          "obtainedMarks": 41.4,
          "CO3": 18.4,
          "CO4": 23.0
        },
        {
          "studentId": "24PCEAI052",
          "studentName": "Student 52",
          "obtainedMarks": 51.2,
          "CO3": 28.0,
          "CO4": 23.2
        },
        {
          "studentId": "24PCEAI053",
          "studentName": "Student 53",
          "obtainedMarks": 30.9,
          "CO3": 17.0,
          "CO4": 13.9
        },
        {
          "studentId": "24PCEAI054",
          "studentName": "Student 54",
          "obtainedMarks": 53.9,
          "CO3": 28.0,
          "CO4": 25.9
        },
        {
          "studentId": "24PCEAI055",
          "studentName": "Student 55",
          "obtainedMarks": 43.9,
          "CO3": 27.1,
          "CO4": 16.8
        },
        {
          "studentId": "24PCEAI056",
          "studentName": "Student 56",
          "obtainedMarks": 37.1,
          "CO3": 19.3,
          "CO4": 17.8
        },
        {
          "studentId": "24PCEAI057",
          "studentName": "Student 57",
          "obtainedMarks": 33.6,
          "CO3": 19.4,
          "CO4": 14.2
        },
        {
          "studentId": "24PCEAI058",
          "studentName": "Student 58",
          "obtainedMarks": 29.3,
          "CO3": 15.3,
          "CO4": 14.0
        },
        {
          "studentId": "24PCEAI059",
          "studentName": "Student 59",
          "obtainedMarks": 42.7,
          "CO3": 24.3,
          "CO4": 18.4
        },
        {
          "studentId": "24PCEAI060",
          "studentName": "Student 60",
          "obtainedMarks": 45.3,
          "CO3": 16.9,
          "CO4": 28.4
        }
      ]
    },
    {
      "name": "RTU End Semester Examination (ESE)",
      "type": "Direct",
      "category": "University Exam",
      "weight": 20,
      "maxMarks": 100,
      "coMaxMarks": {
        "CO1": 25,
        "CO2": 25,
        "CO3": 25,
        "CO4": 25
      },
      "studentMarks": [
        {
          "studentId": "24PCEAI001",
          "studentName": "Student 01",
          "obtainedMarks": 65.2,
          "CO1": 21.5,
          "CO2": 19.0,
          "CO3": 13.4,
          "CO4": 11.3
        },
        {
          "studentId": "24PCEAI002",
          "studentName": "Student 02",
          "obtainedMarks": 64.3,
          "CO1": 21.9,
          "CO2": 14.4,
          "CO3": 18.9,
          "CO4": 9.1
        },
        {
          "studentId": "24PCEAI003",
          "studentName": "Student 03",
          "obtainedMarks": 78.6,
          "CO1": 21.4,
          "CO2": 19.9,
          "CO3": 19.2,
          "CO4": 18.1
        },
        {
          "studentId": "24PCEAI004",
          "studentName": "Student 04",
          "obtainedMarks": 66.4,
          "CO1": 24.2,
          "CO2": 18.2,
          "CO3": 10.5,
          "CO4": 13.5
        },
        {
          "studentId": "24PCEAI005",
          "studentName": "Student 05",
          "obtainedMarks": 74.4,
          "CO1": 22.5,
          "CO2": 16.4,
          "CO3": 16.2,
          "CO4": 19.3
        },
        {
          "studentId": "24PCEAI006",
          "studentName": "Student 06",
          "obtainedMarks": 72.9,
          "CO1": 20.2,
          "CO2": 14.8,
          "CO3": 20.3,
          "CO4": 17.6
        },
        {
          "studentId": "24PCEAI007",
          "studentName": "Student 07",
          "obtainedMarks": 64.4,
          "CO1": 10.9,
          "CO2": 21.3,
          "CO3": 18.8,
          "CO4": 13.4
        },
        {
          "studentId": "24PCEAI008",
          "studentName": "Student 08",
          "obtainedMarks": 83.1,
          "CO1": 22.3,
          "CO2": 18.6,
          "CO3": 25.0,
          "CO4": 17.2
        },
        {
          "studentId": "24PCEAI009",
          "studentName": "Student 09",
          "obtainedMarks": 74.8,
          "CO1": 14.8,
          "CO2": 19.3,
          "CO3": 15.7,
          "CO4": 25.0
        },
        {
          "studentId": "24PCEAI010",
          "studentName": "Student 10",
          "obtainedMarks": 75.5,
          "CO1": 16.7,
          "CO2": 22.9,
          "CO3": 16.9,
          "CO4": 19.0
        },
        {
          "studentId": "24PCEAI011",
          "studentName": "Student 11",
          "obtainedMarks": 63.6,
          "CO1": 13.2,
          "CO2": 19.7,
          "CO3": 17.5,
          "CO4": 13.2
        },
        {
          "studentId": "24PCEAI012",
          "studentName": "Student 12",
          "obtainedMarks": 74.2,
          "CO1": 20.6,
          "CO2": 22.5,
          "CO3": 13.5,
          "CO4": 17.6
        },
        {
          "studentId": "24PCEAI013",
          "studentName": "Student 13",
          "obtainedMarks": 67.7,
          "CO1": 16.8,
          "CO2": 18.8,
          "CO3": 15.3,
          "CO4": 16.8
        },
        {
          "studentId": "24PCEAI014",
          "studentName": "Student 14",
          "obtainedMarks": 65.0,
          "CO1": 23.7,
          "CO2": 17.6,
          "CO3": 9.8,
          "CO4": 13.9
        },
        {
          "studentId": "24PCEAI015",
          "studentName": "Student 15",
          "obtainedMarks": 62.1,
          "CO1": 21.2,
          "CO2": 16.8,
          "CO3": 11.7,
          "CO4": 12.4
        },
        {
          "studentId": "24PCEAI016",
          "studentName": "Student 16",
          "obtainedMarks": 84.0,
          "CO1": 22.7,
          "CO2": 20.5,
          "CO3": 25.0,
          "CO4": 15.8
        },
        {
          "studentId": "24PCEAI017",
          "studentName": "Student 17",
          "obtainedMarks": 67.5,
          "CO1": 19.0,
          "CO2": 18.2,
          "CO3": 17.9,
          "CO4": 12.4
        },
        {
          "studentId": "24PCEAI018",
          "studentName": "Student 18",
          "obtainedMarks": 62.6,
          "CO1": 11.6,
          "CO2": 19.2,
          "CO3": 17.5,
          "CO4": 14.3
        },
        {
          "studentId": "24PCEAI019",
          "studentName": "Student 19",
          "obtainedMarks": 68.8,
          "CO1": 22.8,
          "CO2": 15.9,
          "CO3": 19.3,
          "CO4": 10.8
        },
        {
          "studentId": "24PCEAI020",
          "studentName": "Student 20",
          "obtainedMarks": 83.1,
          "CO1": 15.1,
          "CO2": 21.5,
          "CO3": 22.0,
          "CO4": 24.5
        },
        {
          "studentId": "24PCEAI021",
          "studentName": "Student 21",
          "obtainedMarks": 68.2,
          "CO1": 19.6,
          "CO2": 16.8,
          "CO3": 22.3,
          "CO4": 9.5
        },
        {
          "studentId": "24PCEAI022",
          "studentName": "Student 22",
          "obtainedMarks": 69.5,
          "CO1": 17.0,
          "CO2": 15.6,
          "CO3": 21.7,
          "CO4": 15.2
        },
        {
          "studentId": "24PCEAI023",
          "studentName": "Student 23",
          "obtainedMarks": 77.0,
          "CO1": 15.8,
          "CO2": 21.9,
          "CO3": 16.3,
          "CO4": 23.0
        },
        {
          "studentId": "24PCEAI024",
          "studentName": "Student 24",
          "obtainedMarks": 69.1,
          "CO1": 18.6,
          "CO2": 15.4,
          "CO3": 14.9,
          "CO4": 20.2
        },
        {
          "studentId": "24PCEAI025",
          "studentName": "Student 25",
          "obtainedMarks": 61.3,
          "CO1": 15.0,
          "CO2": 20.7,
          "CO3": 13.9,
          "CO4": 11.7
        },
        {
          "studentId": "24PCEAI026",
          "studentName": "Student 26",
          "obtainedMarks": 67.9,
          "CO1": 18.0,
          "CO2": 16.2,
          "CO3": 16.8,
          "CO4": 16.9
        },
        {
          "studentId": "24PCEAI027",
          "studentName": "Student 27",
          "obtainedMarks": 70.1,
          "CO1": 19.2,
          "CO2": 12.1,
          "CO3": 20.0,
          "CO4": 18.8
        },
        {
          "studentId": "24PCEAI028",
          "studentName": "Student 28",
          "obtainedMarks": 64.4,
          "CO1": 22.9,
          "CO2": 15.3,
          "CO3": 15.5,
          "CO4": 10.7
        },
        {
          "studentId": "24PCEAI029",
          "studentName": "Student 29",
          "obtainedMarks": 77.6,
          "CO1": 21.7,
          "CO2": 20.1,
          "CO3": 16.0,
          "CO4": 19.8
        },
        {
          "studentId": "24PCEAI030",
          "studentName": "Student 30",
          "obtainedMarks": 60.9,
          "CO1": 14.5,
          "CO2": 15.6,
          "CO3": 20.9,
          "CO4": 9.9
        },
        {
          "studentId": "24PCEAI031",
          "studentName": "Student 31",
          "obtainedMarks": 72.3,
          "CO1": 18.4,
          "CO2": 19.0,
          "CO3": 13.2,
          "CO4": 21.7
        },
        {
          "studentId": "24PCEAI032",
          "studentName": "Student 32",
          "obtainedMarks": 79.4,
          "CO1": 22.4,
          "CO2": 19.8,
          "CO3": 17.4,
          "CO4": 19.8
        },
        {
          "studentId": "24PCEAI033",
          "studentName": "Student 33",
          "obtainedMarks": 63.4,
          "CO1": 15.8,
          "CO2": 13.4,
          "CO3": 19.2,
          "CO4": 15.0
        },
        {
          "studentId": "24PCEAI034",
          "studentName": "Student 34",
          "obtainedMarks": 66.4,
          "CO1": 23.0,
          "CO2": 9.7,
          "CO3": 17.2,
          "CO4": 16.5
        },
        {
          "studentId": "24PCEAI035",
          "studentName": "Student 35",
          "obtainedMarks": 79.1,
          "CO1": 25.0,
          "CO2": 25.0,
          "CO3": 17.3,
          "CO4": 11.8
        },
        {
          "studentId": "24PCEAI036",
          "studentName": "Student 36",
          "obtainedMarks": 66.6,
          "CO1": 18.3,
          "CO2": 8.8,
          "CO3": 15.5,
          "CO4": 24.0
        },
        {
          "studentId": "24PCEAI037",
          "studentName": "Student 37",
          "obtainedMarks": 69.5,
          "CO1": 18.6,
          "CO2": 19.2,
          "CO3": 18.1,
          "CO4": 13.6
        },
        {
          "studentId": "24PCEAI038",
          "studentName": "Student 38",
          "obtainedMarks": 56.4,
          "CO1": 17.4,
          "CO2": 13.5,
          "CO3": 9.1,
          "CO4": 16.4
        },
        {
          "studentId": "24PCEAI039",
          "studentName": "Student 39",
          "obtainedMarks": 74.9,
          "CO1": 19.2,
          "CO2": 20.5,
          "CO3": 17.2,
          "CO4": 18.0
        },
        {
          "studentId": "24PCEAI040",
          "studentName": "Student 40",
          "obtainedMarks": 67.0,
          "CO1": 19.5,
          "CO2": 19.2,
          "CO3": 13.2,
          "CO4": 15.1
        },
        {
          "studentId": "24PCEAI041",
          "studentName": "Student 41",
          "obtainedMarks": 70.1,
          "CO1": 22.9,
          "CO2": 17.0,
          "CO3": 18.4,
          "CO4": 11.8
        },
        {
          "studentId": "24PCEAI042",
          "studentName": "Student 42",
          "obtainedMarks": 61.1,
          "CO1": 15.4,
          "CO2": 18.0,
          "CO3": 8.7,
          "CO4": 19.0
        },
        {
          "studentId": "24PCEAI043",
          "studentName": "Student 43",
          "obtainedMarks": 69.1,
          "CO1": 23.0,
          "CO2": 18.7,
          "CO3": 13.6,
          "CO4": 13.8
        },
        {
          "studentId": "24PCEAI044",
          "studentName": "Student 44",
          "obtainedMarks": 58.2,
          "CO1": 14.6,
          "CO2": 12.0,
          "CO3": 17.2,
          "CO4": 14.4
        },
        {
          "studentId": "24PCEAI045",
          "studentName": "Student 45",
          "obtainedMarks": 76.5,
          "CO1": 22.8,
          "CO2": 19.6,
          "CO3": 15.1,
          "CO4": 19.0
        },
        {
          "studentId": "24PCEAI046",
          "studentName": "Student 46",
          "obtainedMarks": 62.5,
          "CO1": 21.1,
          "CO2": 17.4,
          "CO3": 11.4,
          "CO4": 12.6
        },
        {
          "studentId": "24PCEAI047",
          "studentName": "Student 47",
          "obtainedMarks": 72.4,
          "CO1": 16.3,
          "CO2": 19.5,
          "CO3": 11.6,
          "CO4": 25.0
        },
        {
          "studentId": "24PCEAI048",
          "studentName": "Student 48",
          "obtainedMarks": 56.5,
          "CO1": 11.6,
          "CO2": 15.9,
          "CO3": 10.5,
          "CO4": 18.5
        },
        {
          "studentId": "24PCEAI049",
          "studentName": "Student 49",
          "obtainedMarks": 62.1,
          "CO1": 21.2,
          "CO2": 14.7,
          "CO3": 15.5,
          "CO4": 10.7
        },
        {
          "studentId": "24PCEAI050",
          "studentName": "Student 50",
          "obtainedMarks": 59.5,
          "CO1": 12.2,
          "CO2": 23.1,
          "CO3": 8.7,
          "CO4": 15.5
        },
        {
          "studentId": "24PCEAI051",
          "studentName": "Student 51",
          "obtainedMarks": 73.4,
          "CO1": 21.2,
          "CO2": 24.0,
          "CO3": 13.7,
          "CO4": 14.5
        },
        {
          "studentId": "24PCEAI052",
          "studentName": "Student 52",
          "obtainedMarks": 59.9,
          "CO1": 13.2,
          "CO2": 14.5,
          "CO3": 19.7,
          "CO4": 12.5
        },
        {
          "studentId": "24PCEAI053",
          "studentName": "Student 53",
          "obtainedMarks": 68.4,
          "CO1": 23.4,
          "CO2": 12.6,
          "CO3": 13.8,
          "CO4": 18.6
        },
        {
          "studentId": "24PCEAI054",
          "studentName": "Student 54",
          "obtainedMarks": 57.6,
          "CO1": 21.8,
          "CO2": 15.6,
          "CO3": 13.4,
          "CO4": 6.8
        },
        {
          "studentId": "24PCEAI055",
          "studentName": "Student 55",
          "obtainedMarks": 83.8,
          "CO1": 19.6,
          "CO2": 25.0,
          "CO3": 19.4,
          "CO4": 19.8
        },
        {
          "studentId": "24PCEAI056",
          "studentName": "Student 56",
          "obtainedMarks": 82.1,
          "CO1": 19.2,
          "CO2": 25.0,
          "CO3": 17.8,
          "CO4": 20.1
        },
        {
          "studentId": "24PCEAI057",
          "studentName": "Student 57",
          "obtainedMarks": 67.5,
          "CO1": 23.8,
          "CO2": 20.2,
          "CO3": 7.4,
          "CO4": 16.1
        },
        {
          "studentId": "24PCEAI058",
          "studentName": "Student 58",
          "obtainedMarks": 62.8,
          "CO1": 17.4,
          "CO2": 16.0,
          "CO3": 11.3,
          "CO4": 18.1
        },
        {
          "studentId": "24PCEAI059",
          "studentName": "Student 59",
          "obtainedMarks": 63.5,
          "CO1": 21.0,
          "CO2": 14.7,
          "CO3": 18.9,
          "CO4": 8.9
        },
        {
          "studentId": "24PCEAI060",
          "studentName": "Student 60",
          "obtainedMarks": 70.8,
          "CO1": 23.5,
          "CO2": 19.0,
          "CO3": 10.5,
          "CO4": 17.8
        }
      ]
    }
  ],
  "attainmentConfig": {
    "directWeightage": 80,
    "indirectWeightage": 20,
    "targetAttainment": 70,
    "passingThreshold": 60,
    "level1Threshold": 40,
    "level2Threshold": 60,
    "level3Threshold": 70
  },
  "indirectAttainment": {
    "CO1": 75,
    "CO2": 72,
    "CO3": 78,
    "CO4": 70
  },
  "gapActions": [
    {
      "gap": "Coding and Numerical part in ANOVA and Time Series needs more practice.",
      "reason": "Students found mathematical derivation and multi-variate indexing challenging in timed examinations.",
      "action": "Extra classes for coding in Python will be scheduled with hands-on practice problems.",
      "timeline": "Next Semester (Aug-Sep 2026)",
      "responsibility": "Course Faculty & Lab Instructor"
    },
    {
      "gap": "Performance drop observed in CO3 and CO4 during University End-Semester Examination.",
      "reason": "Students struggled with descriptive scenario questions requiring synthesis of multiple algorithms.",
      "action": "Introduce model question papers, case-study assignments, and pre-exam mock tests.",
      "timeline": "Prior to University Examinations",
      "responsibility": "Subject Teacher"
    }
  ],
  "projects": [
    {
      "title": "Hospital Patient Mortality & Readmission Prediction",
      "groupMembers": [
        "24PCEAI001",
        "24PCEAI002",
        "24PCEAI003",
        "24PCEAI004"
      ],
      "mappedCOs": [
        "CO3",
        "CO4"
      ],
      "marks": 19
    },
    {
      "title": "Stock Price Volatility Forecasting with ARIMA & GARCH",
      "groupMembers": [
        "24PCEAI005",
        "24PCEAI006",
        "24PCEAI007"
      ],
      "mappedCOs": [
        "CO2",
        "CO3",
        "CO4"
      ],
      "marks": 18
    },
    {
      "title": "Customer Segmentation using K-Means and RFM Analysis",
      "groupMembers": [
        "24PCEAI008",
        "24PCEAI009",
        "24PCEAI010",
        "24PCEAI011"
      ],
      "mappedCOs": [
        "CO1",
        "CO2",
        "CO4"
      ],
      "marks": 20
    }
  ],
  "finalComments": {
    "facultyObservations": "Students demonstrated strong engagement in foundational Data Science concepts and Python implementations. Performance in internal assessments (Midterm I & II) was excellent, with strong attainment in CO1 and CO2.",
    "cqiComments": "Continuous Quality Improvement requires deepening practical statistical modeling. We will integrate Google Colab worksheets directly into regular lectures and conduct weekly coding sprints.",
    "remedialActivities": "Conducted 4 hours of dedicated doubt clearing sessions on ANOVA, non-parametric tests, and ARIMA diagnostics. Provided comprehensive solved numerical question banks.",
    "suggestionsForNext": "Recommend setting up a dedicated AI/Data Science hardware laboratory and expanding the syllabus to include an introduction to Large Language Model data pipelines."
  }
};

const ALL_POS = ['PO1','PO2','PO3','PO4','PO5','PO6','PO7','PO8','PO9','PO10','PO11','PO12'];
const ALL_PSOS = ['PSO1','PSO2','PSO3'];
const ALL_COLUMNS = [...ALL_POS, ...ALL_PSOS];

// Application state
let currentAssessmentCSV = null;
let currentCSVIndex = -1;
let currentCSVRawText = '';

// ============================================================
// Initialization
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  setupSectionNavigation();
  initDefaultData();
  setupFormListeners();
  updateProgress();
});

function initDefaultData() {
  const saved = localStorage.getItem('dossier_draft');
  if (saved) {
    try {
      loadDataIntoForm(JSON.parse(saved));
      showNotification('Restored draft from previous session', 'info');
      return;
    } catch (e) {
      console.warn('Could not parse saved draft:', e);
    }
  }

  // Default empty state with starter items
  addObjective('Understand the fundamental concepts of Data Science, distributions, and hypothesis testing.');
  addObjective('Explore parametric and non-parametric statistical methods for data analysis.');
  
  addCO({ id: 'CO1', code: 'CO1', description: 'Understand the Data Science process and describe the significance of data science.', targetAttainment: 3.0 });
  addCO({ id: 'CO2', code: 'CO2', description: 'Explain how data is collected, managed and stored for data science.', targetAttainment: 3.0 });
  addCO({ id: 'CO3', code: 'CO3', description: 'Build, and prepare data for use with a variety of statistical methods and models.', targetAttainment: 3.0 });
  addCO({ id: 'CO4', code: 'CO4', description: 'Analyze Data using various Visualization techniques.', targetAttainment: 3.0 });

  addUnit({ unitNo: 'Unit I', title: 'Descriptive Statistics & Overview of Data Science', hours: 6, contents: 'Sampling and Sampling Distributions, Point estimation, Confidence intervals' });
  addTextbook({ code: 'T1', title: 'Introduction to Data Science', authors: 'B. Uma Maheshwari, R. Sujatha', publisher: 'Wiley' });
  addReferenceBook({ code: 'R1', title: 'Data Science from Scratch', authors: 'Joel Grus', publisher: "O'Reilly" });
  addOnlineResource({ name: 'NPTEL NOC-IITM: Introduction to Data Science', url: 'https://nptel.ac.in/courses/106106212' });

  addAbcRow({ topic: 'Descriptive Statistics', unit: 'Unit I', category: 'A', importance: 'High', preparedness: 'Numerical problems and detailed notes', remarks: 'Covered in class' });
  addBloomsRow({ unit: 'Unit I', topic: 'Overview of Data Science & Sampling', level: 'Understand', coMapping: 'CO1' });
  
  renderMappingTable();
  renderIndirectAttainment();
}

// ============================================================
// Section Navigation & Scroll Observer
// ============================================================
function setupSectionNavigation() {
  const navContainer = document.getElementById('sectionNav');
  const sections = document.querySelectorAll('.form-section');

  sections.forEach(sec => {
    const secId = sec.id;
    const badge = sec.querySelector('.sec-badge')?.textContent || '';
    const title = sec.querySelector('h2')?.textContent || secId;

    const link = document.createElement('a');
    link.href = `#${secId}`;
    link.className = 'nav-item';
    link.innerHTML = `<span class="nav-icon">${badge}</span> <span>${title}</span>`;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      sec.scrollIntoView({ behavior: 'smooth' });
      document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
      link.classList.add('active');
    });
    navContainer.appendChild(link);
  });

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) {
        current = sec.id;
      }
    });
    if (current) {
      document.querySelectorAll('.nav-item').forEach(el => {
        el.classList.toggle('active', el.getAttribute('href') === `#${current}`);
      });
    }
  });
}

function setupFormListeners() {
  document.addEventListener('input', () => {
    updateProgress();
  });
}

function updateProgress() {
  const requiredInputs = [
    'institutionName', 'facultyName', 'courseName', 'courseCode',
    'branch', 'semester', 'directWeightage', 'targetAttainment', 'passingThreshold'
  ];

  let filled = 0;
  requiredInputs.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.value.trim().length > 0) filled++;
  });

  const coCount = document.querySelectorAll('.co-item').length;
  if (coCount > 0) filled += 2;
  const assessmentCount = document.querySelectorAll('.assessment-item').length;
  if (assessmentCount > 0) filled += 2;

  const total = requiredInputs.length + 4;
  const pct = Math.min(100, Math.round((filled / total) * 100));

  const pBar = document.getElementById('progressBar');
  const pText = document.getElementById('progressPct');
  if (pBar) pBar.style.width = pct + '%';
  if (pText) pText.textContent = pct + '%';
}

// ============================================================
// Sync Weightage Handler
// ============================================================
function syncWeightage() {
  const dw = document.getElementById('directWeightage');
  const iw = document.getElementById('indirectWeightage');
  if (!dw || !iw) return;
  let val = Number(dw.value);
  if (isNaN(val) || val < 0) val = 0;
  if (val > 100) val = 100;
  dw.value = val;
  iw.value = 100 - val;
}

// ============================================================
// Section B: Objectives, COs, Units, Books, Resources
// ============================================================
function addObjective(text = '') {
  const list = document.getElementById('objectivesList');
  const div = document.createElement('div');
  div.className = 'list-item-row';
  div.innerHTML = `
    <input type="text" class="objective-input" placeholder="e.g. Understand the fundamentals of..." value="${escapeAttr(text)}">
    <button type="button" class="btn btn-remove" onclick="this.parentElement.remove(); updateProgress();">✕</button>
  `;
  list.appendChild(div);
  updateProgress();
}

function addCO(data = {}) {
  const list = document.getElementById('coList');
  const count = list.children.length + 1;
  const coId = data.id || data.code || `CO${count}`;
  const desc = data.description || '';
  const target = data.targetAttainment || 3.0;

  const div = document.createElement('div');
  div.className = 'co-item';
  div.innerHTML = `
    <div class="co-item-header">
      <span class="item-label">${coId}</span>
      <button type="button" class="btn btn-remove" onclick="removeCO(this)">✕ Remove</button>
    </div>
    <div class="form-grid form-grid-2">
      <div class="form-group required">
        <label>CO Identifier</label>
        <input type="text" class="co-id-input" value="${escapeAttr(coId)}" onchange="onCOListChanged()">
      </div>
      <div class="form-group">
        <label>Target Attainment Level (1 - 3)</label>
        <input type="number" class="co-target-input" value="${target}" min="1" max="3" step="0.1">
      </div>
      <div class="form-group required" style="grid-column: span 2;">
        <label>Course Outcome Description</label>
        <textarea class="co-desc-input" rows="2" placeholder="Upon completion of this course, students will be able to...">${escapeAttr(desc)}</textarea>
      </div>
    </div>
  `;
  list.appendChild(div);
  onCOListChanged();
  updateProgress();
}

function removeCO(btn) {
  btn.closest('.co-item').remove();
  onCOListChanged();
  updateProgress();
}

function onCOListChanged() {
  renderMappingTable();
  renderIndirectAttainment();
  updateAssessmentCOOptions();
}

function getEnteredCOList() {
  const items = document.querySelectorAll('.co-item');
  const cos = [];
  items.forEach(item => {
    const id = item.querySelector('.co-id-input')?.value.trim();
    const desc = item.querySelector('.co-desc-input')?.value.trim();
    const target = Number(item.querySelector('.co-target-input')?.value || 3.0);
    if (id) cos.push({ id, code: id, description: desc, targetAttainment: target });
  });
  return cos;
}

function addUnit(data = {}) {
  const list = document.getElementById('unitList');
  const count = list.children.length + 1;
  const unitNo = data.unitNo || `Unit ${count}`;
  const title = data.title || '';
  const hours = data.hours || data.plannedHours || 8;
  const topics = Array.isArray(data.topics) ? data.topics.join('\n') : (data.contents || '');

  const div = document.createElement('div');
  div.className = 'unit-item';
  div.innerHTML = `
    <div class="unit-item-header">
      <span class="item-label">${unitNo}</span>
      <button type="button" class="btn btn-remove" onclick="this.closest('.unit-item').remove()">✕ Remove</button>
    </div>
    <div class="form-grid form-grid-3">
      <div class="form-group">
        <label>Unit Label</label>
        <input type="text" class="unit-no-input" value="${escapeAttr(unitNo)}">
      </div>
      <div class="form-group" style="grid-column: span 2;">
        <label>Unit Title</label>
        <input type="text" class="unit-title-input" value="${escapeAttr(title)}" placeholder="e.g. Descriptive Statistics & Hypothesis Testing">
      </div>
      <div class="form-group">
        <label>Planned Teaching Hours</label>
        <input type="number" class="unit-hours-input" value="${hours}" min="1">
      </div>
      <div class="form-group" style="grid-column: span 2;">
        <label>Topics / Syllabus Content</label>
        <textarea class="unit-topics-input" rows="3" placeholder="Enter topics covered in this unit...">${escapeAttr(topics)}</textarea>
      </div>
    </div>
  `;
  list.appendChild(div);
}

function addTextbook(data = {}) {
  const list = document.getElementById('textbookList');
  const div = document.createElement('div');
  div.className = 'list-item-row';
  div.innerHTML = `
    <input type="text" style="width:70px;" class="tb-code" placeholder="T1" value="${escapeAttr(data.code || 'T' + (list.children.length + 1))}">
    <input type="text" style="flex:2;" class="tb-title" placeholder="Book Title" value="${escapeAttr(data.title || '')}">
    <input type="text" style="flex:1;" class="tb-authors" placeholder="Authors" value="${escapeAttr(data.authors || '')}">
    <input type="text" style="flex:1;" class="tb-pub" placeholder="Publisher" value="${escapeAttr(data.publisher || '')}">
    <button type="button" class="btn btn-remove" onclick="this.parentElement.remove()">✕</button>
  `;
  list.appendChild(div);
}

function addReferenceBook(data = {}) {
  const list = document.getElementById('referenceBookList');
  const div = document.createElement('div');
  div.className = 'list-item-row';
  div.innerHTML = `
    <input type="text" style="width:70px;" class="rb-code" placeholder="R1" value="${escapeAttr(data.code || 'R' + (list.children.length + 1))}">
    <input type="text" style="flex:2;" class="rb-title" placeholder="Book Title" value="${escapeAttr(data.title || '')}">
    <input type="text" style="flex:1;" class="rb-authors" placeholder="Authors" value="${escapeAttr(data.authors || '')}">
    <input type="text" style="flex:1;" class="rb-pub" placeholder="Publisher" value="${escapeAttr(data.publisher || '')}">
    <button type="button" class="btn btn-remove" onclick="this.parentElement.remove()">✕</button>
  `;
  list.appendChild(div);
}

function addOnlineResource(data = {}) {
  const list = document.getElementById('onlineResourceList');
  const div = document.createElement('div');
  div.className = 'list-item-row';
  div.innerHTML = `
    <input type="text" style="flex:1;" class="res-name" placeholder="Resource Name / Platform" value="${escapeAttr(data.name || '')}">
    <input type="text" style="flex:2;" class="res-url" placeholder="https://..." value="${escapeAttr(data.url || '')}">
    <button type="button" class="btn btn-remove" onclick="this.parentElement.remove()">✕</button>
  `;
  list.appendChild(div);
}

// ============================================================
// Section C: ABC Analysis Table
// ============================================================
function addAbcRow(data = {}) {
  const tbody = document.getElementById('abcTableBody');
  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td><input type="text" class="abc-topic" value="${escapeAttr(data.topic || '')}" placeholder="Topic name"></td>
    <td><input type="text" class="abc-unit" value="${escapeAttr(data.unit || '')}" placeholder="Unit"></td>
    <td>
      <select class="abc-cat">
        <option value="A" ${data.category === 'A' ? 'selected' : ''}>A (Must Know)</option>
        <option value="B" ${data.category === 'B' || !data.category ? 'selected' : ''}>B (Desirable)</option>
        <option value="C" ${data.category === 'C' ? 'selected' : ''}>C (Nice to Know)</option>
      </select>
    </td>
    <td><input type="text" class="abc-imp" value="${escapeAttr(data.importance || '')}" placeholder="Importance"></td>
    <td><input type="text" class="abc-prep" value="${escapeAttr(data.studentPreparedness || data.preparedness || '')}" placeholder="Preparedness"></td>
    <td><input type="text" class="abc-rem" value="${escapeAttr(data.remarks || '')}" placeholder="Remarks"></td>
    <td><button type="button" class="btn btn-remove" onclick="this.closest('tr').remove()">✕</button></td>
  `;
  tbody.appendChild(tr);
}

// ============================================================
// Section D: Bloom's Taxonomy Table
// ============================================================
function addBloomsRow(data = {}) {
  const tbody = document.getElementById('bloomsTableBody');
  const tr = document.createElement('tr');
  const selectedCO = Array.isArray(data.coMapping) ? data.coMapping.join(', ') : (data.coMapping || 'CO1');

  tr.innerHTML = `
    <td><input type="text" class="bloom-unit" value="${escapeAttr(data.unit || '')}" placeholder="e.g. Unit I"></td>
    <td><input type="text" class="bloom-topic" value="${escapeAttr(data.topic || '')}" placeholder="Topic / Module"></td>
    <td>
      <select class="bloom-level">
        <option ${data.level === 'Remember' ? 'selected' : ''}>Remember</option>
        <option ${data.level === 'Understand' || !data.level ? 'selected' : ''}>Understand</option>
        <option ${data.level === 'Apply' ? 'selected' : ''}>Apply</option>
        <option ${data.level === 'Analyze' ? 'selected' : ''}>Analyze</option>
        <option ${data.level === 'Evaluate' ? 'selected' : ''}>Evaluate</option>
        <option ${data.level === 'Create' ? 'selected' : ''}>Create</option>
      </select>
    </td>
    <td><input type="text" class="bloom-co" value="${escapeAttr(selectedCO)}" placeholder="e.g. CO1, CO2"></td>
    <td><button type="button" class="btn btn-remove" onclick="this.closest('tr').remove()">✕</button></td>
  `;
  tbody.appendChild(tr);
}

// ============================================================
// Section E: Teaching and Learning Activities
// ============================================================
function addListItem(containerId, placeholder, val = '') {
  const list = document.getElementById(containerId);
  if (!list) return;
  const div = document.createElement('div');
  div.className = 'list-item-row';
  div.innerHTML = `
    <input type="text" class="activity-text" placeholder="${placeholder}..." value="${escapeAttr(val)}">
    <button type="button" class="btn btn-remove" onclick="this.parentElement.remove()">✕</button>
  `;
  list.appendChild(div);
}

// ============================================================
// Section F: CO-PO-PSO Mapping Matrix
// ============================================================
let savedMappingData = {};

function renderMappingTable() {
  const wrapper = document.getElementById('mappingTableWrapper');
  const cos = getEnteredCOList();

  if (cos.length === 0) {
    wrapper.innerHTML = '<p class="hint">Please add Course Outcomes in Section B first to build the mapping matrix.</p>';
    return;
  }

  let html = `
    <table class="mapping-table">
      <thead>
        <tr>
          <th>Course Outcome</th>
          ${ALL_COLUMNS.map(col => `<th>${col}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
  `;

  cos.forEach(co => {
    html += `<tr><td><strong>${co.id}</strong></td>`;
    ALL_COLUMNS.forEach(col => {
      const val = savedMappingData[co.id]?.[col] ?? '';
      html += `<td><input type="number" min="1" max="3" class="map-cell" data-co="${co.id}" data-col="${col}" value="${val !== null ? val : ''}" placeholder="-" onchange="onMappingCellChange(this)"></td>`;
    });
    html += `</tr>`;
  });

  html += `</tbody></table>`;
  wrapper.innerHTML = html;
  renderMappingJustifications();
}

function onMappingCellChange(input) {
  const co = input.dataset.co;
  const col = input.dataset.col;
  const val = input.value.trim() ? Number(input.value) : null;
  if (!savedMappingData[co]) savedMappingData[co] = {};
  savedMappingData[co][col] = val;
  renderMappingJustifications();
}

function renderMappingJustifications() {
  const container = document.getElementById('mappingJustifications');
  if (!container) return;
  const cos = getEnteredCOList();

  let html = '';
  cos.forEach(co => {
    const existing = savedMappingData[co.id]?.justification || '';
    html += `
      <div class="form-group" style="margin-bottom:12px;">
        <label><strong>${co.id} Justification</strong></label>
        <textarea class="map-justification" data-co="${co.id}" rows="2" placeholder="Briefly justify how ${co.id} maps to selected POs/PSOs...">${escapeAttr(existing)}</textarea>
      </div>
    `;
  });
  container.innerHTML = html;
}

// ============================================================
// Section G: Assessments & Student Marks
// ============================================================
let assessmentListState = [];

function addAssessment(data = null) {
  const container = document.getElementById('assessmentList');
  const index = assessmentListState.length;
  
  const initial = data || {
    name: `Assessment ${index + 1}`,
    type: 'Direct',
    category: 'Class Test',
    weight: 20,
    maxMarks: 20,
    coMaxMarks: {},
    studentMarks: [],
    csvContent: ''
  };

  assessmentListState.push(initial);
  renderSingleAssessment(index);
  updateProgress();
}

function renderSingleAssessment(index) {
  const container = document.getElementById('assessmentList');
  const a = assessmentListState[index];
  const cos = getEnteredCOList();

  const card = document.createElement('div');
  card.className = 'assessment-item';
  card.id = `assessment-card-${index}`;

  let coInputsHtml = cos.map(co => {
    const marks = a.coMaxMarks?.[co.id] ?? '';
    return `
      <div style="display:flex; align-items:center; gap:6px;">
        <span style="font-size:12px; font-weight:600; min-width:35px;">${co.id}:</span>
        <input type="number" min="0" max="${a.maxMarks || 100}" style="width:70px;" class="a-co-mark" data-co="${co.id}" value="${marks}" placeholder="Marks">
      </div>
    `;
  }).join('');

  const countDisplay = (a.studentMarks && a.studentMarks.length > 0)
    ? `${a.studentMarks.length} students`
    : (a.csvContent ? 'CSV Loaded (Pending n8n processing)' : '0 students');

  card.innerHTML = `
    <div class="assessment-header">
      <span class="item-label">${escapeAttr(a.name)}</span>
      <button type="button" class="btn btn-remove" onclick="removeAssessment(${index})">✕ Remove</button>
    </div>
    
    <div class="form-grid form-grid-3">
      <div class="form-group required">
        <label>Assessment Name</label>
        <input type="text" class="a-name" value="${escapeAttr(a.name)}" oninput="updateAssessmentHeader(${index}, this.value)">
      </div>
      <div class="form-group">
        <label>Category</label>
        <select class="a-cat">
          <option ${a.category === 'Midterm' || a.category === 'Mid-Term Examination I' ? 'selected' : ''}>Midterm</option>
          <option ${a.category === 'Class Test' || a.category === 'Open Book Test (OBT)' ? 'selected' : ''}>Class Test</option>
          <option ${a.category === 'Assignment' ? 'selected' : ''}>Assignment</option>
          <option ${a.category === 'Quiz' ? 'selected' : ''}>Quiz</option>
          <option ${a.category === 'University Exam' || a.category === 'RTU End Semester Examination (ESE)' ? 'selected' : ''}>University Exam</option>
        </select>
      </div>
      <div class="form-group required">
        <label>Max Marks</label>
        <input type="number" class="a-max-marks" min="1" value="${a.maxMarks || 20}">
      </div>
      <div class="form-group required">
        <label>Weightage (%)</label>
        <input type="number" class="a-weight" min="0" max="100" value="${a.weight || 20}">
      </div>
      <div class="form-group" style="grid-column: span 2;">
        <label>CO Marks Allocation</label>
        <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:4px;">
          ${coInputsHtml || '<span class="hint">No COs defined yet</span>'}
        </div>
      </div>
    </div>

    <div style="padding: 12px 0; border-top: 1px solid var(--border); display:flex; justify-content:space-between; align-items:center;">
      <div>
        <strong>Student Records:</strong> <span class="student-count-badge" id="student-count-${index}">${countDisplay}</span>
      </div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="btn btn-outline" onclick="openCSVModalForAssessment(${index})">📂 Upload CSV Marks</button>
        <button type="button" class="btn btn-outline" onclick="toggleStudentTable(${index})">👁️ View Marks</button>
      </div>
    </div>

    <div class="student-table-container" id="student-table-wrap-${index}" style="display:none; overflow-x:auto; margin-top:12px; max-height:250px;">
    </div>
  `;

  container.appendChild(card);
}

function updateAssessmentHeader(idx, name) {
  const card = document.getElementById(`assessment-card-${idx}`);
  if (card) {
    const label = card.querySelector('.item-label');
    if (label) label.textContent = name || 'Assessment';
  }
}

function removeAssessment(idx) {
  assessmentListState.splice(idx, 1);
  const container = document.getElementById('assessmentList');
  container.innerHTML = '';
  assessmentListState.forEach((_, i) => renderSingleAssessment(i));
  updateProgress();
}

function updateAssessmentCOOptions() {
  const cos = getEnteredCOList();
  assessmentListState.forEach((a, idx) => {
    const card = document.getElementById(`assessment-card-${idx}`);
    if (!card) return;
    const coContainer = card.querySelector('.a-co-mark')?.parentElement?.parentElement;
    if (coContainer) {
      coContainer.innerHTML = cos.map(co => {
        const marks = a.coMaxMarks?.[co.id] ?? '';
        return `
          <div style="display:flex; align-items:center; gap:6px;">
            <span style="font-size:12px; font-weight:600; min-width:35px;">${co.id}:</span>
            <input type="number" min="0" max="${a.maxMarks || 100}" style="width:70px;" class="a-co-mark" data-co="${co.id}" value="${marks}" placeholder="Marks">
          </div>
        `;
      }).join('');
    }
  });
}

function toggleStudentTable(idx) {
  const wrap = document.getElementById(`student-table-wrap-${idx}`);
  if (!wrap) return;
  if (wrap.style.display === 'none') {
    renderStudentMarksTable(idx);
    wrap.style.display = 'block';
  } else {
    wrap.style.display = 'none';
  }
}

function renderStudentMarksTable(idx) {
  const wrap = document.getElementById(`student-table-wrap-${idx}`);
  const a = assessmentListState[idx];
  const cos = getEnteredCOList();

  if (a.studentMarks && a.studentMarks.length > 0) {
    let html = `
      <table class="table-editor" style="font-size:12px; width:100%;">
        <thead>
          <tr>
            <th>Roll No / ID</th>
            <th>Student Name</th>
            <th>Total</th>
            ${cos.map(c => `<th>${c.id}</th>`).join('')}
          </tr>
        </thead>
        <tbody>
    `;

    a.studentMarks.slice(0, 100).forEach(s => {
      html += `
        <tr>
          <td>${escapeAttr(s.studentId || '')}</td>
          <td>${escapeAttr(s.studentName || '')}</td>
          <td>${s.obtainedMarks ?? s.totalMarks ?? '-'}</td>
          ${cos.map(c => `<td>${s[c.id] ?? s.coMarks?.[c.id] ?? '-'}</td>`).join('')}
        </tr>
      `;
    });

    if (a.studentMarks.length > 100) {
      html += `<tr><td colspan="${3 + cos.length}" style="text-align:center; color:#666;">Showing first 100 of ${a.studentMarks.length} students...</td></tr>`;
    }

    html += `</tbody></table>`;
    wrap.innerHTML = html;
    return;
  }

  if (a.csvContent) {
    wrap.innerHTML = `<pre style="font-size:11px; background:#fff; padding:10px; border:1px solid #e2e8f0; border-radius:4px; max-height:180px; overflow-y:auto;">${escapeAttr(a.csvContent.slice(0, 1000))}</pre><p class="hint">Raw CSV uploaded. Complete parsing and attainment calculations will be processed inside n8n.</p>`;
    return;
  }

  wrap.innerHTML = '<p class="hint" style="padding:10px;">No student marks added yet. Click Upload CSV Marks or load sample data.</p>';
}

// ============================================================
// CSV Upload Handler (Client-side raw preview, processing in n8n)
// ============================================================
function openCSVModalForAssessment(idx) {
  currentCSVIndex = idx;
  const modal = document.getElementById('csvModal');
  const body = document.getElementById('csvModalBody');
  
  body.innerHTML = `
    <div style="margin-bottom:16px;">
      <p style="font-size:13px; color:var(--text-secondary); margin-bottom:8px;">
        Select a CSV file containing student marks. The raw CSV will be uploaded and processed strictly inside the n8n backend workflow.
      </p>
      <input type="file" id="csvFileInput" accept=".csv" onchange="onCSVFileSelected(event)">
    </div>
    <div id="csvPreviewContainer" style="display:none; max-height:300px; overflow-y:auto;"></div>
  `;

  modal.style.display = 'flex';
}

function closeCSVModal() {
  const modal = document.getElementById('csvModal');
  if (modal) modal.style.display = 'none';
  currentAssessmentCSV = null;
  currentCSVIndex = -1;
  currentCSVRawText = '';
}

function parseCSVForPreview(text) {
  if (!text || typeof text !== 'string') return { headers: [], rows: [] };
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  if (lines.length === 0) return { headers: [], rows: [] };
  const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const parts = lines[i].split(',').map(p => p.trim().replace(/^["']|["']$/g, ''));
    const row = {};
    headers.forEach((h, idx) => { row[h] = parts[idx] !== undefined ? parts[idx] : ''; });
    rows.push(row);
  }
  return { headers, rows };
}

function onCSVFileSelected(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result;
    currentCSVRawText = text;
    const parsed = parseCSVForPreview(text);
    currentAssessmentCSV = parsed;
    renderCSVMappingUI(parsed);
  };
  reader.readAsText(file);
}

function renderCSVMappingUI(parsed) {
  const preview = document.getElementById('csvPreviewContainer');
  preview.style.display = 'block';

  let html = `
    <h4 style="font-size:14px; margin-bottom:8px;">Detected CSV Format & Preview (${parsed.rows.length} rows)</h4>
    <table class="csv-preview-table" style="width:100%; border-collapse:collapse;">
      <thead>
        <tr>
          ${parsed.headers.map(h => `<th>${escapeAttr(h)}</th>`).join('')}
        </tr>
      </thead>
      <tbody>
        ${parsed.rows.slice(0, 5).map(row => `
          <tr>${parsed.headers.map(h => `<td>${escapeAttr(row[h] || '')}</td>`).join('')}</tr>
        `).join('')}
      </tbody>
    </table>
    <p class="hint" style="margin-top:8px;">Full validation, normalization, and attainment math will be executed inside n8n.</p>
  `;

  preview.innerHTML = html;
}

function applyCSVMapping() {
  if (!currentAssessmentCSV || currentCSVIndex < 0) {
    closeCSVModal();
    return;
  }

  const parsed = currentAssessmentCSV;
  const a = assessmentListState[currentCSVIndex];
  
  // Attach raw CSV content and client-preview student marks
  a.csvContent = currentCSVRawText;
  
  const studentMarks = parsed.rows.map(row => {
    const sId = row['studentId'] || row['Roll No'] || row['RollNo'] || row['ID'] || row[parsed.headers[0]] || '';
    const sName = row['studentName'] || row['Name'] || row['Student Name'] || (parsed.headers[1] ? row[parsed.headers[1]] : '');
    const total = Number(row['totalMarks'] || row['Total'] || row['Marks'] || NaN);

    const markObj = {
      studentId: String(sId).trim(),
      studentName: String(sName).trim(),
      obtainedMarks: !isNaN(total) ? total : undefined
    };

    for (const [key, val] of Object.entries(row)) {
      if (/^CO\d+$/i.test(key.trim())) {
        const coCode = key.trim().toUpperCase();
        markObj[coCode] = Number(val);
      }
    }
    return markObj;
  });

  a.studentMarks = studentMarks;
  
  const badge = document.getElementById(`student-count-${currentCSVIndex}`);
  if (badge) badge.textContent = `${studentMarks.length} students`;

  showNotification(`Attached ${studentMarks.length} records for n8n processing`, 'success');
  closeCSVModal();
  updateProgress();
}

// ============================================================
// Section I: Indirect Attainment
// ============================================================
function renderIndirectAttainment() {
  const container = document.getElementById('indirectAttainmentInputs');
  if (!container) return;
  const cos = getEnteredCOList();

  if (cos.length === 0) {
    container.innerHTML = '<p class="hint">Course Outcomes from Section B will appear here.</p>';
    return;
  }

  let html = '<div class="form-grid form-grid-3">';
  cos.forEach(co => {
    html += `
      <div class="form-group">
        <label><strong>${co.id}</strong> Indirect Attainment (%)</label>
        <input type="number" min="0" max="100" class="indirect-co-input" data-co="${co.id}" placeholder="e.g. 75">
      </div>
    `;
  });
  html += '</div>';
  container.innerHTML = html;
}

// ============================================================
// Section J: Gap Actions
// ============================================================
function addGapAction(data = {}) {
  const list = document.getElementById('gapActionList');
  const count = list.children.length + 1;

  const div = document.createElement('div');
  div.className = 'gap-item';
  div.innerHTML = `
    <div class="gap-item-header">
      <span class="item-label">Gap Action #${count}</span>
      <button type="button" class="btn btn-remove" onclick="this.closest('.gap-item').remove()">✕ Remove</button>
    </div>
    <div class="form-grid form-grid-2">
      <div class="form-group required">
        <label>Identified Gap</label>
        <input type="text" class="gap-title" value="${escapeAttr(data.gap || '')}" placeholder="e.g. Low performance in ANOVA numerical questions">
      </div>
      <div class="form-group">
        <label>Reason for Gap</label>
        <input type="text" class="gap-reason" value="${escapeAttr(data.reason || '')}" placeholder="e.g. Lack of hands-on practice in timed exam">
      </div>
      <div class="form-group required">
        <label>Action Taken / Decided</label>
        <input type="text" class="gap-action" value="${escapeAttr(data.action || '')}" placeholder="e.g. Scheduled 2 extra coding tutorials">
      </div>
      <div class="form-group">
        <label>Timeline &amp; Responsibility</label>
        <input type="text" class="gap-timeline" value="${escapeAttr(data.timeline || data.responsibility || '')}" placeholder="e.g. Next Semester / Course Faculty">
      </div>
    </div>
  `;
  list.appendChild(div);
}

// ============================================================
// Section K: Projects
// ============================================================
function addProject(data = {}) {
  const list = document.getElementById('projectList');
  const count = list.children.length + 1;
  const members = Array.isArray(data.groupMembers) ? data.groupMembers.join(', ') : (data.groupMembers || '');
  const cos = Array.isArray(data.mappedCOs) ? data.mappedCOs.join(', ') : (data.mappedCOs || '');

  const div = document.createElement('div');
  div.className = 'project-item';
  div.innerHTML = `
    <div class="project-item-header">
      <span class="item-label">Project #${count}</span>
      <button type="button" class="btn btn-remove" onclick="this.closest('.project-item').remove()">✕ Remove</button>
    </div>
    <div class="form-grid form-grid-2">
      <div class="form-group required">
        <label>Project Title</label>
        <input type="text" class="proj-title" value="${escapeAttr(data.title || '')}" placeholder="Project title">
      </div>
      <div class="form-group">
        <label>Group Members (Roll Nos / Names)</label>
        <input type="text" class="proj-members" value="${escapeAttr(members)}" placeholder="e.g. 24PCEAI001, 24PCEAI002">
      </div>
      <div class="form-group">
        <label>Mapped COs</label>
        <input type="text" class="proj-cos" value="${escapeAttr(cos)}" placeholder="e.g. CO3, CO4">
      </div>
      <div class="form-group">
        <label>Assessment Marks</label>
        <input type="number" class="proj-marks" min="0" max="100" value="${data.marks || ''}" placeholder="Marks">
      </div>
    </div>
  `;
  list.appendChild(div);
}

// ============================================================
// Form Data Collector
// ============================================================
function collectFormData() {
  const courseInfo = {
    institutionName: document.getElementById('institutionName')?.value.trim() || '',
    department: document.getElementById('department')?.value.trim() || '',
    campus: document.getElementById('campus')?.value.trim() || '',
    academicSession: document.getElementById('academicSession')?.value.trim() || '',
    facultyName: document.getElementById('facultyName')?.value.trim() || '',
    facultyDesignation: document.getElementById('facultyDesignation')?.value.trim() || '',
    courseName: document.getElementById('courseName')?.value.trim() || '',
    courseCode: document.getElementById('courseCode')?.value.trim() || '',
    branch: document.getElementById('branch')?.value.trim() || '',
    year: document.getElementById('year')?.value || '',
    semester: document.getElementById('semester')?.value || '',
    section: document.getElementById('section')?.value.trim() || '',
    totalStudents: Number(document.getElementById('totalStudents')?.value || 0),
    dateOfReport: document.getElementById('dateOfReport')?.value || ''
  };

  const courseObjectives = [];
  document.querySelectorAll('.objective-input').forEach(el => {
    if (el.value.trim()) courseObjectives.push(el.value.trim());
  });

  const courseOutcomes = getEnteredCOList();

  const units = [];
  document.querySelectorAll('.unit-item').forEach(el => {
    units.push({
      unitNo: el.querySelector('.unit-no-input')?.value.trim() || '',
      title: el.querySelector('.unit-title-input')?.value.trim() || '',
      plannedHours: Number(el.querySelector('.unit-hours-input')?.value || 0),
      actualHours: Number(el.querySelector('.unit-hours-input')?.value || 0),
      topics: el.querySelector('.unit-topics-input')?.value.split('\n').map(s => s.trim()).filter(Boolean)
    });
  });

  const textbooks = [];
  document.querySelectorAll('#textbookList .list-item-row').forEach(el => {
    textbooks.push({
      code: el.querySelector('.tb-code')?.value.trim() || '',
      title: el.querySelector('.tb-title')?.value.trim() || '',
      authors: el.querySelector('.tb-authors')?.value.trim() || '',
      publisher: el.querySelector('.tb-pub')?.value.trim() || ''
    });
  });

  const referenceBooks = [];
  document.querySelectorAll('#referenceBookList .list-item-row').forEach(el => {
    referenceBooks.push({
      code: el.querySelector('.rb-code')?.value.trim() || '',
      title: el.querySelector('.rb-title')?.value.trim() || '',
      authors: el.querySelector('.rb-authors')?.value.trim() || '',
      publisher: el.querySelector('.rb-pub')?.value.trim() || ''
    });
  });

  const onlineResources = [];
  document.querySelectorAll('#onlineResourceList .list-item-row').forEach(el => {
    onlineResources.push({
      name: el.querySelector('.res-name')?.value.trim() || '',
      url: el.querySelector('.res-url')?.value.trim() || ''
    });
  });

  const abcAnalysis = [];
  document.querySelectorAll('#abcTableBody tr').forEach(tr => {
    abcAnalysis.push({
      topic: tr.querySelector('.abc-topic')?.value.trim() || '',
      unit: tr.querySelector('.abc-unit')?.value.trim() || '',
      category: tr.querySelector('.abc-cat')?.value || 'B',
      importance: tr.querySelector('.abc-imp')?.value.trim() || '',
      studentPreparedness: tr.querySelector('.abc-prep')?.value.trim() || '',
      remarks: tr.querySelector('.abc-rem')?.value.trim() || ''
    });
  });

  const bloomsTaxonomy = [];
  document.querySelectorAll('#bloomsTableBody tr').forEach(tr => {
    bloomsTaxonomy.push({
      unit: tr.querySelector('.bloom-unit')?.value.trim() || '',
      topic: tr.querySelector('.bloom-topic')?.value.trim() || '',
      level: tr.querySelector('.bloom-level')?.value || 'Understand',
      coMapping: tr.querySelector('.bloom-co')?.value.split(',').map(s => s.trim()).filter(Boolean)
    });
  });

  const teachingActivities = {
    methodology: document.getElementById('methodology')?.value.trim() || '',
    smartClassroom: getTextsFromList('smartClassroomList'),
    practicalDemos: getTextsFromList('practicalDemoList'),
    caseStudies: getTextsFromList('caseStudyList'),
    expertLectures: getTextsFromList('expertLectureList'),
    assignments: getTextsFromList('assignmentActivityList'),
    revisionActivities: getTextsFromList('revisionActivityList')
  };

  const mapping = [];
  courseOutcomes.forEach(co => {
    const row = { coId: co.id };
    ALL_COLUMNS.forEach(col => {
      const cell = document.querySelector(`.map-cell[data-co="${co.id}"][data-col="${col}"]`);
      const val = cell && cell.value.trim() ? Number(cell.value) : null;
      row[col] = val;
    });
    const justEl = document.querySelector(`.map-justification[data-co="${co.id}"]`);
    row.justification = justEl ? justEl.value.trim() : '';
    mapping.push(row);
  });

  const assessments = assessmentListState.map((a, idx) => {
    const card = document.getElementById(`assessment-card-${idx}`);
    const name = card?.querySelector('.a-name')?.value.trim() || a.name;
    const cat = card?.querySelector('.a-cat')?.value || a.category;
    const max = Number(card?.querySelector('.a-max-marks')?.value || a.maxMarks || 20);
    const weight = Number(card?.querySelector('.a-weight')?.value || a.weight || 20);

    const coMaxMarks = {};
    card?.querySelectorAll('.a-co-mark').forEach(input => {
      const c = input.dataset.co;
      const v = Number(input.value);
      if (!isNaN(v) && v > 0) coMaxMarks[c] = v;
    });

    return {
      name,
      category: cat,
      type: 'Direct',
      maxMarks: max,
      weight,
      coMaxMarks,
      studentMarks: a.studentMarks || [],
      csvContent: a.csvContent || ''
    };
  });

  const attainmentConfig = {
    directWeightage: Number(document.getElementById('directWeightage')?.value || 80),
    indirectWeightage: Number(document.getElementById('indirectWeightage')?.value || 20),
    targetAttainment: Number(document.getElementById('targetAttainment')?.value || 70),
    passingThreshold: Number(document.getElementById('passingThreshold')?.value || 60),
    level1Threshold: Number(document.getElementById('level1Threshold')?.value || 40),
    level2Threshold: Number(document.getElementById('level2Threshold')?.value || 60),
    level3Threshold: Number(document.getElementById('level3Threshold')?.value || 70)
  };

  const indirectAttainment = {};
  document.querySelectorAll('.indirect-co-input').forEach(el => {
    const co = el.dataset.co;
    const val = el.value.trim() ? Number(el.value) : null;
    if (val !== null) indirectAttainment[co] = val;
  });

  const gapActions = [];
  document.querySelectorAll('.gap-item').forEach(el => {
    gapActions.push({
      gap: el.querySelector('.gap-title')?.value.trim() || '',
      reason: el.querySelector('.gap-reason')?.value.trim() || '',
      action: el.querySelector('.gap-action')?.value.trim() || '',
      timeline: el.querySelector('.gap-timeline')?.value.trim() || '',
      responsibility: el.querySelector('.gap-timeline')?.value.trim() || ''
    });
  });

  const projects = [];
  document.querySelectorAll('.project-item').forEach(el => {
    projects.push({
      title: el.querySelector('.proj-title')?.value.trim() || '',
      groupMembers: el.querySelector('.proj-members')?.value.split(',').map(s => s.trim()).filter(Boolean),
      mappedCOs: el.querySelector('.proj-cos')?.value.split(',').map(s => s.trim()).filter(Boolean),
      marks: Number(el.querySelector('.proj-marks')?.value || 0)
    });
  });

  const finalComments = {
    facultyObservations: document.getElementById('facultyObservations')?.value.trim() || '',
    cqiComments: document.getElementById('cqiComments')?.value.trim() || '',
    remedialActivities: document.getElementById('remedialActivities')?.value.trim() || '',
    suggestionsForNext: document.getElementById('suggestionsForNext')?.value.trim() || ''
  };

  return {
    courseInfo,
    courseObjectives,
    courseOutcomes,
    syllabus: units,
    textbooks,
    referenceBooks,
    onlineResources,
    abcAnalysis,
    bloomsTaxonomy,
    teachingActivities,
    mapping,
    assessments,
    attainmentConfig,
    indirectAttainment,
    gapActions,
    projects,
    finalComments
  };
}

function getTextsFromList(id) {
  const list = document.getElementById(id);
  if (!list) return [];
  const results = [];
  list.querySelectorAll('.activity-text').forEach(el => {
    if (el.value.trim()) results.push(el.value.trim());
  });
  return results;
}

// ============================================================
// Load Reference Sample Data (57-Page Course File)
// ============================================================
function loadReferenceSample() {
  loadDataIntoForm(DEFAULT_SAMPLE_DATA);
  showNotification('Loaded 57-page reference dataset for Foundations of Data Science (243AI5-11)', 'success');
}

function loadDataIntoForm(data) {
  if (!data) return;

  const c = data.courseInfo || {};
  setVal('institutionName', c.institutionName);
  setVal('department', c.department);
  setVal('campus', c.campus);
  setVal('academicSession', c.academicSession);
  setVal('facultyName', c.facultyName);
  setVal('facultyDesignation', c.facultyDesignation);
  setVal('courseName', c.courseName);
  setVal('courseCode', c.courseCode);
  setVal('branch', c.branch);
  setVal('year', c.year === 2 ? 'Second Year' : (c.year === 1 ? 'First Year' : (c.year === 3 ? 'Third Year' : (c.year === 4 ? 'Fourth Year' : c.year))));
  setVal('semester', c.semester === '3' || c.semester === 3 ? 'III' : c.semester);
  setVal('section', c.section);
  setVal('totalStudents', c.totalStudents);
  setVal('dateOfReport', c.dateOfReport);

  const objList = document.getElementById('objectivesList');
  objList.innerHTML = '';
  const objectives = data.courseObjectives || data.syllabus?.courseObjectives || [];
  objectives.forEach(o => addObjective(o));

  const coList = document.getElementById('coList');
  coList.innerHTML = '';
  (data.courseOutcomes || []).forEach(co => addCO(co));

  const unitList = document.getElementById('unitList');
  unitList.innerHTML = '';
  const units = data.syllabus?.units || (Array.isArray(data.syllabus) ? data.syllabus : []);
  units.forEach(u => addUnit(u));

  const tbList = document.getElementById('textbookList');
  tbList.innerHTML = '';
  (data.textbooks || data.syllabus?.textbooks || []).forEach(tb => addTextbook(tb));

  const rbList = document.getElementById('referenceBookList');
  rbList.innerHTML = '';
  (data.referenceBooks || data.syllabus?.referenceBooks || []).forEach(rb => addReferenceBook(rb));

  const orList = document.getElementById('onlineResourceList');
  orList.innerHTML = '';
  (data.onlineResources || data.syllabus?.onlineResources || []).forEach(res => addOnlineResource(res));

  const abcBody = document.getElementById('abcTableBody');
  abcBody.innerHTML = '';
  (data.abcAnalysis || []).forEach(row => addAbcRow(row));

  const bloomsBody = document.getElementById('bloomsTableBody');
  bloomsBody.innerHTML = '';
  (data.bloomsTaxonomy || []).forEach(row => addBloomsRow(row));

  const ta = data.teachingActivities || {};
  setVal('methodology', ta.methodology);
  populateSimpleList('smartClassroomList', ta.smartClassroom, 'Smart Classroom Activity');
  populateSimpleList('practicalDemoList', ta.practicalDemos, 'Practical Demo');
  populateSimpleList('caseStudyList', ta.caseStudies, 'Case Study');
  populateSimpleList('expertLectureList', ta.expertLectures, 'Expert Lecture');
  populateSimpleList('assignmentActivityList', ta.assignments || ta.assignmentActivities, 'Assignment');
  populateSimpleList('revisionActivityList', ta.revisionActivities, 'Revision Activity');

  savedMappingData = {};
  if (Array.isArray(data.mapping)) {
    data.mapping.forEach(row => {
      savedMappingData[row.coId] = row;
    });
  } else if (data.mapping?.matrix) {
    for (const [co, cols] of Object.entries(data.mapping.matrix)) {
      savedMappingData[co] = { ...cols, justification: '' };
    }
  }
  renderMappingTable();

  assessmentListState = [];
  const aContainer = document.getElementById('assessmentList');
  aContainer.innerHTML = '';
  (data.assessments || []).forEach(a => addAssessment(a));

  const cfg = data.attainmentConfig || {};
  setVal('directWeightage', cfg.directWeightage ?? 80);
  setVal('indirectWeightage', cfg.indirectWeightage ?? 20);
  setVal('targetAttainment', cfg.targetAttainment ?? 70);
  setVal('passingThreshold', cfg.passingThreshold ?? 60);
  setVal('level1Threshold', cfg.level1Threshold ?? 40);
  setVal('level2Threshold', cfg.level2Threshold ?? 60);
  setVal('level3Threshold', cfg.level3Threshold ?? 70);
  syncWeightage();

  renderIndirectAttainment();
  if (data.indirectAttainment) {
    for (const [co, val] of Object.entries(data.indirectAttainment)) {
      const el = document.querySelector(`.indirect-co-input[data-co="${co}"]`);
      if (el) el.value = val;
    }
  }

  const gapList = document.getElementById('gapActionList');
  gapList.innerHTML = '';
  (data.gapActions || []).forEach(g => addGapAction(g));

  const projList = document.getElementById('projectList');
  projList.innerHTML = '';
  (data.projects || []).forEach(p => addProject(p));

  const fc = data.finalComments || {};
  setVal('facultyObservations', fc.facultyObservations);
  setVal('cqiComments', fc.cqiComments);
  setVal('remedialActivities', fc.remedialActivities);
  setVal('suggestionsForNext', fc.suggestionsForNext);

  updateProgress();
}

function populateSimpleList(containerId, items, placeholder) {
  const container = document.getElementById(containerId);
  if (!container) return;
  container.innerHTML = '';
  if (!items) return;
  (Array.isArray(items) ? items : []).forEach(item => {
    const val = typeof item === 'string' ? item : (item.topic || item.title || item.name || item.activity || '');
    addListItem(containerId, placeholder, val);
  });
}

// ============================================================
// Draft Storage
// ============================================================
function saveDraft() {
  const data = collectFormData();
  try {
    localStorage.setItem('dossier_draft', JSON.stringify(data));
    showNotification('Draft saved successfully to browser storage', 'success');
  } catch (e) {
    showNotification('Could not save draft to localStorage (storage full?)', 'error');
  }
}

function loadDraft() {
  const saved = localStorage.getItem('dossier_draft');
  if (!saved) {
    showNotification('No saved draft found in this browser', 'warning');
    return;
  }
  try {
    loadDataIntoForm(JSON.parse(saved));
    showNotification('Draft restored successfully', 'success');
  } catch (e) {
    showNotification('Failed to parse draft JSON', 'error');
  }
}

// ============================================================
// STRICT n8n REPORT GENERATION PIPELINE
// (No browser fallback. All processing happens inside n8n.)
// ============================================================
function generateReport() {
  const formData = collectFormData();

  // Basic client check to assist teacher before dispatching
  const missing = [];
  if (!formData.courseInfo.courseName) missing.push('Course Name is required.');
  if (!formData.courseInfo.courseCode) missing.push('Course Code is required.');
  if (!formData.courseInfo.branch) missing.push('Branch is required.');
  if (!formData.courseInfo.semester) missing.push('Semester is required.');
  if (!formData.courseOutcomes || formData.courseOutcomes.length === 0) {
    missing.push('At least one Course Outcome (CO) is required in Section B.');
  }

  if (missing.length > 0) {
    showValidationModal('Required Information Missing', missing, [], false);
    return;
  }

  proceedWithReport(formData);
}

function proceedWithReport(payload = null) {
  const formData = payload || collectFormData();
  closeModal();

  const genBtns = document.querySelectorAll('.btn-generate, #generateBtn');
  genBtns.forEach(btn => {
    btn.disabled = true;
    btn.dataset.origHtml = btn.innerHTML;
    btn.innerHTML = '⏳ Processing in n8n...';
  });

  showNotification('Sending payload to n8n Webhook (/n8n/webhook/academic-dossier)...', 'info');

  fetch('/n8n/webhook/academic-dossier', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData)
  })
  .then(async res => {
    if (res.ok) {
      const html = await res.text();
      if (html && html.includes('<!DOCTYPE html>')) {
        openReportWindow(html);
        showNotification('Academic Course Dossier generated successfully by n8n!', 'success');
        return;
      }
      throw new Error('n8n responded successfully but did not return valid HTML content.');
    }

    // Handle 400 Bad Request (Validation failure from n8n)
    if (res.status === 400) {
      try {
        const errJson = await res.json();
        const errors = errJson.details || [errJson.error || 'Validation error reported by n8n.'];
        const warnings = errJson.warnings || [];
        showValidationModal('n8n Rejected Payload (Validation Failed)', errors, warnings, false);
      } catch (_) {
        const rawErr = await res.text();
        showValidationModal('n8n Validation Error', [rawErr || 'Invalid academic payload'], [], false);
      }
      showNotification('n8n rejected the submission due to validation errors.', 'error');
      return;
    }

    throw new Error(`n8n Webhook returned HTTP ${res.status}: ${res.statusText}`);
  })
  .catch(err => {
    console.error('n8n Execution Failed:', err);
    showValidationModal(
      'n8n Backend Service Unavailable',
      [
        'Could not communicate with the n8n automation engine.',
        `Error: ${err.message}`,
        'STRICT n8n ARCHITECTURE ACTIVE: Browser-side calculation fallback is completely removed.',
        'Please ensure the n8n Docker container is running ("docker compose up -d") and the workflow is imported and active at http://localhost:5678.'
      ],
      [],
      false
    );
    showNotification('Report generation failed: n8n service is unavailable.', 'error');
  })
  .finally(() => {
    genBtns.forEach(btn => {
      btn.disabled = false;
      if (btn.dataset.origHtml) btn.innerHTML = btn.dataset.origHtml;
    });
  });
}

function openReportWindow(html) {
  const win = window.open('', '_blank');
  if (!win) {
    showNotification('Popup was blocked by your browser. Please allow popups for localhost:8080 to view the report.', 'error');
    return;
  }
  win.document.open();
  win.document.write(html);
  win.document.close();
}

// ============================================================
// Modal and Notification Utilities
// ============================================================
function showValidationModal(title, errors = [], warnings = [], allowProceed = false) {
  const modal = document.getElementById('validationModal');
  const titleEl = document.getElementById('modalTitle');
  const body = document.getElementById('modalBody');
  const proceedBtn = document.getElementById('modalProceedBtn');

  titleEl.textContent = title;

  let html = '';
  if (errors.length > 0) {
    html += '<h4 style="color:var(--danger); margin-bottom:8px;">Validation / Backend Errors:</h4><ul class="error-list">';
    errors.forEach(err => { html += `<li>${escapeAttr(err)}</li>`; });
    html += '</ul>';
  }

  if (warnings.length > 0) {
    html += '<h4 style="color:var(--warning); margin:16px 0 8px;">Advisory Warnings:</h4><ul class="warning-list">';
    warnings.forEach(warn => { html += `<li>${escapeAttr(warn)}</li>`; });
    html += '</ul>';
  }

  body.innerHTML = html;
  if (proceedBtn) proceedBtn.style.display = allowProceed ? 'block' : 'none';
  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.getElementById('validationModal');
  if (modal) modal.style.display = 'none';
}

function showNotification(msg, type = 'info') {
  const container = document.getElementById('notificationContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `notification notification-${type}`;
  toast.textContent = msg;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    setTimeout(() => toast.remove(), 300);
  }, 4500);
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el && val !== undefined && val !== null) el.value = val;
}

function escapeAttr(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
