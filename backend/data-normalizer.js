/**
 * data-normalizer.js
 * Converts raw teacher form submissions into a consistent, validated JSON structure
 * before calculations and report generation.
 *
 * Compatible with Node.js and n8n Code nodes.
 */

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function safeString(val, fallback = '') {
  if (val === null || val === undefined) return fallback;
  return String(val).trim();
}

function safeNumber(val, fallback = null) {
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

function safeArray(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.trim()) {
    // Try JSON parse first
    try { return JSON.parse(val); } catch (_) {}
    // Split on common separators for simple lists
    if (val.includes('\n')) return val.split('\n').map(s => s.trim()).filter(Boolean);
    if (val.includes(';')) return val.split(';').map(s => s.trim()).filter(Boolean);
    return [val.trim()].filter(Boolean);
  }
  return [];
}

// ---------------------------------------------------------------------------
// Section A: Course Information
// ---------------------------------------------------------------------------

function normalizeCourseInfo(raw) {
  return {
    institutionName: safeString(raw?.institutionName),
    department: safeString(raw?.department),
    campus: safeString(raw?.campus),
    academicSession: safeString(raw?.academicSession),
    facultyName: safeString(raw?.facultyName),
    facultyDesignation: safeString(raw?.facultyDesignation),
    courseName: safeString(raw?.courseName),
    courseCode: safeString(raw?.courseCode),
    branch: safeString(raw?.branch),
    year: safeString(raw?.year),
    semester: safeString(raw?.semester),
    section: safeString(raw?.section),
    totalStudents: safeNumber(raw?.totalStudents),
    dateOfReport: safeString(raw?.dateOfReport),
  };
}

// ---------------------------------------------------------------------------
// Section B: Course Outcomes
// ---------------------------------------------------------------------------

function normalizeCourseOutcomes(raw) {
  const arr = safeArray(raw);
  return arr.map((co, idx) => ({
    id: safeString(co?.id || co?.coId || co?.code || `CO${idx + 1}`),
    description: safeString(co?.description || co?.text || co),
    bloomsLevel: safeString(co?.bloomsLevel),
    targetAttainment: safeNumber(co?.targetAttainment, 3.0),
  }));
}

// ---------------------------------------------------------------------------
// Section B: Syllabus / Units
// ---------------------------------------------------------------------------

function normalizeSyllabus(raw) {
  const arr = safeArray(raw);
  return arr.map((unit, idx) => ({
    unitNo: safeString(unit?.unitNo || `Unit ${idx + 1}`),
    title: safeString(unit?.title),
    topics: safeArray(unit?.topics),
    plannedHours: safeNumber(unit?.plannedHours),
    actualHours: safeNumber(unit?.actualHours),
  }));
}

// ---------------------------------------------------------------------------
// Section C: ABC Analysis
// ---------------------------------------------------------------------------

function normalizeAbcAnalysis(raw) {
  const arr = safeArray(raw);
  return arr.map(row => ({
    topic: safeString(row?.topic),
    unit: safeString(row?.unit),
    category: safeString(row?.category, 'B'),
    importance: safeString(row?.importance),
    studentPreparedness: safeString(row?.studentPreparedness),
    remarks: safeString(row?.remarks),
  }));
}

// ---------------------------------------------------------------------------
// Section D: Bloom's Taxonomy
// ---------------------------------------------------------------------------

function normalizeBloomsTaxonomy(raw) {
  const arr = safeArray(raw);
  return arr.map(entry => ({
    unit: safeString(entry?.unit),
    topic: safeString(entry?.topic),
    level: safeString(entry?.level),  // Remember, Understand, Apply, Analyze, Evaluate, Create
    coMapping: safeArray(entry?.coMapping),
  }));
}

// ---------------------------------------------------------------------------
// Section E: Teaching and Learning
// ---------------------------------------------------------------------------

function normalizeTeachingActivities(raw) {
  if (!raw || typeof raw !== 'object') return {};
  return {
    methodology: safeString(raw.methodology),
    smartClassroom: safeArray(raw.smartClassroom),
    practicalDemos: safeArray(raw.practicalDemos),
    caseStudies: safeArray(raw.caseStudies),
    expertLectures: safeArray(raw.expertLectures),
    guestLectures: safeArray(raw.guestLectures),
    assignments: safeArray(raw.assignments),
    tutorials: safeArray(raw.tutorials),
    groupProjects: safeArray(raw.groupProjects),
    revisionActivities: safeArray(raw.revisionActivities),
    learningResources: safeArray(raw.learningResources),
  };
}

