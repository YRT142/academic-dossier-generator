/**
 * calculations.js
 * Academic attainment calculation engine for the Course Dossier Generator.
 *
 * All functions are pure – they receive data and return results.
 * No I/O, no side effects.
 *
 * Compatible with:
 *   - Node.js (via module.exports)
 *   - n8n Code nodes (copy-paste the function bodies)
 *   - Browser (global assignment at bottom)
 */

// ---------------------------------------------------------------------------
// 1. CO Attainment from a single assessment
// ---------------------------------------------------------------------------

/**
 * Calculates the percentage of students who scored >= threshold on a CO
 * within a given assessment.
 *
 * @param {Object[]} studentMarks  Array of { studentId, coMarks: { CO1: 8, CO2: 6, ... } }
 * @param {string}   coId          e.g. 'CO1'
 * @param {number}   maxMarks      Maximum marks allocated to this CO in this assessment
 * @param {number}   threshold     Passing threshold as a percentage (default 60)
 * @returns {{ attainmentPercent: number, passCount: number, totalCount: number }}
 */
function calcCOAttainmentFromAssessment(studentMarks, coId, maxMarks, threshold = 60) {
  if (!Array.isArray(studentMarks) || studentMarks.length === 0 || !maxMarks || maxMarks <= 0) {
    return { attainmentPercent: null, passCount: 0, totalCount: 0 };
  }

  const thresholdMarks = (threshold / 100) * maxMarks;
  let passCount = 0;
  let evaluatedCount = 0;

  for (const student of studentMarks) {
    const marks = Number(student?.coMarks?.[coId] ?? student?.[coId] ?? NaN);
    if (!Number.isFinite(marks)) continue;
    evaluatedCount++;
    if (marks >= thresholdMarks) passCount++;
  }

  if (evaluatedCount === 0) {
    return { attainmentPercent: null, passCount: 0, totalCount: 0 };
  }

  const attainmentPercent = (passCount / evaluatedCount) * 100;
  return { attainmentPercent: round2(attainmentPercent), passCount, totalCount: evaluatedCount };
}

// ---------------------------------------------------------------------------
// 2. Attainment Level
// ---------------------------------------------------------------------------

/**
 * Returns the attainment level (1, 2, 3) for a given percentage
 * based on the institution's configured thresholds.
 *
 * @param {number} percent    Attainment percentage (0-100)
 * @param {Object} config     { level1Threshold, level2Threshold, level3Threshold }
 * @returns {number|null}     1, 2, 3, 0 (below level 1), or null if config missing
 */
function getAttainmentLevel(percent, config) {
  if (!config || percent === null || !Number.isFinite(percent)) return null;
  const p = Number(percent);
  if (p >= Number(config.level3Threshold)) return 3;
  if (p >= Number(config.level2Threshold)) return 2;
  if (p >= Number(config.level1Threshold)) return 1;
  return 0;
}

// ---------------------------------------------------------------------------
// 3. Direct CO Attainment (combined across multiple assessments for one CO)
// ---------------------------------------------------------------------------

/**
 * Computes weighted average CO attainment across multiple assessments.
 *
 * @param {Object[]} assessmentResults
 *   Each: { assessmentName, weight, attainmentPercent }
 *   weights should sum to 100 (or they will be normalised)
 * @returns {{ weightedAttainment: number|null, breakdown: Object[] }}
 */
function calcDirectCOAttainment(assessmentResults) {
  if (!Array.isArray(assessmentResults) || assessmentResults.length === 0) {
    return { weightedAttainment: null, breakdown: [] };
  }

  const validResults = assessmentResults.filter(
    r => r.attainmentPercent !== null && Number.isFinite(Number(r.attainmentPercent))
  );

  if (validResults.length === 0) {
    return { weightedAttainment: null, breakdown: [] };
  }

  const totalWeight = validResults.reduce((sum, r) => sum + Number(r.weight || 0), 0);

  let weightedSum = 0;
  const breakdown = validResults.map(r => {
    const normalizedWeight = totalWeight > 0 ? (Number(r.weight) / totalWeight) * 100 : 100 / validResults.length;
    const contribution = (normalizedWeight / 100) * Number(r.attainmentPercent);
    weightedSum += contribution;
    return {
      assessmentName: r.assessmentName,
      weight: round2(normalizedWeight),
      attainmentPercent: round2(Number(r.attainmentPercent)),
      contribution: round2(contribution),
    };
  });

  return {
    weightedAttainment: round2(weightedSum),
    breakdown,
  };
}

