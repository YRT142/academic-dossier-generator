/**
 * report-generator.js
 * Generates the full HTML academic course dossier from normalised data + calculation results.
 *
 * Rules:
 *  - No external libraries (Chart.js, D3, etc.)
 *  - All charts use inline SVG
 *  - All user content is HTML-escaped before insertion
 *  - Output is a fully self-contained HTML string with embedded CSS
 */

// ---------------------------------------------------------------------------
// 0. HTML escaping (always applied to teacher data)
// ---------------------------------------------------------------------------
function esc(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeVal(val, fallback = '—') {
  const s = esc(val);
  return s.trim() === '' ? fallback : s;
}

// ---------------------------------------------------------------------------
// 1. SVG Chart generators
// ---------------------------------------------------------------------------

/**
 * Generates an SVG bar chart.
 * @param {Object[]} items  [{ label, value, maxValue? }]
 * @param {Object}   opts   { width, height, barColor, title, unit }
 * @returns {string}  SVG markup
 */
function svgBarChart(items, opts = {}) {
  const W = opts.width || 500;
  const H = opts.height || 280;
  const marginTop = 40;
  const marginBottom = 60;
  const marginLeft = 50;
  const marginRight = 20;

  if (!items || items.length === 0) {
    return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
      <text x="${W/2}" y="${H/2}" text-anchor="middle" fill="#666" font-size="13">No data available</text>
    </svg>`;
  }

  const maxVal = opts.maxValue || Math.max(...items.map(i => Number(i.value) || 0), 100);
  const barW = Math.floor((W - marginLeft - marginRight) / items.length) - 8;
  const chartH = H - marginTop - marginBottom;
  const barColor = opts.barColor || '#1e3a5f';
  const targetColor = opts.targetColor || '#e74c3c';
  const target = opts.target;

  let bars = '';
  let labels = '';
  let values = '';

  items.forEach((item, i) => {
    const x = marginLeft + i * (barW + 8) + 4;
    const val = Number(item.value) || 0;
    const barH = val === 0 ? 1 : Math.floor((val / maxVal) * chartH);
    const y = marginTop + chartH - barH;
    const fillColor = item.color || barColor;
    const textY = y - 4 < marginTop ? y + barH + 12 : y - 4;

    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${barH}" fill="${fillColor}" rx="3"/>`;
    values += `<text x="${x + barW/2}" y="${textY}" text-anchor="middle" font-size="10" fill="#333">${val.toFixed(1)}</text>`;
    labels += `<text x="${x + barW/2}" y="${H - marginBottom + 15}" text-anchor="middle" font-size="10" fill="#444" transform="rotate(-30 ${x + barW/2} ${H - marginBottom + 15})">${esc(item.label)}</text>`;
  });

  // Y-axis ticks
  let yAxis = '';
  for (let v = 0; v <= maxVal; v += maxVal / 5) {
    const y = marginTop + chartH - Math.floor((v / maxVal) * chartH);
    yAxis += `<line x1="${marginLeft - 5}" y1="${y}" x2="${W - marginRight}" y2="${y}" stroke="#eee" stroke-width="1"/>`;
    yAxis += `<text x="${marginLeft - 8}" y="${y + 4}" text-anchor="end" font-size="9" fill="#666">${Math.round(v)}</text>`;
  }

  // Target line
  let targetLine = '';
  if (target !== undefined) {
    const ty = marginTop + chartH - Math.floor((target / maxVal) * chartH);
    targetLine = `<line x1="${marginLeft}" y1="${ty}" x2="${W - marginRight}" y2="${ty}" stroke="${targetColor}" stroke-width="1.5" stroke-dasharray="5,3"/>
    <text x="${W - marginRight + 2}" y="${ty + 4}" font-size="9" fill="${targetColor}">Target</text>`;
  }

  // Title
  const title = opts.title ? `<text x="${W/2}" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#1e3a5f">${esc(opts.title)}</text>` : '';

  return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif">
    ${title}
    ${yAxis}
    ${bars}
    ${values}
    ${labels}
    ${targetLine}
    <line x1="${marginLeft}" y1="${marginTop}" x2="${marginLeft}" y2="${marginTop + chartH}" stroke="#999" stroke-width="1"/>
    <line x1="${marginLeft}" y1="${marginTop + chartH}" x2="${W - marginRight}" y2="${marginTop + chartH}" stroke="#999" stroke-width="1"/>
  </svg>`;
}

/**
 * Generates a simple horizontal attainment indicator SVG.
 */
function svgAttainmentGauge(achieved, target, label = '') {
  const W = 220;
  const H = 50;
  const pct = target > 0 ? Math.min((achieved / target) * 100, 100) : 0;
  const fillW = Math.floor((pct / 100) * 180);
  const color = pct >= 100 ? '#27ae60' : pct >= 60 ? '#f39c12' : '#e74c3c';
  return `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" font-family="Arial">
    <text x="0" y="12" font-size="10" fill="#333">${esc(label)}</text>
    <rect x="0" y="18" width="180" height="16" fill="#e9ecef" rx="4"/>
    <rect x="0" y="18" width="${fillW}" height="16" fill="${color}" rx="4"/>
    <text x="186" y="30" font-size="10" fill="#333">${achieved !== null ? achieved.toFixed(1) + '%' : 'N/A'}</text>
  </svg>`;
}

// ---------------------------------------------------------------------------
// 2. Table generators
// ---------------------------------------------------------------------------

function tableRow(cells, tag = 'td') {
  return `<tr>${cells.map(c => `<${tag}>${c}</${tag}>`).join('')}</tr>`;
}

function coPoTable(mapping, courseOutcomes) {
  if (!mapping || mapping.length === 0) return '<p>Mapping data not provided.</p>';

  const POs = ['PO1','PO2','PO3','PO4','PO5','PO6','PO7','PO8','PO9','PO10','PO11','PO12'];
  const PSOs = ['PSO1','PSO2','PSO3'];
  const allCols = [...POs, ...PSOs];

  const levelColor = { 1: '#d4edda', 2: '#fff3cd', 3: '#cce5ff', '': '#fff' };

  let html = `<table class="matrix-table">
    <thead>
      <tr>
        <th>CO</th>
        ${POs.map(p => `<th>${p}</th>`).join('')}
        ${PSOs.map(p => `<th>${p}</th>`).join('')}
      </tr>
    </thead>
    <tbody>`;

  for (const row of mapping) {
    html += `<tr><td class="co-label">${esc(row.coId)}</td>`;
    for (const col of allCols) {
      const val = row[col];
      const display = val !== null && val !== undefined ? val : '';
      const bg = levelColor[display] || '#fff';
      const bold = display !== '' ? 'font-weight:bold;' : '';
      html += `<td style="background:${bg};${bold}text-align:center;">${esc(String(display))}</td>`;
    }
    html += `</tr>`;
  }

  html += `</tbody></table>`;
  return html;
}

function attainmentTable(gaps, type = 'CO') {
  if (!gaps || gaps.length === 0) return '<p>No attainment data available.</p>';

  const statusBadge = (met) => {
    if (met === true) return '<span class="badge badge-success">✓ Met</span>';
    if (met === false) return '<span class="badge badge-danger">✗ Gap</span>';
    return '<span class="badge badge-secondary">N/A</span>';
  };

  let html = `<table>
    <thead><tr>
      <th>${type}</th>
      <th>Target (%)</th>
      <th>Attained (%)</th>
      <th>Gap</th>
      <th>Level</th>
      <th>Status</th>
    </tr></thead>
    <tbody>`;

  for (const g of gaps) {
    const att = g.attained !== null ? g.attained.toFixed(2) : 'N/A';
    const gap = g.gap !== null ? (g.gap > 0 ? `+${g.gap.toFixed(2)}` : g.gap.toFixed(2)) : 'N/A';
    const rowClass = g.met === true ? 'row-success' : g.met === false ? 'row-danger' : '';
    html += `<tr class="${rowClass}">
      <td><strong>${esc(g.coId || g.poId)}</strong></td>
      <td>${esc(String(g.target || '—'))}</td>
      <td>${esc(att)}</td>
      <td>${esc(gap)}</td>
      <td>${g.level !== null ? g.level : '—'}</td>
      <td>${statusBadge(g.met)}</td>
    </tr>`;
  }

  html += `</tbody></table>`;
  return html;
}

// ---------------------------------------------------------------------------
// 3. Report sections
// ---------------------------------------------------------------------------

function sectionHeader(num, title) {
  return `<div class="section-header">
    <span class="section-num">${esc(String(num))}</span>
    <span class="section-title">${esc(title)}</span>
  </div>`;
}

function pageBreak() {
  return `<div class="page-break"></div>`;
}

function coverPage(info) {
  return `<div class="cover-page">
    <div class="institution-logo-placeholder">🎓</div>
    <h1 class="institution-name">${safeVal(info.institutionName)}</h1>
    <p class="department">${safeVal(info.department)}</p>
    ${info.campus ? `<p class="campus">${esc(info.campus)}</p>` : ''}
    <div class="course-box">
      <div class="course-box-title">ACADEMIC COURSE DOSSIER</div>
      <table class="cover-table">
        <tr><td>Course Name</td><td>${safeVal(info.courseName)}</td></tr>
        <tr><td>Course Code</td><td>${safeVal(info.courseCode)}</td></tr>
        <tr><td>Branch</td><td>${safeVal(info.branch)}</td></tr>
        <tr><td>Year / Semester</td><td>${safeVal(info.year)} / ${safeVal(info.semester)}</td></tr>
        <tr><td>Section</td><td>${safeVal(info.section)}</td></tr>
        <tr><td>Academic Session</td><td>${safeVal(info.academicSession)}</td></tr>
        <tr><td>Faculty Name</td><td>${safeVal(info.facultyName)}</td></tr>
        <tr><td>Designation</td><td>${safeVal(info.facultyDesignation)}</td></tr>
        <tr><td>Total Students</td><td>${info.totalStudents !== null ? esc(String(info.totalStudents)) : '—'}</td></tr>
        <tr><td>Date of Report</td><td>${safeVal(info.dateOfReport)}</td></tr>
      </table>
    </div>
    <p class="disclaimer">Generated by Academic Course Dossier Generator. All data entered by faculty.</p>
  </div>`;
}

function syllabusSection(data) {
  const { courseObjectives, courseOutcomes, syllabus, referenceBooks, textbooks, onlineResources } = data;

  let html = `<section class="report-section">`;
  html += sectionHeader('1', 'Syllabus and Teaching Hours');

  if (courseObjectives && courseObjectives.length > 0) {
    html += `<h3>Course Objectives</h3><ol>`;
    courseObjectives.forEach(obj => { html += `<li>${esc(obj)}</li>`; });
    html += `</ol>`;
  }

  if (courseOutcomes && courseOutcomes.length > 0) {
    html += `<h3>Course Outcomes</h3><table>
      <thead><tr><th>CO</th><th>Description</th><th>Bloom's Level</th></tr></thead>
      <tbody>`;
    courseOutcomes.forEach(co => {
      html += `<tr>
        <td><strong>${esc(co.id)}</strong></td>
        <td>${esc(co.description)}</td>
        <td>${safeVal(co.bloomsLevel)}</td>
      </tr>`;
    });
    html += `</tbody></table>`;
  }

  if (syllabus && syllabus.length > 0) {
    html += `<h3>Unit-wise Syllabus and Teaching Hours</h3><table>
      <thead><tr><th>Unit</th><th>Title</th><th>Topics</th><th>Planned Hours</th><th>Actual Hours</th></tr></thead>
      <tbody>`;
    let totalPlanned = 0, totalActual = 0;
    syllabus.forEach(unit => {
      totalPlanned += Number(unit.plannedHours) || 0;
      totalActual += Number(unit.actualHours) || 0;
      html += `<tr>
        <td>${esc(unit.unitNo)}</td>
        <td>${esc(unit.title)}</td>
        <td>${unit.topics.map(t => esc(t)).join(', ')}</td>
        <td>${unit.plannedHours !== null ? unit.plannedHours : '—'}</td>
        <td>${unit.actualHours !== null ? unit.actualHours : '—'}</td>
      </tr>`;
    });
    html += `<tr class="total-row">
      <td colspan="3"><strong>Total</strong></td>
      <td><strong>${totalPlanned}</strong></td>
      <td><strong>${totalActual}</strong></td>
    </tr></tbody></table>`;
  }

  if (textbooks && textbooks.length > 0) {
    html += `<h3>Textbooks</h3><ol>${textbooks.map(t => `<li>${esc(t)}</li>`).join('')}</ol>`;
  }
  if (referenceBooks && referenceBooks.length > 0) {
    html += `<h3>Reference Books</h3><ol>${referenceBooks.map(r => `<li>${esc(r)}</li>`).join('')}</ol>`;
  }
  if (onlineResources && onlineResources.length > 0) {
    html += `<h3>Online Resources</h3><ol>${onlineResources.map(r => `<li>${esc(r)}</li>`).join('')}</ol>`;
  }

  html += `</section>`;
  return html;
}

function abcSection(abcAnalysis) {
  let html = `<section class="report-section">`;
  html += sectionHeader('2', 'ABC Analysis of Course Topics');

  if (!abcAnalysis || abcAnalysis.length === 0) {
    return html + `<p>ABC analysis data not provided.</p></section>`;
  }

  const categories = { A: [], B: [], C: [] };
  abcAnalysis.forEach(row => {
    const cat = (row.category || 'B').toUpperCase();
    if (categories[cat]) categories[cat].push(row);
  });

  html += `<div class="abc-legend">
    <span class="abc-a">A — High Importance (Core Topics)</span>
    <span class="abc-b">B — Moderate Importance</span>
    <span class="abc-c">C — Low Importance / Supplementary</span>
  </div>`;

  html += `<table>
    <thead><tr><th>#</th><th>Topic</th><th>Unit</th><th>Category</th><th>Importance</th><th>Student Preparedness</th><th>Remarks</th></tr></thead>
    <tbody>`;
  abcAnalysis.forEach((row, idx) => {
    const catClass = `abc-cell-${(row.category || 'b').toLowerCase()}`;
    html += `<tr>
      <td>${idx + 1}</td>
      <td>${esc(row.topic)}</td>
      <td>${esc(row.unit)}</td>
      <td class="${catClass}"><strong>${esc(row.category)}</strong></td>
      <td>${esc(row.importance)}</td>
      <td>${esc(row.studentPreparedness)}</td>
      <td>${esc(row.remarks)}</td>
    </tr>`;
  });
  html += `</tbody></table>`;

  // Summary chart
  const chartData = [
    { label: 'A (High)', value: categories.A.length, color: '#e74c3c' },
    { label: 'B (Moderate)', value: categories.B.length, color: '#f39c12' },
    { label: 'C (Low)', value: categories.C.length, color: '#27ae60' },
  ];
  html += `<div class="chart-container">${svgBarChart(chartData, { width: 300, height: 200, title: 'ABC Distribution' })}</div>`;

  html += `</section>`;
  return html;
}

function bloomsSection(bloomsTaxonomy) {
  let html = `<section class="report-section">`;
  html += sectionHeader('3', "Bloom's Taxonomy Classification");

  if (!bloomsTaxonomy || bloomsTaxonomy.length === 0) {
    return html + `<p>Bloom's Taxonomy data not provided.</p></section>`;
  }

  const levels = ['Remember', 'Understand', 'Apply', 'Analyze', 'Evaluate', 'Create'];
  const levelCounts = {};
  levels.forEach(l => { levelCounts[l] = 0; });
  bloomsTaxonomy.forEach(e => { if (levelCounts[e.level] !== undefined) levelCounts[e.level]++; });

  html += `<table>
    <thead><tr><th>Unit</th><th>Topic</th><th>Bloom's Level</th><th>CO Mapping</th></tr></thead>
    <tbody>`;
  bloomsTaxonomy.forEach(entry => {
    html += `<tr>
      <td>${esc(entry.unit)}</td>
      <td>${esc(entry.topic)}</td>
      <td><span class="blooms-badge blooms-${esc(entry.level.toLowerCase())}">${esc(entry.level)}</span></td>
      <td>${entry.coMapping.map(esc).join(', ')}</td>
    </tr>`;
  });
  html += `</tbody></table>`;

  // Level distribution chart
  const chartData = levels.map(l => ({ label: l, value: levelCounts[l] }));
  html += `<div class="chart-container">${svgBarChart(chartData, { width: 500, height: 220, title: "Bloom's Level Distribution" })}</div>`;

  html += `</section>`;
  return html;
}

