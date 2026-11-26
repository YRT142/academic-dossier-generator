/**
 * test_validation.js
 * Unit tests for validation.js
 */

const assert = require('assert');
const {
  validateDossierInput,
  validateCourseInfo,
  validateCourseOutcomes,
  validateMapping,
  validateAssessments,
  validateAttainmentConfig,
  parseCSV,
  escapeHtml,
} = require('../backend/validation.js');

function runValidationTests() {
  console.log('--- Running Validation Tests ---');
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`  ✓ ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ✗ ${name}:`, err.message);
      failed++;
    }
  }

  // 1. validateCourseInfo
  test('validateCourseInfo catches missing required fields', () => {
    const emptyRes = validateCourseInfo({});
    assert(emptyRes.errors.length >= 5);
    assert(emptyRes.errors.some(e => e.includes('Course Name')));
    assert(emptyRes.errors.some(e => e.includes('Course Code')));
    assert(emptyRes.errors.some(e => e.includes('Branch')));
    assert(emptyRes.errors.some(e => e.includes('Semester')));
  });

  test('validateCourseInfo passes with complete valid info', () => {
    const validInfo = {
      institutionName: 'Poornima College of Engineering',
      department: 'Department of Advance Computing',
      facultyName: 'Ms. Reena Sharma',
      courseName: 'Foundations of Data Science',
      courseCode: '243AI5-11',
      branch: 'CSE (AI)',
      semester: 'III',
      academicSession: '2025-2026',
      totalStudents: 60,
    };
    const res = validateCourseInfo(validInfo);
    assert.strictEqual(res.errors.length, 0);
  });

  // 2. validateCourseOutcomes
  test('validateCourseOutcomes rejects empty array and missing descriptions', () => {
    const res1 = validateCourseOutcomes([]);
    assert(res1.errors.length > 0);

    const res2 = validateCourseOutcomes([{ id: 'CO1', description: '' }]);
    assert(res2.errors.some(e => e.includes('Description is required')));
  });

  // 3. validateMapping
  test('validateMapping rejects invalid scale values', () => {
    const badMapping = [
      { coId: 'CO1', PO1: 4 }, // 4 is invalid, must be 1, 2, or 3
    ];
    const res = validateMapping(badMapping);
    assert(res.errors.some(e => e.includes('invalid')));
  });

  test('validateMapping accepts valid 1, 2, 3 and empty values', () => {
    const validMapping = [
      { coId: 'CO1', PO1: 3, PO2: 2, PO3: null },
    ];
    const res = validateMapping(validMapping);
    assert.strictEqual(res.errors.length, 0);
  });

  // 4. validateAttainmentConfig
  test('validateAttainmentConfig checks percentages within 0-100', () => {
    const badConfig = { directWeightage: 120, indirectWeightage: -10 };
    const res = validateAttainmentConfig(badConfig);
    assert(res.errors.length >= 2);
  });

  // 5. parseCSV
  test('parseCSV parses comma separated values with headers properly', () => {
    const csv = `RollNo,Name,Total,CO1,CO2\n24AI01,Alice,18,9,9\n24AI02,Bob,16,8,8`;
    const res = parseCSV(csv);
    assert.strictEqual(res.rows.length, 2);
    assert.strictEqual(res.headers.length, 5);
    assert.strictEqual(res.rows[0].RollNo, '24AI01');
    assert.strictEqual(res.rows[0].CO1, '9');
  });

  // 6. escapeHtml
  test('escapeHtml prevents XSS injection strings', () => {
    const raw = '<script>alert("XSS")</script>&"\'';
    const escaped = escapeHtml(raw);
    assert(!escaped.includes('<script>'));
    assert(escaped.includes('&lt;script&gt;'));
    assert(escaped.includes('&quot;'));
  });

  return { passed, failed };
}

if (require.main === module) {
  const { passed, failed } = runValidationTests();
  process.exit(failed > 0 ? 1 : 0);
}

module.exports = { runValidationTests };
