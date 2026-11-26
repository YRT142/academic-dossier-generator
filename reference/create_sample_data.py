import json
import random

random.seed(42)

def generate_sample_data():
    students_obt = []
    students_asg = []
    students_mt1 = []
    students_mt2 = []
    students_ese = []

    for i in range(1, 61):
        s_id = f"24PCEAI{i:03d}"
        s_name = f"Student {i:02d}"

        # OBT: Max marks 20 (CO1: 5, CO2: 5, CO3: 5, CO4: 5)
        # Passing threshold is 60% of 5 = 3.0 marks
        obt1 = round(min(5.0, max(1.5, random.gauss(4.1, 0.7))), 1)
        obt2 = round(min(5.0, max(1.5, random.gauss(4.0, 0.8))), 1)
        obt3 = round(min(5.0, max(1.0, random.gauss(3.8, 0.9))), 1)
        obt4 = round(min(5.0, max(1.0, random.gauss(3.6, 1.0))), 1)
        students_obt.append({
            "studentId": s_id,
            "studentName": s_name,
            "obtainedMarks": round(obt1 + obt2 + obt3 + obt4, 1),
            "CO1": obt1, "CO2": obt2, "CO3": obt3, "CO4": obt4
        })

        # Assignment: Max marks 20 (CO1: 5, CO2: 5, CO3: 5, CO4: 5)
        asg1 = round(min(5.0, max(2.0, random.gauss(4.3, 0.5))), 1)
        asg2 = round(min(5.0, max(2.0, random.gauss(4.2, 0.6))), 1)
        asg3 = round(min(5.0, max(1.5, random.gauss(3.9, 0.7))), 1)
        asg4 = round(min(5.0, max(1.5, random.gauss(3.8, 0.8))), 1)
        students_asg.append({
            "studentId": s_id,
            "studentName": s_name,
            "obtainedMarks": round(asg1 + asg2 + asg3 + asg4, 1),
            "CO1": asg1, "CO2": asg2, "CO3": asg3, "CO4": asg4
        })

        # Midterm 1: Max marks 60 (CO1: 30, CO2: 30) - Threshold 60% of 30 = 18 marks
        mt1_1 = round(min(30.0, max(8.0, random.gauss(24.5, 4.0))), 1)
        mt1_2 = round(min(30.0, max(7.0, random.gauss(23.2, 4.5))), 1)
        students_mt1.append({
            "studentId": s_id,
            "studentName": s_name,
            "obtainedMarks": round(mt1_1 + mt1_2, 1),
            "CO1": mt1_1, "CO2": mt1_2
        })

        # Midterm 2: Max marks 60 (CO3: 30, CO4: 30) - Threshold 60% of 30 = 18 marks
        mt2_3 = round(min(30.0, max(7.0, random.gauss(22.5, 4.8))), 1)
        mt2_4 = round(min(30.0, max(6.0, random.gauss(21.8, 5.0))), 1)
        students_mt2.append({
            "studentId": s_id,
            "studentName": s_name,
            "obtainedMarks": round(mt2_3 + mt2_4, 1),
            "CO3": mt2_3, "CO4": mt2_4
        })

        # RTU ESE: Max marks 100 (CO1: 25, CO2: 25, CO3: 25, CO4: 25) - Threshold 60% of 25 = 15 marks
        ese1 = round(min(25.0, max(6.0, random.gauss(19.2, 3.5))), 1)
        ese2 = round(min(25.0, max(5.0, random.gauss(18.6, 3.8))), 1)
        ese3 = round(min(25.0, max(4.0, random.gauss(16.5, 4.2))), 1)
        ese4 = round(min(25.0, max(4.0, random.gauss(15.9, 4.5))), 1)
        students_ese.append({
            "studentId": s_id,
            "studentName": s_name,
            "obtainedMarks": round(ese1 + ese2 + ese3 + ese4, 1),
            "CO1": ese1, "CO2": ese2, "CO3": ese3, "CO4": ese4
        })

    data = {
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
            {"code": "T1", "title": "Introduction to Data Science", "authors": "B. Uma Maheshwari, R. Sujatha", "publisher": "Wiley"},
            {"code": "T2", "title": "Data Science & Analytics", "authors": "V. K. Jain", "publisher": "Khanna Publishing"}
        ],
        "referenceBooks": [
            {"code": "R1", "title": "Data Science from Scratch", "authors": "Joel Grus", "publisher": "O'Reilly"},
            {"code": "R2", "title": "Data Science for Beginners", "authors": "Andrew Park", "publisher": "Wiley"}
        ],
        "onlineResources": [
            {"name": "NPTEL NOC-IITM: Introduction to Data Science", "url": "https://nptel.ac.in/courses/106106212"},
            {"name": "Analytics Vidhya Data Science Portal", "url": "https://www.analyticsvidhya.com"}
        ],
        "courseOutcomes": [
            {"id": "CO1", "code": "CO1", "description": "Understand the Data Science process and describe the significance of data science.", "targetAttainment": 3.0},
            {"id": "CO2", "code": "CO2", "description": "Explain how data is collected, managed and stored for data science.", "targetAttainment": 3.0},
            {"id": "CO3", "code": "CO3", "description": "Build, and prepare data for use with a variety of statistical methods and models.", "targetAttainment": 3.0},
            {"id": "CO4", "code": "CO4", "description": "Analyze Data using various Visualization techniques.", "targetAttainment": 3.0}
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
            {"unit": "Unit I", "topic": "Overview of Data Science & Sampling", "level": "Understand", "coMapping": ["CO1"]},
            {"unit": "Unit II", "topic": "Hypothesis Testing & Distribution stats", "level": "Apply", "coMapping": ["CO2"]},
            {"unit": "Unit III", "topic": "ANOVA & Non-parametric Inference", "level": "Analyze", "coMapping": ["CO3"]},
            {"unit": "Unit IV & V", "topic": "Model Evaluation & Data Storytelling", "level": "Create", "coMapping": ["CO4"]}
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
                "PO1": 3, "PO2": None, "PO3": None, "PO4": None, "PO5": None, "PO6": None,
                "PO7": None, "PO8": None, "PO9": None, "PO10": None, "PO11": None, "PO12": 3,
                "PSO1": 2, "PSO2": None, "PSO3": 2,
                "justification": "Applies mathematics and foundational engineering concepts to understand the data science workflow."
            },
            {
                "coId": "CO2",
                "PO1": None, "PO2": 3, "PO3": None, "PO4": None, "PO5": None, "PO6": None,
                "PO7": None, "PO8": None, "PO9": None, "PO10": None, "PO11": None, "PO12": 3,
                "PSO1": 3, "PSO2": None, "PSO3": 3,
                "justification": "Identifies, formulates, and prepares structured and unstructured data to analyze complex problems."
            },
            {
                "coId": "CO3",
                "PO1": None, "PO2": None, "PO3": 3, "PO4": None, "PO5": None, "PO6": None,
                "PO7": None, "PO8": None, "PO9": None, "PO10": None, "PO11": None, "PO12": 3,
                "PSO1": None, "PSO2": 3, "PSO3": 3,
                "justification": "Designs statistical and analytical solutions using predictive models to address real-world needs."
            },
            {
                "coId": "CO4",
                "PO1": None, "PO2": None, "PO3": None, "PO4": 3, "PO5": None, "PO6": None,
                "PO7": None, "PO8": None, "PO9": None, "PO10": None, "PO11": None, "PO12": 3,
                "PSO1": None, "PSO2": 3, "PSO3": 3,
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
                "coMaxMarks": {"CO1": 5, "CO2": 5, "CO3": 5, "CO4": 5},
                "studentMarks": students_obt
            },
            {
                "name": "Continuous Assignments",
                "type": "Direct",
                "category": "Assignment",
                "weight": 10,
                "maxMarks": 20,
                "coMaxMarks": {"CO1": 5, "CO2": 5, "CO3": 5, "CO4": 5},
                "studentMarks": students_asg
            },
            {
                "name": "Mid-Term Examination I",
                "type": "Direct",
                "category": "Midterm",
                "weight": 30,
                "maxMarks": 60,
                "coMaxMarks": {"CO1": 30, "CO2": 30},
                "studentMarks": students_mt1
            },
            {
                "name": "Mid-Term Examination II",
                "type": "Direct",
                "category": "Midterm",
                "weight": 30,
                "maxMarks": 60,
                "coMaxMarks": {"CO3": 30, "CO4": 30},
                "studentMarks": students_mt2
            },
            {
                "name": "RTU End Semester Examination (ESE)",
                "type": "Direct",
                "category": "University Exam",
                "weight": 20,
                "maxMarks": 100,
                "coMaxMarks": {"CO1": 25, "CO2": 25, "CO3": 25, "CO4": 25},
                "studentMarks": students_ese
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
                "groupMembers": ["24PCEAI001", "24PCEAI002", "24PCEAI003", "24PCEAI004"],
                "mappedCOs": ["CO3", "CO4"],
                "marks": 19
            },
            {
                "title": "Stock Price Volatility Forecasting with ARIMA & GARCH",
                "groupMembers": ["24PCEAI005", "24PCEAI006", "24PCEAI007"],
                "mappedCOs": ["CO2", "CO3", "CO4"],
                "marks": 18
            },
            {
                "title": "Customer Segmentation using K-Means and RFM Analysis",
                "groupMembers": ["24PCEAI008", "24PCEAI009", "24PCEAI010", "24PCEAI011"],
                "mappedCOs": ["CO1", "CO2", "CO4"],
                "marks": 20
            }
        ],
        "finalComments": {
            "facultyObservations": "Students demonstrated strong engagement in foundational Data Science concepts and Python implementations. Performance in internal assessments (Midterm I & II) was excellent, with strong attainment in CO1 and CO2.",
            "cqiComments": "Continuous Quality Improvement requires deepening practical statistical modeling. We will integrate Google Colab worksheets directly into regular lectures and conduct weekly coding sprints.",
            "remedialActivities": "Conducted 4 hours of dedicated doubt clearing sessions on ANOVA, non-parametric tests, and ARIMA diagnostics. Provided comprehensive solved numerical question banks.",
            "suggestionsForNext": "Recommend setting up a dedicated AI/Data Science hardware laboratory and expanding the syllabus to include an introduction to Large Language Model data pipelines."
        }
    }

    with open("tests/sample-dossier-data.json", "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print("Updated tests/sample-dossier-data.json with validated schema")

if __name__ == "__main__":
    generate_sample_data()