function teachingSection(teachingActivities) {
  let html = `<section class="report-section">`;
  html += sectionHeader('4', 'Deployment of Teaching and Learning Resources');

  const act = teachingActivities || {};

  const renderList = (items, label) => {
    if (!items || items.length === 0) return '';
    return `<div class="activity-block">
      <strong>${esc(label)}:</strong>
      <ul>${items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>`;
  };

  if (act.methodology) {
    html += `<div class="activity-block"><strong>Teaching Methodology:</strong><p>${esc(act.methodology)}</p></div>`;
  }

  html += renderList(act.smartClassroom, 'Smart Classroom Activities');
  html += renderList(act.practicalDemos, 'Practical Demonstrations');
  html += renderList(act.caseStudies, 'Case Studies');
  html += renderList(act.expertLectures, 'Expert Lectures');
  html += renderList(act.guestLectures, 'Guest Lectures');
  html += renderList(act.assignments, 'Assignments');
  html += renderList(act.tutorials, 'Tutorials');
  html += renderList(act.groupProjects, 'Group Projects');
  html += renderList(act.revisionActivities, 'Revision Activities');
  html += renderList(act.learningResources, 'Learning Resources');

  html += `</section>`;
  return html;
}

function mappingSection(data) {
  const { mapping, courseOutcomes } = data;

  let html = `<section class="report-section">`;
  html += sectionHeader('5', 'CO-PO-PSO Mapping Matrix and Justification');

  html += `<div class="mapping-legend">
    <span class="ml-1">1 = Low Mapping</span>
    <span class="ml-2">2 = Moderate Mapping</span>
    <span class="ml-3">3 = Strong Mapping</span>
    <span class="ml-blank">Blank = Not Mapped</span>
  </div>`;

  html += `<div class="table-scroll">${coPoTable(mapping, courseOutcomes)}</div>`;

  // Justifications
  const withJustification = (mapping || []).filter(r => r.justification);
  if (withJustification.length > 0) {
    html += `<h3>Mapping Justifications</h3><table>
      <thead><tr><th>CO</th><th>Justification</th></tr></thead>
      <tbody>`;
    withJustification.forEach(r => {
      html += `<tr><td><strong>${esc(r.coId)}</strong></td><td>${esc(r.justification)}</td></tr>`;
    });
    html += `</tbody></table>`;
  }

  html += `</section>`;
  return html;
}

