/**
 * test_calculations.js
 * Unit tests for calculations.js
 */

const assert = require('assert');
const {
  calcCOAttainmentFromAssessment,
  getAttainmentLevel,
  calcDirectCOAttainment,
  calcFinalCOAttainment,
  calcPOAttainment,
  calcCOGaps,
  calcPOGaps,
  round2,
} = require('../backend/calculations.js');

function runCalculationsTests() {
  console.log('--- Running Calculations Tests ---');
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

  // 1. calcCOAttainmentFromAssessment
  test('calcCOAttainmentFromAssessment calculates exact pass percentage', () => {
    // 5 students, maxMarks = 10, passing threshold = 60% (6 marks)
    const marks = [
      { studentId: 'S1', CO1: 7 }, // pass
      { studentId: 'S2', CO1: 6 }, // pass
      { studentId: 'S3', CO1: 5 }, // fail
      { studentId: 'S4', CO1: 9 }, // pass
      { studentId: 'S5', CO1: 2 }, // fail
    ];
    const res = calcCOAttainmentFromAssessment(marks, 'CO1', 10, 60);
    assert.strictEqual(res.passCount, 3);
    assert.strictEqual(res.totalCount, 5);
    assert.strictEqual(res.attainmentPercent, 60.0);
  });

  test('calcCOAttainmentFromAssessment returns null when no student evaluated', () => {
    const marks = [
      { studentId: 'S1', CO2: 8 },
      { studentId: 'S2', CO2: 7 },
    ];
    const res = calcCOAttainmentFromAssessment(marks, 'CO1', 10, 60);
    assert.strictEqual(res.attainmentPercent, null);
    assert.strictEqual(res.passCount, 0);
  });

  test('calcCOAttainmentFromAssessment handles empty array and invalid maxMarks', () => {
    assert.strictEqual(calcCOAttainmentFromAssessment([], 'CO1', 10).attainmentPercent, null);
    assert.strictEqual(calcCOAttainmentFromAssessment([{ CO1: 5 }], 'CO1', 0).attainmentPercent, null);
  });

  // 2. getAttainmentLevel
  test('getAttainmentLevel assigns correct tier based on threshold', () => {
    const config = { level1Threshold: 40, level2Threshold: 60, level3Threshold: 70 };
    assert.strictEqual(getAttainmentLevel(75, config), 3);
    assert.strictEqual(getAttainmentLevel(70, config), 3);
    assert.strictEqual(getAttainmentLevel(65, config), 2);
    assert.strictEqual(getAttainmentLevel(60, config), 2);
    assert.strictEqual(getAttainmentLevel(45, config), 1);
    assert.strictEqual(getAttainmentLevel(40, config), 1);
    assert.strictEqual(getAttainmentLevel(35, config), 0);
    assert.strictEqual(getAttainmentLevel(null, config), null);
  });

  // 3. calcDirectCOAttainment
  test('calcDirectCOAttainment computes normalized weighted average', () => {
    const results = [
      { assessmentName: 'Midterm 1', weight: 30, attainmentPercent: 80 },
      { assessmentName: 'Midterm 2', weight: 30, attainmentPercent: 60 },
      { assessmentName: 'ESE', weight: 40, attainmentPercent: 70 },
    ];
    const res = calcDirectCOAttainment(results);
    // (0.3*80) + (0.3*60) + (0.4*70) = 24 + 18 + 28 = 70
    assert.strictEqual(res.weightedAttainment, 70);
    assert.strictEqual(res.breakdown.length, 3);
  });

  test('calcDirectCOAttainment filters out null/non-evaluated assessments', () => {
    const results = [
      { assessmentName: 'Midterm 1', weight: 30, attainmentPercent: 80 },
      { assessmentName: 'Midterm 2 (Not tested)', weight: 30, attainmentPercent: null },
      { assessmentName: 'ESE', weight: 30, attainmentPercent: 60 },
    ];
    const res = calcDirectCOAttainment(results);
    // valid weights: 30 + 30 = 60. Normalized weights: 50% and 50%
    // 0.5 * 80 + 0.5 * 60 = 70
    assert.strictEqual(res.weightedAttainment, 70);
  });

  // 4. calcFinalCOAttainment
  test('calcFinalCOAttainment combines direct and indirect weightage', () => {
    const config = { directWeightage: 80, indirectWeightage: 20 };
    const res = calcFinalCOAttainment(70, 80, config);
    // 0.8 * 70 + 0.2 * 80 = 56 + 16 = 72
    assert.strictEqual(res, 72);
  });

  test('calcFinalCOAttainment falls back to direct when indirect is missing', () => {
    const config = { directWeightage: 80, indirectWeightage: 20 };
    assert.strictEqual(calcFinalCOAttainment(75, null, config), 75);
  });

  // 5. calcPOAttainment
  test('calcPOAttainment computes weighted PO attainment from CO mapping', () => {
    const coAttainments = { CO1: 80, CO2: 60, CO3: 70 };
    const mapping = [
      { coId: 'CO1', PO1: 3, PO2: 2 },
      { coId: 'CO2', PO1: 1, PO2: null },
      { coId: 'CO3', PO1: null, PO2: 1 },
    ];
    const res = calcPOAttainment(coAttainments, mapping, ['PO1', 'PO2']);
    // PO1: (80*3 + 60*1) / (3 + 1) = (240 + 60) / 4 = 75
    // PO2: (80*2 + 70*1) / (2 + 1) = (160 + 70) / 3 = 76.67
    assert.strictEqual(res.PO1.attainment, 75);
    assert.strictEqual(res.PO2.attainment, 76.67);
  });

  // 6. calcCOGaps and calcPOGaps
  test('calcCOGaps identifies positive and negative gaps', () => {
    const coAttainments = { CO1: 75, CO2: 65 };
    const config = { level1Threshold: 40, level2Threshold: 60, level3Threshold: 70 };
    const gaps = calcCOGaps(coAttainments, 70, config);
    assert.strictEqual(gaps[0].coId, 'CO1');
    assert.strictEqual(gaps[0].gap, -5); // Target (70) - Attained (75) = -5 (Target met)
    assert.strictEqual(gaps[0].met, true);

    assert.strictEqual(gaps[1].coId, 'CO2');
    assert.strictEqual(gaps[1].gap, 5); // Target (70) - Attained (65) = 5 (Target unmet)
    assert.strictEqual(gaps[1].met, false);
  });

  return { passed, failed };
}

if (require.main === module) {
  const { passed, failed } = runCalculationsTests();
  process.exit(failed > 0 ? 1 : 0);
}

module.exports = { runCalculationsTests };
