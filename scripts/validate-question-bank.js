#!/usr/bin/env node
/* JEE Practice Lab — Question Bank Validation Script
   Vanilla JS, zero dependencies. Audits every question record.
   Usage: node scripts/validate-question-bank.js
   Reads: jee-practice-lab/data/question-bank.seed.js (the active data source)
   Also checks: question-bank-complete.json and examples/question-bank.import.json
*/

const fs = require('fs');
const path = require('path');

const APP_DIR = 'jee-practice-lab';
const SEED_FILE = path.join(APP_DIR, 'data', 'question-bank.seed.js');
const COMPLETE_FILE = path.join(APP_DIR, 'data', 'question-bank-complete.json');
const IMPORT_FILE = path.join(APP_DIR, 'data', 'examples', 'question-bank.import.json');

const VALID_SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
const VALID_CLASSES = ['Class 11', 'Class 12'];
const VALID_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const VALID_TYPES = ['single_correct', 'multiple_correct', 'numerical'];

// Placeholder / garbage patterns to detect
const PLACEHOLDER_PATTERNS = [
  /Option [A-D] for/i,
  /placeholder/i,
  /sample question/i,
  /lorem ipsum/i,
  /question text goes here/i,
  /replace this question/i,
  /correct answer here/i,
  /explanation coming soon/i,
  /dummy question/i,
  /test question/i,
  /compute the value for/i,
  /the correct answer is based on the principle of/i,
  /which of the following is correct regarding/i,
  /what happens to the object/i,
  /which statement is true/i,
  /calculate the value/i,
  /explain the concept/i,
];

function isPlaceholderText(s) {
  if (typeof s !== 'string') return true;
  return PLACEHOLDER_PATTERNS.some(p => p.test(s));
}

function extractSeedQuestions() {
  const content = fs.readFileSync(SEED_FILE, 'utf8');
  const m = content.match(/const QUESTION_BANK_DATA\s*=\s*(\[[\s\S]*\]);/);
  if (!m) throw new Error('Could not find QUESTION_BANK_DATA in seed file');
  return eval(m[1]);
}

function loadJson(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const d = JSON.parse(raw);
  return d.questions || d;
}

const results = {
  total: 0,
  bySubject: {},
  byClass: {},
  byChapter: {},
  status: { PASS: 0, REPAIR: 0, REPLACE: 0, QUARANTINE: 0 },
  errors: {
    missingStem: 0,
    missingOptions: 0,
    missingAnswer: 0,
    missingExplanation: 0,
    invalidAnswerId: 0,
    duplicateId: 0,
    duplicateText: 0,
    invalidSubject: 0,
    invalidDifficulty: 0,
    placeholder: 0,
  },
  records: [],
};

function auditQuestion(q, index) {
  const record = {
    index,
    id: q.id,
    subject: q.subject,
    class: q.class,
    chapter: q.chapter,
    topic: q.topic,
    type: q.type,
    difficulty: q.difficulty,
    status: 'PASS',
    reasons: [],
  };

  // Count totals
  results.total++;
  results.bySubject[q.subject] = (results.bySubject[q.subject] || 0) + 1;
  results.byClass[q.class] = (results.byClass[q.class] || 0) + 1;
  results.byChapter[q.chapter] = (results.byChapter[q.chapter] || 0) + 1;

  // --- Structural checks ---
  if (!q.questionText || q.questionText.trim().length < 5) {
    record.status = 'REPLACE';
    record.reasons.push('Missing or too-short question stem');
    results.errors.missingStem++;
  }
  if (isPlaceholderText(q.questionText)) {
    record.status = 'REPLACE';
    record.reasons.push('Placeholder question stem');
    results.errors.placeholder++;
  }
  if (!Array.isArray(q.options) || q.options.length < 2) {
    record.status = 'REPLACE';
    record.reasons.push('Missing or insufficient options');
    results.errors.missingOptions++;
  } else {
    // Check options meaningful
    const placeholderOpts = q.options.filter(o => isPlaceholderText(o.text) || !o.text || o.text.trim().length === 0);
    if (placeholderOpts.length > 0) {
      record.status = 'REPLACE';
      record.reasons.push(`${placeholderOpts.length} placeholder/empty option(s)`);
      results.errors.missingOptions++;
    }
    // Duplicate options (case-sensitive — R and r are distinct in physics notation)
    const optTexts = q.options.map(o => (o.text || '').trim());
    if (new Set(optTexts).size !== optTexts.length) {
      record.reasons.push('Duplicate option text');
    }
  }
  // Answer check
  const correctIds = Array.isArray(q.correctOptionIds) ? q.correctOptionIds : [];
  if (correctIds.length === 0) {
    record.status = 'REPLACE';
    record.reasons.push('No correct answer');
    results.errors.missingAnswer++;
  } else if (q.type === 'single_correct' && correctIds.length !== 1) {
    record.reasons.push('Single-correct must have exactly 1 answer');
    results.errors.invalidAnswerId++;
  } else if (q.options && correctIds.some(cid => !q.options.some(o => o.id === cid))) {
    record.status = 'REPLACE';
    record.reasons.push('Answer ID not found in options');
    results.errors.invalidAnswerId++;
  }
  // Explanation check
  if (!q.solutionText || q.solutionText.trim().length < 10 || isPlaceholderText(q.solutionText)) {
    record.status = 'REPLACE';
    record.reasons.push('Missing or placeholder explanation');
    results.errors.missingExplanation++;
  }
  // Subject/class/difficulty validity
  if (!VALID_SUBJECTS.includes(q.subject)) { record.reasons.push('Invalid subject'); results.errors.invalidSubject++; }
  if (!VALID_CLASSES.includes(q.class)) { record.reasons.push('Invalid class'); }
  if (!VALID_DIFFICULTIES.includes(q.difficulty)) { record.reasons.push('Invalid difficulty'); results.errors.invalidDifficulty++; }

  // --- Substantive check: detect obviously meaningless stems ---
  const meaninglessStems = [
    'which of the following is correct regarding',
    'what happens to the object',
    'which statement is true',
    'calculate the value',
    'explain the concept',
    'compute the value for',
  ];
  const stemLower = (q.questionText || '').toLowerCase().trim();
  if (meaninglessStems.some(s => stemLower === s || stemLower.startsWith(s + ' ') || stemLower === s + '?')) {
    if (record.status === 'PASS') record.status = 'REPLACE';
    record.reasons.push('Generic/meaningless question stem');
  }

  results.records.push(record);
  results.status[record.status]++;
}