function facultyProfileSection(data) {
  const { courseInfo } = data;
  let html = `<section class="report-section">`;
  html += sectionHeader('6', 'Faculty Profile, Course Prerequisites, and Student Demographics');

  html += `<table class="profile-table">
    <tr><td><strong>Faculty Name</strong></td><td>${safeVal(courseInfo.facultyName)}</td>
        <td><strong>Designation</strong></td><td>${safeVal(courseInfo.facultyDesignation)}</td></tr>
    <tr><td><strong>Department</strong></td><td>${safeVal(courseInfo.department)}</td>
        <td><strong>Institution</strong></td><td>${safeVal(courseInfo.institutionName)}</td></tr>
    <tr><td><strong>Course</strong></td><td>${safeVal(courseInfo.courseName)}</td>
        <td><strong>Course Code</strong></td><td>${safeVal(courseInfo.courseCode)}</td></tr>
    <tr><td><strong>Branch</strong></td><td>${safeVal(courseInfo.branch)}</td>
        <td><strong>Semester</strong></td><td>${safeVal(courseInfo.semester)}</td></tr>
    <tr><td><strong>Section</strong></td><td>${safeVal(courseInfo.section)}</td>
        <td><strong>Total Students</strong></td><td>${courseInfo.totalStudents !== null ? courseInfo.totalStudents : '—'}</td></tr>
    <tr><td><strong>Academic Session</strong></td><td>${safeVal(courseInfo.academicSession)}</td>
        <td><strong>Date of Report</strong></td><td>${safeVal(courseInfo.dateOfReport)}</td></tr>
  </table>`;

  html += `</section>`;
  return html;
}