// ---------------------------------------------------------------------------
// 4. Overall CO Attainment (direct + indirect)
// ---------------------------------------------------------------------------

/**
 * Computes final CO attainment from direct and indirect assessment attainment.
 *
 * @param {number|null} directAttainment    Weighted direct attainment %
 * @param {number|null} indirectAttainment  Weighted indirect attainment %
 * @param {Object} config                  { directWeightage, indirectWeightage }
 * @returns {number|null}
 */
function calcFinalCOAttainment(directAttainment, indirectAttainment, config) {
  if (!config) return null;

  const dw = Number(config.directWeightage || 0);
  const iw = Number(config.indirectWeightage || 0);

  if (directAttainment !== null && Number.isFinite(directAttainment) &&
      indirectAttainment !== null && Number.isFinite(indirectAttainment)) {
    return round2((dw / 100) * directAttainment + (iw / 100) * indirectAttainment);
  }
  if (directAttainment !== null && Number.isFinite(directAttainment)) {
    // Only direct data available – use direct only
    return round2(directAttainment);
  }
  return null;
}

// ---------------------------------------------------------------------------
// 5. PO Attainment from CO Attainment
// ---------------------------------------------------------------------------

/**
 * Calculates PO attainment by averaging CO attainments weighted by mapping strength.
 *
 * PO_i attainment = Σ(CO_j_attainment × mapping_ij) / Σ(mapping_ij)
 * where mapping_ij ∈ {1, 2, 3}
 *
 * @param {Object} coAttainments   { CO1: 75.5, CO2: 60.0, ... }  (percent, null if unavailable)
 * @param {Object[]} mappingRows   Array from CO-PO-PSO mapping section
 * @param {string[]} poList        e.g. ['PO1', ..., 'PO12', 'PSO1', 'PSO2', 'PSO3']
 * @returns {Object}               { PO1: { attainment, sumWeights, sumWeightedAtt }, ... }
 */
function calcPOAttainment(coAttainments, mappingRows, poList) {
  const result = {};

  for (const po of poList) {
    let sumWeights = 0;
    let sumWeightedAtt = 0;
    let hasData = false;

    for (const row of mappingRows) {
      const mappingVal = Number(row[po] || 0);
      if (mappingVal <= 0) continue;

      const coAtt = coAttainments[row.coId];
      if (coAtt === null || !Number.isFinite(coAtt)) continue;

      sumWeights += mappingVal;
      sumWeightedAtt += coAtt * mappingVal;
      hasData = true;
    }

    result[po] = {
      attainment: hasData && sumWeights > 0 ? round2(sumWeightedAtt / sumWeights) : null,
      sumWeights,
      sumWeightedAtt: round2(sumWeightedAtt),
    };
  }

  return result;
}

// ---------------------------------------------------------------------------
// 6. Gap Analysis
// ---------------------------------------------------------------------------

/**
 * Computes attainment gaps for all COs.
 *
 * @param {Object} coAttainments  { CO1: 75.5, CO2: null, ... }
 * @param {number} targetPercent  e.g. 70
 * @param {Object} config         Attainment config for level lookup
 * @returns {Object[]}
 */
function calcCOGaps(coAttainments, targetPercent, config) {
  const gaps = [];
  for (const [coId, attained] of Object.entries(coAttainments)) {
    const gap = attained !== null ? round2(targetPercent - attained) : null;
    gaps.push({
      coId,
      target: targetPercent,
      attained: attained !== null ? round2(attained) : null,
      gap: gap,
      met: gap !== null ? gap <= 0 : null,
      level: getAttainmentLevel(attained, config),
    });
  }
  return gaps;
}