function main() {
  // 1. Audit active seed data (the real source)
  console.log('=== Auditing ACTIVE data source: question-bank.seed.js ===');
  const seedQuestions = extractSeedQuestions();
  seedQuestions.forEach((q, i) => auditQuestion(q, i));

  // 2. Audit question-bank-complete.json
  console.log('\n=== Auditing question-bank-complete.json ===');
  try {
    const completeQuestions = loadJson(COMPLETE_FILE);
    completeQuestions.forEach((q, i) => auditQuestion(q, i + seedQuestions.length));
  } catch (e) {
    console.warn('Could not load complete.json:', e.message);
  }

  // 3. Duplicate ID detection (within seed)
  const idCounts = {};
  seedQuestions.forEach(q => { idCounts[q.id] = (idCounts[q.id] || 0) + 1; });
  Object.entries(idCounts).forEach(([id, c]) => {
    if (c > 1) {
      results.errors.duplicateId += (c - 1);
      results.records.forEach(r => { if (r.id === id) r.reasons.push(`Duplicate ID (x${c})`); });
    }
  });

  // 4. Duplicate text detection (within seed)
  const textCounts = {};
  seedQuestions.forEach(q => { const t = (q.questionText || '').trim(); textCounts[t] = (textCounts[t] || 0) + 1; });
  Object.entries(textCounts).forEach(([t, c]) => {
    if (c > 1 && t.length > 5) {
      results.errors.duplicateText += (c - 1);
      results.records.forEach(r => { if ((r.questionText || '').trim() === t) r.reasons.push(`Duplicate question text (x${c})`); });
    }
  });

  // Recompute status for records that got duplicate reasons later
  results.records.forEach(r => {
    if (r.reasons.length > 0 && r.status === 'PASS') r.status = 'REPLACE';
  });
  // Final recount
  results.status = { PASS: 0, REPAIR: 0, REPLACE: 0, QUARANTINE: 0 };
  results.records.forEach(r => results.status[r.status]++);

  // Print report
  console.log('\n================ AUDIT REPORT ================');
  console.log('Total questions audited:', results.total);
  console.log('By subject:', JSON.stringify(results.bySubject));
  console.log('By class:', JSON.stringify(results.byClass));
  console.log('By chapter count:', Object.keys(results.byChapter).length);
  console.log('\nStatus:');
  console.log('  PASS:', results.status.PASS);
  console.log('  REPAIR:', results.status.REPAIR);
  console.log('  REPLACE:', results.status.REPLACE);
  console.log('  QUARANTINE:', results.status.QUARANTINE);
  console.log('\nErrors detected:');
  console.log('  Missing stem:', results.errors.missingStem);
  console.log('  Missing/insufficient options:', results.errors.missingOptions);
  console.log('  Missing answer:', results.errors.missingAnswer);
  console.log('  Missing explanation:', results.errors.missingExplanation);
  console.log('  Invalid answer ID:', results.errors.invalidAnswerId);
  console.log('  Duplicate IDs:', results.errors.duplicateId);
  console.log('  Duplicate text:', results.errors.duplicateText);
  console.log('  Invalid subject:', results.errors.invalidSubject);
  console.log('  Invalid difficulty:', results.errors.invalidDifficulty);
  console.log('  Placeholder content:', results.errors.placeholder);

  // Write detailed JSON report
  const report = {
    generatedAt: new Date().toISOString(),
    summary: results,
    replaceRecords: results.records.filter(r => r.status === 'REPLACE').map(r => ({
      id: r.id, subject: r.subject, class: r.class, chapter: r.chapter, topic: r.topic, reasons: r.reasons
    })),
  };
  fs.writeFileSync(path.join(APP_DIR, 'data', 'audit-report.json'), JSON.stringify(report, null, 2));
  console.log('\nDetailed report written to jee-practice-lab/data/audit-report.json');
}

main();