function assessmentSection(assessment, sectionNum, calcResults) {
  let html = `<section class="report-section">`;
  html += sectionHeader(sectionNum, `${esc(assessment.name)} — Assessment Details`);

  html += `<table class="assessment-info">
    <tr><td><strong>Assessment Type</strong></td><td>${safeVal(assessment.category || assessment.type)}</td>
        <td><strong>Date</strong></td><td>${safeVal(assessment.date)}</td></tr>
    <tr><td><strong>Maximum Marks</strong></td><td>${assessment.maxMarks !== null ? assessment.maxMarks : '—'}</td>
        <td><strong>Weight in CO Attainment</strong></td><td>${assessment.weight !== null ? assessment.weight + '%' : '—'}</td></tr>
  </table>`;

  if (assessment.studentMarks && assessment.studentMarks.length > 0) {
    const marks = assessment.studentMarks;
    const total = marks.reduce((s, m) => s + (Number(m.totalMarks) || 0), 0);
    const avg = total / marks.length;
    const max = assessment.maxMarks || 100;

    // Show first 20 students in table (truncate for large classes)
    const displayMarks = marks.slice(0, 20);
    html += `<h4>Student Marks ${marks.length > 20 ? `(Showing 20 of ${marks.length})` : ''}</h4>`;
    html += `<table>
      <thead><tr><th>#</th><th>Student ID</th><th>Name</th><th>Marks</th><th>Percentage</th></tr></thead>
      <tbody>`;
    displayMarks.forEach((m, idx) => {
      const pct = max > 0 ? ((Number(m.totalMarks) / max) * 100).toFixed(1) : '—';
      html += `<tr>
        <td>${idx + 1}</td>
        <td>${safeVal(m.studentId)}</td>
        <td>${safeVal(m.studentName)}</td>
        <td>${m.totalMarks !== null ? m.totalMarks : '—'}</td>
        <td>${pct}%</td>
      </tr>`;
    });
    html += `<tr class="total-row">
      <td colspan="3"><strong>Class Average</strong></td>
      <td><strong>${avg.toFixed(2)}</strong></td>
      <td><strong>${((avg / max) * 100).toFixed(1)}%</strong></td>
    </tr></tbody></table>`;

    // Bar chart of marks distribution
    const ranges = [
      { label: '0-39', min: 0, max: 39, count: 0, color: '#e74c3c' },
      { label: '40-59', min: 40, max: 59, count: 0, color: '#e67e22' },
      { label: '60-74', min: 60, max: 74, count: 0, color: '#f1c40f' },
      { label: '75-89', min: 75, max: 89, count: 0, color: '#2ecc71' },
      { label: '90-100', min: 90, max: 100, count: 0, color: '#27ae60' },
    ];
    marks.forEach(m => {
      const pct = max > 0 ? (Number(m.totalMarks) / max) * 100 : 0;
      const bucket = ranges.find(r => pct >= r.min && pct <= r.max);
      if (bucket) bucket.count++;
    });
    html += `<div class="chart-container">${svgBarChart(ranges.map(r => ({ label: r.label, value: r.count, color: r.color })), { width: 400, height: 220, title: 'Marks Distribution', maxValue: marks.length })}</div>`;
  }

  // CO-wise attainment for this assessment
  if (calcResults?.assessmentCOResults?.[assessment.name]) {
    const coResults = calcResults.assessmentCOResults[assessment.name];
    html += `<h4>CO-wise Attainment</h4><table>
      <thead><tr><th>CO</th><th>Pass Count</th><th>Total</th><th>Attainment %</th></tr></thead>
      <tbody>`;
    for (const [coId, result] of Object.entries(coResults)) {
      html += `<tr>
        <td><strong>${esc(coId)}</strong></td>
        <td>${result.passCount}</td>
        <td>${result.totalCount}</td>
        <td>${result.attainmentPercent !== null ? result.attainmentPercent.toFixed(2) + '%' : 'N/A'}</td>
      </tr>`;
    }
    html += `</tbody></table>`;
  }

  html += `</section>`;
  return html;
}