/**
 * Computes attainment gaps for POs or PSOs.
 *
 * @param {Object} poAttainments  Output of calcPOAttainment
 * @param {number} targetPercent
 * @param {Object} config
 * @returns {Object[]}
 */
function calcPOGaps(poAttainments, targetPercent, config) {
  const gaps = [];
  for (const [poId, data] of Object.entries(poAttainments)) {
    const attained = data.attainment;
    const gap = attained !== null ? round2(targetPercent - attained) : null;
    gaps.push({
      poId,
      target: targetPercent,
      attained: attained !== null ? round2(attained) : null,
      gap,
      met: gap !== null ? gap <= 0 : null,
      level: getAttainmentLevel(attained, config),
    });
  }
  return gaps;
}

/**
 * Rule-based remedial action recommendation generator for identified attainment gaps.
 * Matches standard NBA continuous quality improvement (CQI) requirements.
 *
 * @param {Object[]} coGaps
 * @param {Object[]} poGaps
 * @param {Object[]} existingActions
 * @returns {Object[]}
 */
function generateRemedialRecommendations(coGaps, poGaps, existingActions = []) {
  const actions = Array.isArray(existingActions) ? [...existingActions] : [];
  const existingGapTexts = new Set(actions.map(a => (a.gap || '').toLowerCase()));

  for (const gapItem of (coGaps || [])) {
    if (gapItem.gap !== null && gapItem.gap > 0) {
      const coId = gapItem.coId;
      const gapVal = gapItem.gap;
      const alreadyCovered = Array.from(existingGapTexts).some(t => t.includes(coId.toLowerCase()));
      if (!alreadyCovered) {
        let reasonDesc = '';
        let actionDesc = '';
        let timelineDesc = 'Next Academic Session (Pre-Examination)';
        let respDesc = 'Course Faculty & Department Lab Instructor';

        if (gapVal >= 15) {
          reasonDesc = `Substantial comprehension shortfall in ${coId} topics during examination.`;
          actionDesc = `Organize 4 hours of dedicated remedial tutorial sessions and practical worksheets with 1-on-1 doubt clearing for ${coId}.`;
        } else if (gapVal >= 5) {
          reasonDesc = `Moderate performance deficit in descriptive/numerical applications of ${coId}.`;
          actionDesc = `Schedule 2 extra problem-solving tutorial classes and distribute solved question banks for ${coId}.`;
        } else {
          reasonDesc = `Minor marginal attainment gap in ${coId}.`;
          actionDesc = `Conduct targeted pre-examination revision and review previous year university question papers for ${coId}.`;
        }

        actions.push({
          gap: `${coId} attainment shortfall of ${gapVal}% against target of ${gapItem.target}%`,
          reason: reasonDesc,
          action: actionDesc,
          timeline: timelineDesc,
          responsibility: respDesc,
          isAutoRecommended: true,
        });
      }
    }
  }

  return actions;
}

// ---------------------------------------------------------------------------
// 7. Full calculation pipeline
// ---------------------------------------------------------------------------

/**
 * Runs all calculations given the normalised dossier data.
 *
 * @param {Object} data  Normalised dossier payload (from data-normalizer.js)
 * @returns {Object}     Complete calculation results
 */
