/**
 * test_normalizer.js
 * Unit tests for data-normalizer.js
 */

const assert = require('assert');
const {
  normalizeDossierInput,
  normalizeCourseInfo,
  normalizeCourseOutcomes,
  normalizeSyllabus,
  normalizeMapping,
  normalizeAssessments,
  safeString,
  safeNumber,
  safeArray,
} = require('../backend/data-normalizer.js');

function runNormalizerTests() {
  console.log('--- Running Normalizer Tests ---');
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

  // 1. Primitive safe helpers
  test('safeString strips whitespace and provides fallback', () => {
    assert.strictEqual(safeString('  hello  '), 'hello');
    assert.strictEqual(safeString(null, 'default'), 'default');
    assert.strictEqual(safeString(undefined, ''), '');
  });

  test('safeNumber parses valid numbers and handles fallback', () => {
    assert.strictEqual(safeNumber('42'), 42);
    assert.strictEqual(safeNumber(3.14), 3.14);
    assert.strictEqual(safeNumber('invalid', null), null);
  });

  test('safeArray handles arrays, newline strings, and json strings', () => {
    assert.deepStrictEqual(safeArray(['a', 'b']), ['a', 'b']);
    assert.deepStrictEqual(safeArray('item1\nitem2'), ['item1', 'item2']);
    assert.deepStrictEqual(safeArray('["x", "y"]'), ['x', 'y']);
  });

  // 2. normalizeCourseOutcomes
  test('normalizeCourseOutcomes unifies id and targetAttainment', () => {
    const raw = [
      { code: 'CO1', description: 'Outcome 1', targetAttainment: '3.0' },
      { id: 'CO2', description: 'Outcome 2' },
    ];
    const norm = normalizeCourseOutcomes(raw);
    assert.strictEqual(norm[0].id, 'CO1');
    assert.strictEqual(norm[0].targetAttainment, 3.0);
    assert.strictEqual(norm[1].id, 'CO2');
    assert.strictEqual(norm[1].targetAttainment, 3.0); // default fallback
  });

  // 3. normalizeMapping
  test('normalizeMapping converts values to number or null', () => {
    const raw = [
      { coId: 'CO1', PO1: '3', PO2: '', PO3: 2 },
    ];
    const norm = normalizeMapping(raw);
    assert.strictEqual(norm[0].coId, 'CO1');
    assert.strictEqual(norm[0].PO1, 3);
    assert.strictEqual(norm[0].PO2, null);
    assert.strictEqual(norm[0].PO3, 2);
  });

  // 4. normalizeAssessments
  test('normalizeAssessments extracts CO marks and student records', () => {
    const raw = [
      {
        name: 'Midterm 1',
        maxMarks: '60',
        weight: '30',
        studentMarks: [
          { studentId: 'S1', studentName: 'Alice', totalMarks: 45, CO1: 25, CO2: 20 },
        ],
      },
    ];
    const norm = normalizeAssessments(raw);
    assert.strictEqual(norm[0].name, 'Midterm 1');
    assert.strictEqual(norm[0].maxMarks, 60);
    assert.strictEqual(norm[0].weight, 30);
    assert.strictEqual(norm[0].studentMarks[0].studentId, 'S1');
    assert.strictEqual(norm[0].studentMarks[0].CO1, 25);
  });

  return { passed, failed };
}

if (require.main === module) {
  const { passed, failed } = runNormalizerTests();
  process.exit(failed > 0 ? 1 : 0);
}

module.exports = { runNormalizerTests };