function coAttainmentSection(calcResults, attainmentConfig) {
  let html = `<section class="report-section">`;
  html += sectionHeader('13', 'CO Attainment Summary and Gap Analysis');

  if (!calcResults?.coGaps || calcResults.coGaps.length === 0) {
    return html + `<p>Insufficient data to calculate CO attainment. Please verify assessment data and attainment configuration.</p></section>`;
  }

  if (attainmentConfig) {
    html += `<div class="config-info">
      <strong>Attainment Configuration Used:</strong>
      Direct Assessment Weightage: ${attainmentConfig.directWeightage}% |
      Indirect Assessment Weightage: ${attainmentConfig.indirectWeightage}% |
      Target: ${attainmentConfig.targetAttainment}% |
      Passing Threshold: ${attainmentConfig.passingThreshold}% |
      Level 1: ≥${attainmentConfig.level1Threshold}% | Level 2: ≥${attainmentConfig.level2Threshold}% | Level 3: ≥${attainmentConfig.level3Threshold}%
    </div>`;
  }

  html += attainmentTable(calcResults.coGaps, 'CO');

  // Chart: CO Attainment bar chart
  const chartItems = calcResults.coGaps.map(g => ({
    label: g.coId,
    value: g.attained !== null ? g.attained : 0,
    color: g.met ? '#27ae60' : '#e74c3c',
  }));
  html += `<div class="chart-container">${svgBarChart(chartItems, {
    width: 500, height: 250, title: 'CO Attainment vs Target',
    target: attainmentConfig?.targetAttainment
  })}</div>`;

  html += `</section>`;
  return html;
}

