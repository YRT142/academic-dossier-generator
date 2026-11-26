/**
 * validation.js
 * Input validation for the Academic Course Dossier Generator.
 * This module is designed to run both in Node.js and inside n8n Code nodes.
 *
 * Usage inside n8n Code node:
 *   const { validateDossierInput } = require('./validation.js');  // if using require
 *   OR just paste the function bodies directly into the Code node.
 */

// ---------------------------------------------------------------------------
// Utility helpers
// ---------------------------------------------------------------------------

/**
 * Returns true if the value is a non-empty string.
 * @param {*} val
 * @returns {boolean}
 */
function isNonEmptyString(val) {
  return typeof val === 'string' && val.trim().length > 0;
}

/**
 * Returns true if val is a finite number >= min and <= max.
 * @param {*} val
 * @param {number} min
 * @param {number} max
 * @returns {boolean}
 */
function isValidNumber(val, min = 0, max = Infinity) {
  const n = Number(val);
  return Number.isFinite(n) && n >= min && n <= max;
}

/**
 * Escapes a string for safe insertion into HTML.
 * Prevents XSS from teacher-entered content.
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  if (typeof str !== 'string') return String(str ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ---------------------------------------------------------------------------
// Section A – Basic Course Information
// ---------------------------------------------------------------------------

/**
 * Validates Section A fields.
 * @param {Object} info
 * @returns {{ errors: string[], warnings: string[] }}
 */
function validateCourseInfo(info) {
  const errors = [];
  const warnings = [];

  const required = [
    ['institutionName', 'Institution Name'],
    ['department', 'Department'],
    ['facultyName', 'Faculty Name'],
    ['courseName', 'Course Name'],
    ['courseCode', 'Course Code'],
    ['branch', 'Branch'],
    ['semester', 'Semester'],
    ['academicSession', 'Academic Session'],
  ];

  for (const [key, label] of required) {
    if (!isNonEmptyString(info?.[key])) {
      errors.push(`${label} is required.`);
    }
  }

  if (info?.totalStudents !== undefined) {
    if (!isValidNumber(info.totalStudents, 1, 500)) {
      errors.push('Total Number of Students must be a number between 1 and 500.');
    }
  } else {
    warnings.push('Total Number of Students not provided.');
  }

  return { errors, warnings };
}

// ---------------------------------------------------------------------------
// Section B – Course Outcomes
// ---------------------------------------------------------------------------

/**
 * Validates Course Outcomes array.
 * @param {Array} outcomes  Array of { id, description }
 * @returns {{ errors: string[], warnings: string[] }}
 */
function validateCourseOutcomes(outcomes) {
  const errors = [];
  const warnings = [];

  if (!Array.isArray(outcomes) || outcomes.length === 0) {
    errors.push('At least one Course Outcome (CO) is required.');
    return { errors, warnings };
  }

  if (outcomes.length > 10) {
    warnings.push(`${outcomes.length} COs entered. Verify this is correct.`);
  }

  outcomes.forEach((co, idx) => {
    if (!isNonEmptyString(co?.id)) {
      errors.push(`CO at index ${idx + 1}: ID/label is required.`);
    }
    if (!isNonEmptyString(co?.description)) {
      errors.push(`CO at index ${idx + 1}: Description is required.`);
    }
  });

  return { errors, warnings };
}

// ---------------------------------------------------------------------------
// Section F – CO-PO-PSO Mapping
// ---------------------------------------------------------------------------

const VALID_MAPPING_VALUES = new Set([0, 1, 2, 3, '', null, undefined]);
const PO_COLUMNS = ['PO1','PO2','PO3','PO4','PO5','PO6','PO7','PO8','PO9','PO10','PO11','PO12'];
const PSO_COLUMNS = ['PSO1','PSO2','PSO3'];

/**
 * Validates the CO-PO-PSO mapping matrix.
 * @param {Array} mapping  Array of rows, each with coId and mapping values.
 * @returns {{ errors: string[], warnings: string[] }}
 */
