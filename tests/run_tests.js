/**
 * run_tests.js
 * Master test runner for Academic Course Dossier Generator
 * Runs calculations, validation, normalizer, and end-to-end report generation tests.
 */

const { runCalculationsTests } = require('./test_calculations.js');
const { runValidationTests } = require('./test_validation.js');
const { runNormalizerTests } = require('./test_normalizer.js');

const fs = require('fs');
const path = require('path');
const { normalizeDossierInput } = require('../backend/data-normalizer.js');
const { validateDossierInput } = require('../backend/validation.js');
const { runAllCalculations } = require('../backend/calculations.js');
const { generateReport } = require('../backend/report-generator.js');

console.log('====================================================');
console.log('   Academic Course Dossier Generator - Test Suite   ');
console.log('====================================================\n');

let totalPassed = 0;
let totalFailed = 0;

// Suite 1: Calculations
const calcRes = runCalculationsTests();
totalPassed += calcRes.passed;
totalFailed += calcRes.failed;
console.log();

// Suite 2: Validation
const valRes = runValidationTests();
totalPassed += valRes.passed;
totalFailed += valRes.failed;
console.log();

// Suite 3: Normalizer
const normRes = runNormalizerTests();
totalPassed += normRes.passed;
totalFailed += normRes.failed;
console.log();

// Suite 4: End-to-End Reference File Test
console.log('--- Running End-to-End Reference Dataset Test ---');
try {
  const samplePath = path.join(__dirname, 'sample-dossier-data.json');
  assert_file_exists: {
    if (!fs.existsSync(samplePath)) {
      throw new Error('sample-dossier-data.json does not exist');
    }
  }

  const rawData = JSON.parse(fs.readFileSync(samplePath, 'utf8'));
  
  // Validation
  const val = validateDossierInput(rawData);
  if (val.errors && val.errors.length > 0) {
    throw new Error('Reference dataset has validation errors: ' + val.errors.join('; '));
  }
  console.log('  ✓ Reference dataset passed input validation with 0 errors');
  totalPassed++;

  // Normalization
  const normalized = normalizeDossierInput(rawData);
  if (!normalized.courseInfo || !normalized.courseOutcomes || normalized.courseOutcomes.length === 0) {
    throw new Error('Normalization failed to produce valid course structure');
  }
  console.log('  ✓ Reference dataset successfully normalized');
  totalPassed++;

  // Calculations
  const results = runAllCalculations(normalized);
  if (!results.directCOAttainment || !results.finalCOAttainment || !results.poAttainment) {
    throw new Error('Calculations failed to produce attainment outputs');
  }
  console.log('  ✓ CO/PO attainment engine successfully computed reference metrics');
  totalPassed++;

  // HTML Report Generation
  const html = generateReport(normalized, results);
  if (!html || !html.includes('<!DOCTYPE html>') || html.length < 10000) {
    throw new Error('Report generator output invalid or incomplete');
  }
  console.log(`  ✓ HTML & SVG Academic Dossier generated (${html.length.toLocaleString()} bytes)`);
  totalPassed++;

} catch (err) {
  console.error('  ✗ End-to-End Reference Test Failed:', err.message);
  totalFailed++;
}

console.log('\n====================================================');
console.log(`Summary: ${totalPassed} passed, ${totalFailed} failed.`);
console.log('====================================================\n');

if (totalFailed > 0) {
  console.error('TEST SUITE FAILED!');
  process.exit(1);
} else {
  console.log('ALL TESTS PASSED SUCCESSFULLY! ✓\n');
  process.exit(0);
}