function poAttainmentSection(calcResults, attainmentConfig) {
  let html = `<section class="report-section">`;
  html += sectionHeader('14', 'PO and PSO Attainment Through CO');

  if (!calcResults?.poGaps || calcResults.poGaps.length === 0) {
    return html + `<p>PO/PSO attainment cannot be calculated without CO attainment data and CO-PO-PSO mapping.</p></section>`;
  }

  const poGaps = calcResults.poGaps.filter(g => g.poId.startsWith('PO'));
  const psoGaps = calcResults.poGaps.filter(g => g.poId.startsWith('PSO'));

  html += `<h3>Programme Outcomes (PO) Attainment</h3>`;
  html += attainmentTable(poGaps, 'PO');

  if (psoGaps.length > 0) {
    html += `<h3>Programme Specific Outcomes (PSO) Attainment</h3>`;
    html += attainmentTable(psoGaps, 'PSO');
  }

  // Combined chart
  const chartItems = calcResults.poGaps
    .filter(g => g.attained !== null)
    .map(g => ({
      label: g.poId,
      value: g.attained,
      color: g.met ? '#1e3a5f' : '#e74c3c',
    }));

  if (chartItems.length > 0) {
    html += `<div class="chart-container">${svgBarChart(chartItems, {
      width: 600, height: 260, title: 'PO/PSO Attainment',
      target: attainmentConfig?.targetAttainment
    })}</div>`;
  }

  html += `</section>`;
  return html;
}

function gapSection(gapActions) {
  let html = `<section class="report-section">`;
  html += sectionHeader('15', 'Gap Identification and Bridging Activities');

  if (!gapActions || gapActions.length === 0) {
    return html + `<p>Gap analysis data not provided.</p></section>`;
  }

  html += `<table>
    <thead><tr>
      <th>CO</th>
      <th>Identified Weakness</th>
      <th>Reason for Gap</th>
      <th>Corrective Action</th>
      <th>Follow-up</th>
    </tr></thead>
    <tbody>`;
  gapActions.forEach(g => {
    html += `<tr>
      <td><strong>${esc(g.coId)}</strong></td>
      <td>${esc(g.weakness)}</td>
      <td>${esc(g.reason)}</td>
      <td>${esc(g.action)}</td>
      <td>${esc(g.followUp)}</td>
    </tr>`;
  });
  html += `</tbody></table></section>`;
  return html;
}

function finalSection(finalComments, calcResults) {
  let html = `<section class="report-section">`;
  html += sectionHeader('16', 'Final Course Analysis and Faculty CQI Comments');

  const summary = calcResults?.summary || {};

  html += `<div class="summary-box">
    <h3>Overall Course Attainment Summary</h3>
    <table>
      <tr><td>Total COs</td><td>${summary.totalCOs || '—'}</td></tr>
      <tr><td>COs with Data</td><td>${summary.coveredCOs || '—'}</td></tr>
      <tr><td>COs Meeting Target</td><td>${summary.metCOs || '—'}</td></tr>
      <tr><td>Overall Direct Attainment</td><td>${summary.overallDirectAttainment !== null && summary.overallDirectAttainment !== undefined ? summary.overallDirectAttainment.toFixed(2) + '%' : 'N/A'}</td></tr>
    </table>
  </div>`;

  const fc = finalComments || {};

  if (fc.facultyObservations) {
    html += `<h3>Faculty Observations</h3><p>${esc(fc.facultyObservations)}</p>`;
  }
  if (fc.cqiComments) {
    html += `<h3>Continuous Quality Improvement (CQI) Comments</h3><p>${esc(fc.cqiComments)}</p>`;
  }
  if (fc.remedialActivities) {
    html += `<h3>Remedial Activities Undertaken</h3><p>${esc(fc.remedialActivities)}</p>`;
  }
  if (fc.suggestionsForNext) {
    html += `<h3>Suggestions for Next Academic Session</h3><p>${esc(fc.suggestionsForNext)}</p>`;
  }

  html += `<div class="signature-block">
    <div class="sig-col">
      <div class="sig-line"></div>
      <p>Faculty Signature</p>
      <p>${safeVal(finalComments?._facultyName || '')}</p>
    </div>
    <div class="sig-col">
      <div class="sig-line"></div>
      <p>HOD Signature</p>
    </div>
    <div class="sig-col">
      <div class="sig-line"></div>
      <p>Principal Signature</p>
    </div>
  </div>`;

  html += `</section>`;
  return html;
}

// ---------------------------------------------------------------------------
// 4. CSS
// ---------------------------------------------------------------------------