// ---------------------------------------------------------------------------
// Section F: CO-PO-PSO Mapping
// ---------------------------------------------------------------------------

const ALL_PO_PSO = ['PO1','PO2','PO3','PO4','PO5','PO6','PO7','PO8','PO9','PO10','PO11','PO12','PSO1','PSO2','PSO3'];

function normalizeMapping(raw) {
  const arr = safeArray(raw);
  return arr.map(row => {
    const normalizedRow = { coId: safeString(row?.coId || row?.id) };
    for (const col of ALL_PO_PSO) {
      const val = row?.[col];
      normalizedRow[col] = val !== undefined && val !== null && val !== '' ? safeNumber(val) : null;
    }
    normalizedRow.justification = safeString(row?.justification);
    return normalizedRow;
  });
}

// ---------------------------------------------------------------------------
// Section G: Assessments
// ---------------------------------------------------------------------------

function normalizeAssessment(raw) {
  let marks = raw?.studentMarks;
  if ((!marks || (Array.isArray(marks) && marks.length === 0)) && raw?.csvContent && typeof raw.csvContent === 'string') {
    const parseFn = typeof parseCSV === 'function' ? parseCSV : (typeof require !== 'undefined' ? require('./validation.js').parseCSV : null);
    if (parseFn) {
      const parsed = parseFn(raw.csvContent);
      marks = (parsed.rows || []).map(row => {
        const sId = row['studentId'] || row['Roll No'] || row['RollNo'] || row['ID'] || (parsed.headers ? row[parsed.headers[0]] : '');
        const sName = row['studentName'] || row['Name'] || row['Student Name'] || (parsed.headers && parsed.headers[1] ? row[parsed.headers[1]] : '');
        const total = Number(row['totalMarks'] || row['Total'] || row['Marks'] || NaN);
        const obj = {
          studentId: safeString(sId),
          studentName: safeString(sName),
          totalMarks: Number.isFinite(total) ? total : undefined,
          obtainedMarks: Number.isFinite(total) ? total : undefined,
        };
        for (const [k, v] of Object.entries(row)) {
          if (/^CO\d+$/i.test(k.trim())) {
            const num = safeNumber(v);
            if (num !== null) obj[k.trim().toUpperCase()] = num;
          }
        }
        return obj;
      });
    }
  }

  return {
    name: safeString(raw?.name),
    type: safeString(raw?.type, 'Direct'),
    category: safeString(raw?.category),   // Midterm-I, Class Test, etc.
    date: safeString(raw?.date),
    maxMarks: safeNumber(raw?.maxMarks),
    isIndirect: Boolean(raw?.isIndirect),
    weight: safeNumber(raw?.weight),       // weightage for CO attainment
    coMaxMarks: normalizeCOMaxMarks(raw?.coMaxMarks),
    studentMarks: normalizeStudentMarks(marks),
    aggregateMarks: raw?.aggregateMarks ?? null,  // pre-computed if student-wise not available
  };
}

function normalizeCOMaxMarks(raw) {
  // Expects { CO1: 20, CO2: 20, ... } or null
  if (!raw || typeof raw !== 'object') return {};
  const result = {};
  for (const [key, val] of Object.entries(raw)) {
    result[key] = safeNumber(val);
  }
  return result;
}

function normalizeStudentMarks(raw) {
  const arr = safeArray(raw);
  return arr.map(entry => {
    const normalized = {
      studentId: safeString(entry?.studentId || entry?.id || entry?.rollNo),
      studentName: safeString(entry?.studentName || entry?.name),
      totalMarks: safeNumber(entry?.totalMarks || entry?.marks || entry?.obtained),
    };
    // CO-wise marks
    const coMarks = {};
    for (const [key, val] of Object.entries(entry || {})) {
      if (/^CO\d+$/i.test(key)) {
        const numVal = safeNumber(val);
        coMarks[key.toUpperCase()] = numVal;
        normalized[key.toUpperCase()] = numVal;
      }
    }
    if (Object.keys(coMarks).length > 0) {
      normalized.coMarks = coMarks;
    }
    return normalized;
  });
}

function normalizeAssessments(raw) {
  const arr = safeArray(raw);
  return arr.map(normalizeAssessment);
}

// ---------------------------------------------------------------------------
// Section H: Attainment Configuration
// ---------------------------------------------------------------------------

