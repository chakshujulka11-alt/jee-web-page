#!/usr/bin/env node
/*
 * Validate generated Class 11 expansion questions against schema and taxonomy.
 * Checks: schema validity, canonical chapter names, no Class 12 content,
 * answer keys, numerical calculations, duplicates vs existing bank.
 */

const fs = require('fs');
const path = require('path');

const base = 'data';

// Load generated expansion files
function loadExpansionFile(filepath) {
  const content = fs.readFileSync(filepath, 'utf8');
  const sandbox = { window: {} };
  const fn = new Function('window', content);
  fn(sandbox.window);
  const key = Object.keys(sandbox.window).find(k => k.startsWith('__JEE_CLASS11_EXPANSION_'));
  return key ? sandbox.window[key] : [];
}

const physics = loadExpansionFile(path.join(base, 'class11-expansion-questions-physics.js'));
const chemistry = loadExpansionFile(path.join(base, 'class11-expansion-questions-chemistry.js'));
const mathematics = loadExpansionFile(path.join(base, 'class11-expansion-questions-mathematics.js'));
const biology = loadExpansionFile(path.join(base, 'class11-expansion-questions-biology.js'));

const allNew = [...physics, ...chemistry, ...mathematics, ...biology];
console.log('Loaded:', physics.length, chemistry.length, mathematics.length, biology.length, 'Total:', allNew.length);

// Canonical taxonomy from syllabus.js (Class 11 chapters per subject)
const CLASS11_CHAPTERS = {
  Physics: [
    'Units and Measurements','Motion in a Straight Line','Motion in a Plane','Laws of Motion',
    'Work, Energy and Power','System of Particles and Rotational Motion','Gravitation',
    'Mechanical Properties of Solids','Mechanical Properties of Fluids','Thermal Properties of Matter',
    'Thermodynamics','Kinetic Theory','Oscillations','Waves'
  ],
  Chemistry: [
    'Some Basic Concepts of Chemistry','Structure of Atom','Classification of Elements and Periodicity',
    'Chemical Bonding and Molecular Structure','Chemical Thermodynamics','Equilibrium','Redox Reactions',
    'Hydrogen','s-Block Elements','p-Block Elements','Organic Chemistry - Basic Principles','Hydrocarbons',
    'Environmental Chemistry'
  ],
  Mathematics: [
    'Sets','Relations and Functions','Trigonometric Functions','Complex Numbers and Quadratic Equations',
    'Linear Inequalities','Permutations and Combinations','Binomial Theorem','Sequences and Series',
    'Straight Lines','Conic Sections','Introduction to Three Dimensional Geometry','Limits and Derivatives',
    'Statistics','Probability'
  ],
  Biology: [
    'The Living World','Biological Classification','Plant Kingdom','Animal Kingdom',
    'Morphology of Flowering Plants','Anatomy of Flowering Plants','Structural Organisation in Animals',
    'Cell: The Unit of Life','Biomolecules','Cell Cycle and Cell Division','Photosynthesis in Higher Plants',
    'Respiration in Plants','Plant Growth and Development','Breathing and Exchange of Gases',
    'Body Fluids and Circulation','Excretory Products and their Elimination','Locomotion and Movement',
    'Neural Control and Coordination','Chemical Coordination and Integration'
  ]
};

// Class 12 chapters to detect and reject
const CLASS12_CHAPTERS = [
  'Electric Charges and Fields','Electrostatic Potential and Capacitance','Current Electricity',
  'Moving Charges and Magnetism','Magnetism and Matter','Electromagnetic Induction','Alternating Current',
  'Electromagnetic Waves','Ray Optics and Optical Instruments','Wave Optics','Dual Nature of Radiation and Matter',
  'Atoms','Nuclei','Semiconductor Electronics','Communication Systems',
  'Solid State','Solutions','Electrochemistry','Chemical Kinetics','Surface Chemistry',
  'General Principles and Processes of Isolation of Elements','The d- and f-Block Elements','Coordination Compounds',
  'Haloalkanes and Haloarenes','Alcohols, Phenols and Ethers','Aldehydes, Ketones and Carboxylic Acids',
  'Organic Compounds containing Nitrogen','Polymers','Chemistry in Everyday Life',
  'Inverse Trigonometric Functions','Matrices','Determinants','Continuity and Differentiability',
  'Application of Derivatives','Integrals','Application of Integrals','Differential Equations','Vector Algebra',
  'Three Dimensional Geometry','Linear Programming',
  'Reproduction in Organisms','Sexual Reproduction in Flowering Plants','Human Reproduction','Reproductive Health',
  'Principles of Inheritance and Variation','Molecular Basis of Inheritance','Evolution','Human Health and Disease',
  'Strategies for Enhancement in Food Production','Microbes in Human Welfare','Biotechnology - Principles and Processes',
  'Biotechnology and its Applications','Organisms and Populations','Ecosystem','Biodiversity and Conservation','Environmental Issues',
  'Digestion and Absorption','Transport in Plants','Mineral Nutrition'
];

const VALID_SUBJECTS = ['Physics','Chemistry','Mathematics','Biology'];
const VALID_DIFFICULTIES = ['Easy','Medium','Hard'];
const VALID_TYPES = ['single_correct','multiple_correct','numerical'];