function getReportCSS() {
  return `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: 'Inter', Arial, sans-serif;
      font-size: 11pt;
      line-height: 1.5;
      color: #1a1a1a;
      background: #f5f5f5;
    }

    .report-wrapper {
      max-width: 210mm;
      margin: 0 auto;
      background: white;
    }

    /* ---- Cover Page ---- */
    .cover-page {
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
      text-align: center;
      border: 3px solid #1e3a5f;
      margin: 20px;
    }
    .institution-logo-placeholder { font-size: 60px; margin-bottom: 16px; }
    .institution-name { font-size: 22pt; font-weight: 700; color: #1e3a5f; margin-bottom: 6px; }
    .department { font-size: 14pt; color: #2c5282; margin-bottom: 4px; }
    .campus { font-size: 11pt; color: #666; margin-bottom: 20px; }
    .course-box { border: 2px solid #1e3a5f; padding: 24px; margin: 20px 0; width: 100%; max-width: 500px; }
    .course-box-title { font-size: 16pt; font-weight: 700; color: #1e3a5f; margin-bottom: 16px; letter-spacing: 1px; }
    .cover-table { width: 100%; border-collapse: collapse; text-align: left; }
    .cover-table td { padding: 5px 8px; }
    .cover-table td:first-child { font-weight: 600; color: #1e3a5f; width: 45%; }
    .disclaimer { font-size: 8pt; color: #999; margin-top: 20px; font-style: italic; }

    /* ---- Sections ---- */
    .report-section { padding: 20px 24px; border-bottom: 1px solid #e2e8f0; }

    .section-header {
      display: flex;
      align-items: center;
      gap: 12px;
      background: #1e3a5f;
      color: white;
      padding: 10px 16px;
      margin: -20px -24px 20px -24px;
      border-radius: 0;
    }
    .section-num { font-size: 20pt; font-weight: 700; min-width: 36px; }
    .section-title { font-size: 13pt; font-weight: 600; }

    /* ---- Tables ---- */
    table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 10pt; }
    th { background: #1e3a5f; color: white; padding: 7px 10px; text-align: left; font-weight: 600; }
    td { padding: 6px 10px; border: 1px solid #dee2e6; }
    tr:nth-child(even) { background: #f8fafc; }
    .total-row { background: #e9f0fb !important; font-weight: 600; }
    .table-scroll { overflow-x: auto; }

    /* Matrix table */
    .matrix-table th, .matrix-table td { font-size: 9pt; padding: 4px 6px; text-align: center; }
    .matrix-table td:first-child { text-align: left; font-weight: 600; }
    .co-label { background: #f0f4f8; }

    /* Attainment rows */
    .row-success { background: #d4edda !important; }
    .row-danger { background: #f8d7da !important; }

    /* ---- Badges ---- */
    .badge { padding: 2px 7px; border-radius: 4px; font-size: 9pt; font-weight: 600; }
    .badge-success { background: #27ae60; color: white; }
    .badge-danger { background: #e74c3c; color: white; }
    .badge-secondary { background: #6c757d; color: white; }

    /* ---- Bloom's ---- */
    .blooms-badge { padding: 2px 8px; border-radius: 10px; font-size: 9pt; font-weight: 600; }
    .blooms-remember { background: #fce4ec; color: #880e4f; }
    .blooms-understand { background: #e8f5e9; color: #1b5e20; }
    .blooms-apply { background: #e3f2fd; color: #0d47a1; }
    .blooms-analyze { background: #fff3e0; color: #e65100; }
    .blooms-evaluate { background: #f3e5f5; color: #4a148c; }
    .blooms-create { background: #e0f2f1; color: #004d40; }

    /* ---- ABC ---- */
    .abc-legend { display: flex; gap: 16px; margin-bottom: 12px; font-size: 10pt; flex-wrap: wrap; }
    .abc-a { color: #e74c3c; font-weight: 600; }
    .abc-b { color: #e67e22; font-weight: 600; }
    .abc-c { color: #27ae60; font-weight: 600; }
    .abc-cell-a { background: #fde8e8 !important; }
    .abc-cell-b { background: #fff3e0 !important; }
    .abc-cell-c { background: #e8f5e9 !important; }

    /* ---- Mapping Legend ---- */
    .mapping-legend { display: flex; gap: 16px; margin-bottom: 12px; font-size: 10pt; flex-wrap: wrap; }
    .ml-1 { color: #27ae60; font-weight: 600; }
    .ml-2 { color: #f39c12; font-weight: 600; }
    .ml-3 { color: #2980b9; font-weight: 600; }
    .ml-blank { color: #999; }

    /* ---- Charts ---- */
    .chart-container { margin: 16px 0; padding: 12px; background: #f8f9fa; border: 1px solid #e2e8f0; border-radius: 6px; display: inline-block; }

    /* ---- Config Info ---- */
    .config-info { background: #e8f4fd; border-left: 4px solid #2980b9; padding: 10px 14px; margin-bottom: 16px; font-size: 9.5pt; }

    /* ---- Summary Box ---- */
    .summary-box { background: #f0f4f8; border: 2px solid #1e3a5f; padding: 16px; margin-bottom: 20px; border-radius: 6px; }
    .summary-box table { font-size: 11pt; }
    .summary-box td:first-child { font-weight: 600; color: #1e3a5f; width: 50%; }

    /* ---- Activity Blocks ---- */
    .activity-block { margin-bottom: 12px; }
    .activity-block ul { margin-left: 20px; margin-top: 4px; }

    /* ---- Profile Table ---- */
    .profile-table td { width: 25%; }
    .profile-table td:nth-child(odd) { font-weight: 600; color: #1e3a5f; background: #f0f4f8; }

    /* ---- Assessment Info ---- */
    .assessment-info td { width: 25%; }
    .assessment-info td:nth-child(odd) { font-weight: 600; color: #1e3a5f; }

    /* ---- Signature Block ---- */
    .signature-block { display: flex; justify-content: space-around; margin-top: 40px; }
    .sig-col { text-align: center; }
    .sig-line { border-top: 1px solid #333; width: 150px; margin: 0 auto 8px auto; }

    /* ---- TOC ---- */
    .toc { padding: 24px; }
    .toc h2 { font-size: 16pt; color: #1e3a5f; margin-bottom: 16px; }
    .toc-entry { display: flex; justify-content: space-between; padding: 5px 0; border-bottom: 1px dotted #ccc; font-size: 11pt; }
    .toc-entry:hover { background: #f0f4f8; }

    /* ---- Print Action Buttons (not printed) ---- */
    .print-actions {
      position: fixed;
      top: 20px;
      right: 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      z-index: 1000;
    }
    .print-btn {
      padding: 10px 20px;
      background: #1e3a5f;
      color: white;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      font-size: 11pt;
      font-weight: 600;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      text-align: center;
      text-decoration: none;
    }
    .print-btn:hover { background: #2c5282; }
    .print-btn.secondary { background: #4a5568; }

    h3 { color: #1e3a5f; font-size: 12pt; margin: 16px 0 8px 0; border-bottom: 1px solid #e2e8f0; padding-bottom: 4px; }
    h4 { color: #2c5282; font-size: 11pt; margin: 12px 0 6px 0; }
    p { margin: 8px 0; }
    ol, ul { margin-left: 20px; }
    li { margin-bottom: 3px; }

    /* ---- PRINT STYLES ---- */
    @media print {
      body { background: white; font-size: 10pt; }
      .print-actions { display: none !important; }
      .report-section { page-break-inside: avoid; }
      .cover-page { page-break-after: always; border: 2px solid #000; margin: 0; min-height: auto; padding: 20mm; }
      .page-break { page-break-after: always; }
      table { font-size: 9pt; }
      .matrix-table th, .matrix-table td { font-size: 8pt; }
      @page { size: A4 portrait; margin: 15mm 15mm 15mm 20mm; }
    }
  `;
}