function normalizeAttainmentConfig(raw) {
  if (!raw) return null;
  return {
    directWeightage: safeNumber(raw.directWeightage, 80),
    indirectWeightage: safeNumber(raw.indirectWeightage, 20),
    targetAttainment: safeNumber(raw.targetAttainment, 70),
    passingThreshold: safeNumber(raw.passingThreshold, 60),
    level1Threshold: safeNumber(raw.level1Threshold, 40),
    level2Threshold: safeNumber(raw.level2Threshold, 60),
    level3Threshold: safeNumber(raw.level3Threshold, 70),
  };
}

// ---------------------------------------------------------------------------
// Section J: Gap and Remedial Actions
// ---------------------------------------------------------------------------

function normalizeGapActions(raw) {
  const arr = safeArray(raw);
  return arr.map(entry => ({
    coId: safeString(entry?.coId),
    weakness: safeString(entry?.weakness),
    reason: safeString(entry?.reason),
    action: safeString(entry?.action),
    followUp: safeString(entry?.followUp),
  }));
}

// ---------------------------------------------------------------------------
// Section K: Projects and Assignments
// ---------------------------------------------------------------------------

function normalizeProjects(raw) {
  const arr = safeArray(raw);
  return arr.map(p => ({
    title: safeString(p?.title),
    group: safeString(p?.group),
    studentNames: safeArray(p?.studentNames),
    coMapping: safeArray(p?.coMapping),
    marks: safeNumber(p?.marks),
    maxMarks: safeNumber(p?.maxMarks),
  }));
}

// ---------------------------------------------------------------------------
// Section L: Final Comments
// ---------------------------------------------------------------------------

function normalizeFinalComments(raw) {
  if (!raw) return {};
  return {
    facultyObservations: safeString(raw.facultyObservations),
    cqiComments: safeString(raw.cqiComments),
    suggestionsForNext: safeString(raw.suggestionsForNext),
    remedialActivities: safeString(raw.remedialActivities),
  };
}

// ---------------------------------------------------------------------------
// Master normalizer
// ---------------------------------------------------------------------------

/**
 * Converts the raw form payload into a clean, consistent JSON structure.
 *
 * @param {Object} raw  Raw payload from the teacher's form
 * @returns {Object}    Normalised dossier data
 */
function normalizeDossierInput(raw) {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Invalid input: expected an object.');
  }

  return {
    courseInfo: normalizeCourseInfo(raw.courseInfo),
    courseObjectives: safeArray(raw.courseObjectives),
    courseOutcomes: normalizeCourseOutcomes(raw.courseOutcomes),
    syllabus: normalizeSyllabus(raw.syllabus),
    abcAnalysis: normalizeAbcAnalysis(raw.abcAnalysis),
    bloomsTaxonomy: normalizeBloomsTaxonomy(raw.bloomsTaxonomy),
    teachingActivities: normalizeTeachingActivities(raw.teachingActivities),
    mapping: normalizeMapping(raw.mapping),
    assessments: normalizeAssessments(raw.assessments),
    attainmentConfig: normalizeAttainmentConfig(raw.attainmentConfig),
    indirectAttainment: raw.indirectAttainment || null,  // { CO1: 70, CO2: 65, ... }
    gapActions: normalizeGapActions(raw.gapActions),
    projects: normalizeProjects(raw.projects),
    finalComments: normalizeFinalComments(raw.finalComments),
    referenceBooks: safeArray(raw.referenceBooks),
    textbooks: safeArray(raw.textbooks),
    onlineResources: safeArray(raw.onlineResources),
    submittedAt: new Date().toISOString(),
  };
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    normalizeDossierInput,
    normalizeCourseInfo,
    normalizeCourseOutcomes,
    normalizeSyllabus,
    normalizeAbcAnalysis,
    normalizeBloomsTaxonomy,
    normalizeTeachingActivities,
    normalizeMapping,
    normalizeAssessments,
    normalizeAttainmentConfig,
    normalizeGapActions,
    normalizeProjects,
    normalizeFinalComments,
    safeString,
    safeNumber,
    safeArray,
    ALL_PO_PSO,
  };
}

// Browser global
if (typeof window !== 'undefined') {
  window.AcademicNormalizer = {
    normalizeDossierInput,
    normalizeCourseInfo,
    normalizeCourseOutcomes,
    normalizeSyllabus,
    normalizeAbcAnalysis,
    normalizeBloomsTaxonomy,
    normalizeTeachingActivities,
    normalizeMapping,
    normalizeAssessments,
    normalizeAttainmentConfig,
    normalizeGapActions,
    normalizeProjects,
    normalizeFinalComments,
    safeString,
    safeNumber,
    safeArray,
    ALL_PO_PSO,
  };
}