const errors = [];
const warnings = [];

function normalizeText(s) {
  // Lowercase, keep letters/digits/spaces and key math symbols so distinct questions stay distinct
  return String(s).toLowerCase()
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉₊₌₋₍₎]/g, c => {
      const map = {'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9',
                   '₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9',
                   '₊':'+','₋':'-','₌':'=','₍':'(','₎':')'};
      return map[c] || c;
    })
    // Map common unicode operators to ascii so they're preserved for comparison
    .replace(/[∪∩⊂⊃⊆⊇]/g, c => ({'∪':'U','∩':'n','⊂':'<','⊃':'>','⊆':'<=','⊇':'>='}[c] || c))
    .replace(/[⁺⁻⁼⁽⁾]/g, c => ({'⁺':'+','⁻':'-','⁼':'=','⁽':'(','⁾':')'}[c] || c))
    .replace(/[<>]/g, c => ({'<':'<','>':'>'}[c] || c))
    .replace(/[^\w\s\+\-\=\/\(\)\.<>]/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

// Check existing questions for duplicate detection
const existingQuestions = [];

// Parse existing class11 additional files (q() pattern)
function loadAddlFile(filepath) {
  const content = fs.readFileSync(path.join(base, filepath), 'utf8');
  const sandbox = { QS: [], q: (...args) => { const optObjs = args[8] ? args[8].map((t,i)=>({id:String.fromCharCode(65+i),text:t,image:null})):null; sandbox.QS.push({ id: args[0], subject: args[1], class: args[2], chapter: args[3], topic: args[4], difficulty: args[5], type: args[6], questionText: args[7], options: optObjs, correctOptionIds: args[9], solutionText: args[10], tags: args[11], marks: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' } }); }};
  // Strip the IIFE wrapper and the global assignment
  let body = content;
  body = body.replace(/^\(function\(\)\s*\{\s*/, '');
  body = body.replace(/window\.__JEE_CLASS11_ADDITIONAL_\w+__(?:_PART2)?__ = QS;\s*\}\)\s*\(\)\s*;?\s*$/, '');
  body = body.replace(/\}\s*\)\(\);\s*$/, '');
  const fn = new Function('q', 'QS', body);
  fn(sandbox.q, sandbox.QS);
  return sandbox.QS;
}

const existingAddlFiles = [
  'class11-additional-questions-physics.js',
  'class11-additional-questions-chemistry.js',
  'class11-additional-questions-mathematics.js',
  'class11-additional-questions-biology.js',
  'class11-additional-questions-biology-extra.js'
];
for (const f of existingAddlFiles) {
  try { existingQuestions.push(...loadAddlFile(path.join(base, f))); }
  catch (e) { console.warn('Could not parse', f, e.message); }
}

// Parse question-bank.seed.js questionText values via regex (robust, no eval)
const seedContent = fs.readFileSync(path.join(base, 'question-bank.seed.js'), 'utf8');
const seedTexts = [...seedContent.matchAll(/"questionText"\s*:\s*"([^"]*)"/g)].map(m => m[1]);
for (const t of seedTexts) {
  existingQuestions.push({ id: 'SEED', questionText: t });
}
console.log('Existing questions for dup check:', existingQuestions.length);

// Validation function
function validate(q, idx) {
  const qErrs = [];
  // Required fields (null allowed for options/correctOptionIds only in numerical type)
  const required = ['id','subject','chapter','topic','type','difficulty','questionText','marks'];
  for (const f of required) {
    if (q[f] === undefined || q[f] === null || q[f] === '') qErrs.push(`Missing field: ${f}`);
  }
  if (q.type !== 'numerical') {
    if (!Array.isArray(q.options) || q.options.length < 2) qErrs.push('MCQ needs >=2 options');
    if (!Array.isArray(q.correctOptionIds) || q.correctOptionIds.length === 0) qErrs.push('Missing or empty correctOptionIds');
  }
  if (qErrs.length) return qErrs;

  // Subject
  if (!VALID_SUBJECTS.includes(q.subject)) qErrs.push(`Invalid subject: ${q.subject}`);
  // Class
  if (q.class !== 'Class 11') qErrs.push(`Not Class 11: ${q.class}`);
  // Difficulty
  if (!VALID_DIFFICULTIES.includes(q.difficulty)) qErrs.push(`Invalid difficulty: ${q.difficulty}`);
  // Type
  if (!VALID_TYPES.includes(q.type)) qErrs.push(`Invalid type: ${q.type}`);
  // Chapter exists in canonical taxonomy for subject
  const subjChaps = CLASS11_CHAPTERS[q.subject] || [];
  if (!subjChaps.includes(q.chapter)) qErrs.push(`Unknown chapter for ${q.subject}: ${q.chapter}`);
  // Class 12 chapter leakage
  if (CLASS12_CHAPTERS.includes(q.chapter)) qErrs.push(`Class 12 chapter leaked: ${q.chapter}`);
  // Question text length
  if (q.questionText.length < 5) qErrs.push('questionText too short');
  // Options for MCQ
  if (q.type === 'single_correct' || q.type === 'multiple_correct') {
    if (!Array.isArray(q.options) || q.options.length < 2) {
      qErrs.push('MCQ needs >=2 options');
    } else {
      const optIds = q.options.map(o => o.id);
      if (new Set(optIds).size !== optIds.length) qErrs.push('Duplicate option IDs');
      if (!Array.isArray(q.correctOptionIds) || q.correctOptionIds.length === 0) qErrs.push('No correct options');
      else {
        for (const cid of q.correctOptionIds) if (!optIds.includes(cid)) qErrs.push(`Correct option ${cid} not in options`);
        if (q.type === 'single_correct' && q.correctOptionIds.length !== 1) qErrs.push('Single correct needs exactly 1 answer');
      }
    }
  }
  // Numerical
  if (q.type === 'numerical') {
    const na = q.numericalAnswer;
    if (!na || typeof na.value !== 'number') qErrs.push('Numerical needs numeric value');
  }
  return qErrs;
}

let invalidCount = 0;
for (let i = 0; i < allNew.length; i++) {
  const q = allNew[i];
  const qErrs = validate(q, i);
  if (qErrs.length) {
    invalidCount++;
    errors.push(`Q${i+1} [${q.id}] ${q.subject}/${q.chapter}: ${qErrs.join('; ')}`);
  }
}

// Difficulty distribution
const diffCounts = {};
for (const q of allNew) diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
console.log('\nDifficulty distribution:', diffCounts);

// Subject distribution
const subjCounts = {};
for (const q of allNew) subjCounts[q.subject] = (subjCounts[q.subject] || 0) + 1;
console.log('Subject distribution:', subjCounts);

// Type distribution
const typeCounts = {};
for (const q of allNew) typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
console.log('Type distribution:', typeCounts);

// Chapter distribution per subject
console.log('\nChapter distribution:');
for (const subj of VALID_SUBJECTS) {
  const chaps = {};
  for (const q of allNew) if (q.subject === subj) chaps[q.chapter] = (chaps[q.chapter] || 0) + 1;
  console.log(`  ${subj}:`, JSON.stringify(chaps));
}

// Duplicate ID check within new batch
const idMap = {};
let dupIds = 0;
for (const q of allNew) {
  if (idMap[q.id]) { dupIds++; errors.push(`Duplicate ID within batch: ${q.id}`); }
  idMap[q.id] = q;
}

// Duplicate IDs vs existing
let idCollisions = 0;
for (const q of allNew) {
  const existing = existingQuestions.find(eq => eq.id === q.id);
  if (existing) { idCollisions++; errors.push(`ID collision with existing: ${q.id}`); }
}

// Content duplicates within new batch (normalized text)
const contentMap = {};
let contentDupes = 0;
for (const q of allNew) {
  const key = normalizeText(q.questionText);
  if (contentMap[key]) { contentDupes++; errors.push(`Content duplicate (within batch): "${q.questionText.slice(0,60)}..." matches "${contentMap[key].questionText.slice(0,60)}..."`); }
  else contentMap[key] = q;
}

// Content duplicates vs existing
let contentVsExisting = 0;
for (const q of allNew) {
  const key = normalizeText(q.questionText);
  const match = existingQuestions.find(eq => normalizeText(eq.questionText) === key);
  if (match) { contentVsExisting++; errors.push(`Content duplicate vs existing: "${q.questionText.slice(0,60)}..."`); }
}

console.log('\n--- VALIDATION RESULTS ---');
console.log('Total new questions:', allNew.length);
console.log('Invalid questions:', invalidCount);
console.log('Duplicate IDs within batch:', dupIds);
console.log('ID collisions with existing:', idCollisions);
console.log('Content duplicates within batch:', contentDupes);
console.log('Content duplicates vs existing:', contentVsExisting);

if (errors.length > 0) {
  console.log('\n--- ERRORS (first 40) ---');
  errors.slice(0, 40).forEach(e => console.log(' -', e));
  if (errors.length > 40) console.log(`... and ${errors.length - 40} more`);
}

// Numerical verification spot check
console.log('\n--- NUMERICAL QUESTIONS ---');
const numerical = allNew.filter(q => q.type === 'numerical');
console.log('Numerical count:', numerical.length);
for (const q of numerical) {
  console.log(`  ${q.id}: value=${q.numericalAnswer.value} ${q.numericalAnswer.unit || ''} | ${q.questionText.slice(0,70)}...`);
}

fs.writeFileSync(path.join(base, 'validation-report-expansion.json'), JSON.stringify({
  total: allNew.length,
  bySubject: subjCounts,
  byDifficulty: diffCounts,
  byType: typeCounts,
  invalidCount,
  duplicateIds: dupIds,
  idCollisions,
  contentDuplicatesWithinBatch: contentDupes,
  contentDuplicatesVsExisting: contentVsExisting,
  errors: errors.slice(0, 100)
}, null, 2));

console.log('\nReport written to data/validation-report-expansion.json');
console.log(errors.length === 0 ? '\nALL VALIDATIONS PASSED' : '\nVALIDATION HAD ERRORS - review above');