// ---------------------------------------------------------------------------
// 5. Full report assembler
// ---------------------------------------------------------------------------

/**
 * Generates the complete HTML report.
 * @param {Object} data         Normalised dossier data
 * @param {Object} calcResults  Output from runAllCalculations()
 * @returns {string}            Complete HTML document
 */
function generateReport(data, calcResults) {
  const info = data.courseInfo || {};

  // Build assessment sections (7 through 12)
  let assessmentSections = '';
  const assessmentOrder = (data.assessments || []);
  assessmentOrder.forEach((assessment, idx) => {
    assessmentSections += assessmentSection(assessment, 7 + idx, calcResults);
    if (idx < assessmentOrder.length - 1) assessmentSections += pageBreak();
  });

  const toc = `<div class="toc">
    <h2>Table of Contents</h2>
    <div class="toc-entry"><span>1. Syllabus and Teaching Hours</span></div>
    <div class="toc-entry"><span>2. ABC Analysis</span></div>
    <div class="toc-entry"><span>3. Bloom's Taxonomy Classification</span></div>
    <div class="toc-entry"><span>4. Deployment of Teaching and Learning Resources</span></div>
    <div class="toc-entry"><span>5. CO-PO-PSO Mapping Matrix and Justification</span></div>
    <div class="toc-entry"><span>6. Faculty Profile and Student Demographics</span></div>
    ${assessmentOrder.map((a, i) => `<div class="toc-entry"><span>${7 + i}. ${esc(a.name)}</span></div>`).join('')}
    <div class="toc-entry"><span>13. CO Attainment Summary and Gap Analysis</span></div>
    <div class="toc-entry"><span>14. PO and PSO Attainment Through CO</span></div>
    <div class="toc-entry"><span>15. Gap Identification and Bridging Activities</span></div>
    <div class="toc-entry"><span>16. Final Course Analysis and Faculty CQI Comments</span></div>
  </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Academic Course Dossier — ${esc(info.courseName || 'Course')} | ${esc(info.academicSession || '')}</title>
  <meta name="description" content="Academic Course Dossier for ${esc(info.courseName || '')} by ${esc(info.facultyName || '')}">
  <style>${getReportCSS()}</style>
</head>
<body>

<!-- Action buttons (hidden in print) -->
<div class="print-actions" id="printActions">
  <button class="print-btn" onclick="window.print()">🖨️ Print / Save PDF</button>
  <button class="print-btn secondary" onclick="history.back()">✏️ Edit Inputs</button>
</div>

<div class="report-wrapper">

  ${coverPage(info)}
  ${pageBreak()}

  ${toc}
  ${pageBreak()}

  ${syllabusSection(data)}
  ${pageBreak()}

  ${abcSection(data.abcAnalysis)}
  ${pageBreak()}

  ${bloomsSection(data.bloomsTaxonomy)}
  ${pageBreak()}

  ${teachingSection(data.teachingActivities)}
  ${pageBreak()}

  ${mappingSection(data)}
  ${pageBreak()}

  ${facultyProfileSection(data)}
  ${pageBreak()}

  ${assessmentSections}
  ${pageBreak()}

  ${coAttainmentSection(calcResults, data.attainmentConfig)}
  ${pageBreak()}

  ${poAttainmentSection(calcResults, data.attainmentConfig)}
  ${pageBreak()}

  ${gapSection(calcResults?.recommendedActions || data.gapActions)}
  ${pageBreak()}

  ${finalSection(data.finalComments, calcResults)}

</div>

<script>
  // Page number placeholder (browser print handles actual pagination)
  document.querySelectorAll('.page-num').forEach((el, i) => { el.textContent = i + 1; });
</script>

</body>
</html>`;
}

// ---------------------------------------------------------------------------
// Exports
// ---------------------------------------------------------------------------

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateReport,
    svgBarChart,
    svgAttainmentGauge,
    attainmentTable,
    coPoTable,
    esc,
    safeVal,
    getReportCSS,
  };
}

// Browser global
if (typeof window !== 'undefined') {
  window.AcademicReport = {
    generateReport,
    svgBarChart,
    svgAttainmentGauge,
    attainmentTable,
    coPoTable,
    esc,
    safeVal,
    getReportCSS,
  };
}