function validateMapping(mapping) {
  const errors = [];
  const warnings = [];

  if (!Array.isArray(mapping) || mapping.length === 0) {
    warnings.push('CO-PO-PSO mapping not provided. The mapping table will be empty in the report.');
    return { errors, warnings };
  }

  mapping.forEach((row, idx) => {
    if (!isNonEmptyString(row?.coId)) {
      errors.push(`Mapping row ${idx + 1}: CO ID is required.`);
    }

    const allColumns = [...PO_COLUMNS, ...PSO_COLUMNS];
    for (const col of allColumns) {
      const val = row?.[col];
      if (val !== undefined && val !== null && val !== '') {
        const num = Number(val);
        if (![1, 2, 3].includes(num)) {
          errors.push(`Mapping row ${idx + 1}, ${col}: Value "${val}" is invalid. Use 1 (Low), 2 (Moderate), or 3 (Strong).`);
        }
      }
    }
  });

  return { errors, warnings };
}

// ---------------------------------------------------------------------------
// Section G – Assessments
// ---------------------------------------------------------------------------

/**
 * Validates an individual assessment record.
 * @param {Object} assessment
 * @param {number} idx
 * @returns {{ errors: string[], warnings: string[] }}
 */
function validateAssessment(assessment, idx) {
  const errors = [];
  const warnings = [];
  const label = `Assessment ${idx + 1} (${assessment?.name || 'unnamed'})`;

  if (!isNonEmptyString(assessment?.name)) {
    errors.push(`${label}: Assessment name is required.`);
  }

  if (!isValidNumber(assessment?.maxMarks, 1, 1000)) {
    errors.push(`${label}: Maximum marks must be a number between 1 and 1000.`);
  }

  if (assessment?.studentMarks) {
    if (!Array.isArray(assessment.studentMarks)) {
      errors.push(`${label}: studentMarks must be an array.`);
    } else {
      assessment.studentMarks.forEach((entry, si) => {
        const obtained = Number(entry?.obtainedMarks ?? entry?.marks);
        const max = Number(assessment.maxMarks);
        if (!Number.isFinite(obtained) || obtained < 0) {
          errors.push(`${label}, Student ${si + 1}: Obtained marks must be a non-negative number.`);
        } else if (obtained > max) {
          errors.push(`${label}, Student ${si + 1}: Obtained marks (${obtained}) exceed maximum (${max}).`);
        }
      });
    }
  } else {
    warnings.push(`${label}: No student marks provided. CO attainment for this assessment cannot be calculated.`);
  }

  return { errors, warnings };
}

/**
 * Validates all assessments.
 * @param {Array} assessments
 * @returns {{ errors: string[], warnings: string[] }}
 */
function validateAssessments(assessments) {
  const errors = [];
  const warnings = [];

  if (!Array.isArray(assessments) || assessments.length === 0) {
    warnings.push('No assessments provided. The report will not contain attainment calculations.');
    return { errors, warnings };
  }

  assessments.forEach((a, idx) => {
    const result = validateAssessment(a, idx);
    errors.push(...result.errors);
    warnings.push(...result.warnings);
  });

  return { errors, warnings };
}

// ---------------------------------------------------------------------------
// Section H – Attainment Methodology
// ---------------------------------------------------------------------------

/**
 * Validates the attainment methodology configuration.
 * @param {Object} config
 * @returns {{ errors: string[], warnings: string[] }}
 */
function validateAttainmentConfig(config) {
  const errors = [];
  const warnings = [];

  if (!config) {
    warnings.push('Attainment methodology not configured. CO attainment will not be calculated.');
    return { errors, warnings };
  }

  if (!isValidNumber(config.directWeightage, 0, 100)) {
    errors.push('Direct Assessment Weightage must be between 0 and 100.');
  }
  if (!isValidNumber(config.indirectWeightage, 0, 100)) {
    errors.push('Indirect Assessment Weightage must be between 0 and 100.');
  }

  const totalWeight = Number(config.directWeightage || 0) + Number(config.indirectWeightage || 0);
  if (Math.abs(totalWeight - 100) > 0.01) {
    errors.push(`Direct + Indirect weightage must sum to 100. Current sum: ${totalWeight}.`);
  }

  if (!isValidNumber(config.targetAttainment, 1, 100)) {
    errors.push('Target Attainment must be between 1 and 100.');
  }

  if (!isValidNumber(config.level1Threshold, 0, 100)) {
    errors.push('Level 1 threshold must be between 0 and 100.');
  }
  if (!isValidNumber(config.level2Threshold, 0, 100)) {
    errors.push('Level 2 threshold must be between 0 and 100.');
  }
  if (!isValidNumber(config.level3Threshold, 0, 100)) {
    errors.push('Level 3 threshold must be between 0 and 100.');
  }

  if (config.level1Threshold !== undefined &&
      config.level2Threshold !== undefined &&
      Number(config.level1Threshold) >= Number(config.level2Threshold)) {
    errors.push('Level 1 threshold must be less than Level 2 threshold.');
  }
  if (config.level2Threshold !== undefined &&
      config.level3Threshold !== undefined &&
      Number(config.level2Threshold) >= Number(config.level3Threshold)) {
    errors.push('Level 2 threshold must be less than Level 3 threshold.');
  }

  return { errors, warnings };
}