function runAllCalculations(data) {
  const { courseOutcomes, assessments, mapping, attainmentConfig } = data;

  const PO_LIST = ['PO1','PO2','PO3','PO4','PO5','PO6','PO7','PO8','PO9','PO10','PO11','PO12','PSO1','PSO2','PSO3'];

  // ---- Step 1: Per-CO, per-assessment attainment ----
  const assessmentCOResults = {};  // assessmentName -> { coId -> attainment }

  for (const assessment of (assessments || [])) {
    const aName = assessment.name;
    assessmentCOResults[aName] = {};

    const hasExplicitCO = assessment.coMaxMarks && Object.keys(assessment.coMaxMarks).length > 0;

    for (const co of (courseOutcomes || [])) {
      const coId = co.id;
      if (hasExplicitCO && (!assessment.coMaxMarks[coId] || assessment.coMaxMarks[coId] <= 0)) {
        assessmentCOResults[aName][coId] = { attainmentPercent: null, passCount: 0, totalCount: 0 };
        continue;
      }
      const coMaxMarks = hasExplicitCO ? assessment.coMaxMarks[coId] : assessment.maxMarks;
      const result = calcCOAttainmentFromAssessment(
        assessment.studentMarks || [],
        coId,
        coMaxMarks,
        attainmentConfig?.passingThreshold || 60
      );
      assessmentCOResults[aName][coId] = result;
    }
  }

  // ---- Step 2: Direct CO Attainment across all assessments ----
  const directCOAttainment = {};  // coId -> { weightedAttainment, breakdown }

  for (const co of (courseOutcomes || [])) {
    const coId = co.id;
    const assessmentResults = [];

    for (const assessment of (assessments || [])) {
      const result = assessmentCOResults[assessment.name]?.[coId];
      if (result) {
        assessmentResults.push({
          assessmentName: assessment.name,
          weight: assessment.weight || 100 / (assessments.length || 1),
          attainmentPercent: result.attainmentPercent,
        });
      }
    }
    directCOAttainment[coId] = calcDirectCOAttainment(assessmentResults);
  }

  // ---- Step 3: Final CO Attainment (direct + indirect) ----
  const finalCOAttainment = {};  // coId -> percent|null

  for (const co of (courseOutcomes || [])) {
    const coId = co.id;
    const direct = directCOAttainment[coId]?.weightedAttainment ?? null;
    const indirect = data.indirectAttainment?.[coId] ?? null;
    finalCOAttainment[coId] = calcFinalCOAttainment(direct, indirect, attainmentConfig);
  }

  // ---- Step 4: CO Gaps ----
  const coGaps = calcCOGaps(finalCOAttainment, attainmentConfig?.targetAttainment || 70, attainmentConfig);

  // ---- Step 5: PO/PSO Attainment ----
  const poAttainment = calcPOAttainment(finalCOAttainment, mapping || [], PO_LIST);

  // ---- Step 6: PO/PSO Gaps ----
  const poGaps = calcPOGaps(poAttainment, attainmentConfig?.targetAttainment || 70, attainmentConfig);

  // ---- Step 7: Rule-Based Remedial Recommendations ----
  const recommendedActions = generateRemedialRecommendations(coGaps, poGaps, data.gapActions || []);

  // ---- Summary ----
  const coveredCOs = coGaps.filter(g => g.attained !== null).length;
  const metCOs = coGaps.filter(g => g.met === true).length;

  return {
    assessmentCOResults,
    directCOAttainment,
    finalCOAttainment,
    coGaps,
    poAttainment,
    poGaps,
    recommendedActions,
    summary: {
      totalCOs: courseOutcomes?.length || 0,
      coveredCOs,
      metCOs,
      overallDirectAttainment: coveredCOs > 0
        ? round2(Object.values(finalCOAttainment).filter(v => v !== null).reduce((s, v) => s + v, 0) / coveredCOs)
        : null,
    },
  };
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function round2(n) {
  return Math.round(Number(n) * 100) / 100;
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    calcCOAttainmentFromAssessment,
    getAttainmentLevel,
    calcDirectCOAttainment,
    calcFinalCOAttainment,
    calcPOAttainment,
    calcCOGaps,
    calcPOGaps,
    generateRemedialRecommendations,
    runAllCalculations,
    round2,
  };
}

// Browser global
if (typeof window !== 'undefined') {
  window.AcademicCalc = {
    calcCOAttainmentFromAssessment,
    getAttainmentLevel,
    calcDirectCOAttainment,
    calcFinalCOAttainment,
    calcPOAttainment,
    calcCOGaps,
    calcPOGaps,
    runAllCalculations,
    round2,
  };
}