// ---------------------------------------------------------------------------
// Master validation entry point
// ---------------------------------------------------------------------------

/**
 * Validates the entire dossier input payload.
 * @param {Object} payload  The JSON payload from the teacher's form submission.
 * @returns {{ valid: boolean, errors: string[], warnings: string[] }}
 */
function validateDossierInput(payload) {
  const allErrors = [];
  const allWarnings = [];

  if (!payload || typeof payload !== 'object') {
    return { valid: false, errors: ['Payload is empty or invalid JSON.'], warnings: [] };
  }

  // Section A
  const infoResult = validateCourseInfo(payload.courseInfo);
  allErrors.push(...infoResult.errors);
  allWarnings.push(...infoResult.warnings);

  // Section B – Course Outcomes
  const coResult = validateCourseOutcomes(payload.courseOutcomes);
  allErrors.push(...coResult.errors);
  allWarnings.push(...coResult.warnings);

  // Section F – Mapping
  const mapResult = validateMapping(payload.mapping);
  allErrors.push(...mapResult.errors);
  allWarnings.push(...mapResult.warnings);

  // Section G – Assessments
  const assessResult = validateAssessments(payload.assessments);
  allErrors.push(...assessResult.errors);
  allWarnings.push(...assessResult.warnings);

  // Section H – Attainment config
  const configResult = validateAttainmentConfig(payload.attainmentConfig);
  allErrors.push(...configResult.errors);
  allWarnings.push(...configResult.warnings);

  return {
    valid: allErrors.length === 0,
    errors: allErrors,
    warnings: allWarnings,
  };
}

// ---------------------------------------------------------------------------
// CSV validation helpers
// ---------------------------------------------------------------------------

/**
 * Parses a CSV string into an array of objects using the first row as headers.
 * @param {string} csvText
 * @returns {{ headers: string[], rows: Object[], errors: string[] }}
 */
function parseCSV(csvText) {
  const errors = [];
  if (!isNonEmptyString(csvText)) {
    return { headers: [], rows: [], errors: ['CSV content is empty.'] };
  }

  // Split on \r\n or \n; remove fully blank lines
  const lines = csvText.split(/\r?\n/).filter(l => l.trim().length > 0);
  if (lines.length < 2) {
    return { headers: [], rows: [], errors: ['CSV must have at least a header row and one data row.'] };
  }

  const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
  const rows = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/^"|"$/g, ''));
    if (values.length !== headers.length) {
      errors.push(`CSV row ${i + 1}: Expected ${headers.length} columns but found ${values.length}.`);
      continue;
    }
    const row = {};
    headers.forEach((h, j) => { row[h] = values[j]; });
    rows.push(row);
  }

  return { headers, rows, errors };
}

// Export for use in Node.js / test runner
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateDossierInput,
    validateCourseInfo,
    validateCourseOutcomes,
    validateMapping,
    validateAssessments,
    validateAttainmentConfig,
    parseCSV,
    escapeHtml,
    isNonEmptyString,
    isValidNumber,
  };
}

// Browser global
if (typeof window !== 'undefined') {
  window.AcademicValidation = {
    validateDossierInput,
    validateCourseInfo,
    validateCourseOutcomes,
    validateMapping,
    validateAssessments,
    validateAttainmentConfig,
    parseCSV,
    escapeHtml,
    isNonEmptyString,
    isValidNumber,
  };
}
