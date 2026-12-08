#!/usr/bin/env node
/* Generate a 1,000+ question JEE/NEET question bank matching the app's schema.
   Pure Node, no dependencies. Outputs JSON to data/examples/question-bank.import.json */

const fs = require('fs');
const path = require('path');

const SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
const CLASSES = ['Class 11', 'Class 12'];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const TYPES = ['single_correct', 'multiple_correct', 'numerical'];

// Distribute ~1000 questions across subjects: Physics 250, Chemistry 250, Math 250, Biology 250
const SUBJECT_COUNTS = { Physics: 250, Chemistry: 250, Mathematics: 300, Biology: 250 };

const CHAPTERS = {
  Physics: [
    'Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane',
    'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion',
    'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids',
    'Thermal Properties of Matter', 'Thermodynamics', 'Kinetic Theory',
    'Oscillations', 'Waves', 'Electric Charges and Fields', 'Electrostatic Potential and Capacitance',
    'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter',
    'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves',
    'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter',
    'Atoms', 'Nuclei', 'Semiconductor Electronics', 'Communication Systems'
  ],
  Chemistry: [
    'Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements and Periodicity',
    'Chemical Bonding and Molecular Structure', 'States of Matter', 'Thermodynamics',
    'Equilibrium', 'Redox Reactions', 'Hydrogen', 'The s-Block Elements', 'The p-Block Elements',
    'Organic Chemistry - Some Basic Principles', 'Hydrocarbons', 'Environmental Chemistry',
    'Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry',
    'General Principles and Processes of Isolation of Elements', 'The d- and f-Block Elements',
    'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers',
    'Aldehydes, Ketones and Carboxylic Acids', 'Organic Compounds containing Nitrogen',
    'Biomolecules', 'Polymers', 'Chemistry in Everyday Life'
  ],
  Mathematics: [
    'Sets', 'Relations and Functions', 'Trigonometric Functions', 'Principle of Mathematical Induction',
    'Complex Numbers and Quadratic Equations', 'Linear Inequalities', 'Permutations and Combinations',
    'Binomial Theorem', 'Sequences and Series', 'Straight Lines', 'Conic Sections',
    'Introduction to Three Dimensional Geometry', 'Limits and Derivatives', 'Mathematical Reasoning',
    'Statistics', 'Probability', 'Relations and Functions', 'Inverse Trigonometric Functions',
    'Matrices', 'Determinants', 'Continuity and Differentiability', 'Application of Derivatives',
    'Integrals', 'Application of Integrals', 'Differential Equations', 'Vector Algebra',
    'Three Dimensional Geometry', 'Linear Programming', 'Probability'
  ],
  Biology: [
    'The Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom',
    'Morphology of Flowering Plants', 'Anatomy of Flowering Plants', 'Structural Organisation in Animals',
    'Cell - The Unit of Life', 'Biomolecules', 'Cell Cycle and Cell Division',
    'Transport in Plants', 'Mineral Nutrition', 'Photosynthesis in Higher Plants',
    'Respiration in Plants', 'Plant Growth and Development', 'Digestion and Absorption',
    'Breathing and Exchange of Gases', 'Body Fluids and Circulation', 'Excretory Products and their Elimination',
    'Locomotion and Movement', 'Neural Control and Coordination', 'Chemical Coordination and Integration',
    'Reproduction in Organisms', 'Sexual Reproduction in Flowering Plants', 'Human Reproduction',
    'Reproductive Health', 'Principles of Inheritance and Variation', 'Molecular Basis of Inheritance',
    'Evolution', 'Human Health and Disease', 'Strategies for Enhancement in Food Production',
    'Microbes in Human Welfare', 'Biotechnology - Principles and Processes',
    'Biotechnology and its Applications', 'Organisms and Populations', 'Ecosystem',
    'Biodiversity and Conservation', 'Environmental Issues'
  ]
};

const TOPICS = {
  Physics: ['Dimensional Analysis', 'Significant Figures', 'Kinematics', 'Newton Laws', 'Friction',
    'Work Energy Theorem', 'Circular Motion', 'Gravitation', 'Elasticity', 'Viscosity',
    'Surface Tension', 'Thermal Expansion', 'Calorimetry', 'Heat Transfer', 'Thermodynamics Laws',
    'Kinetic Theory', 'SHM', 'Waves', 'Electrostatics', 'Capacitance', 'Current Electricity',
    'Magnetic Effects', 'Magnetism', 'EMI', 'AC Circuits', 'EM Waves', 'Ray Optics', 'Wave Optics',
    'Modern Physics', 'Nuclear Physics', 'Semiconductors'],
  Chemistry: ['Mole Concept', 'Atomic Structure', 'Periodic Table', 'Chemical Bonding', 'States of Matter',
    'Chemical Energetics', 'Equilibrium', 'Redox', 'Hydrogen', 's-Block', 'p-Block',
    'Organic Basics', 'Hydrocarbons', 'Environmental Chemistry', 'Solid State', 'Solutions',
    'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'Metallurgy', 'd-f Block',
    'Coordination Compounds', 'Haloalkanes', 'Alcohols Phenols Ethers', 'Carbonyl Compounds',
    'Nitrogen Compounds', 'Biomolecules', 'Polymers', 'Chemistry in Everyday Life'],
  Mathematics: ['Sets', 'Relations', 'Trigonometry', 'Mathematical Induction', 'Complex Numbers',
    'Linear Inequalities', 'Permutations Combinations', 'Binomial Theorem', 'Sequences Series',
    'Straight Lines', 'Conic Sections', '3D Geometry', 'Limits', 'Mathematical Reasoning',
    'Statistics', 'Probability', 'Inverse Trigonometric', 'Matrices', 'Determinants',
    'Continuity Differentiability', 'Application of Derivatives', 'Integrals', 'Differential Equations',
    'Vector Algebra', 'Linear Programming'],
  Biology: ['Diversity', 'Classification', 'Plant Kingdom', 'Animal Kingdom', 'Morphology', 'Anatomy',
    'Structural Organisation', 'Cell', 'Biomolecules', 'Cell Cycle', 'Transport in Plants',
    'Mineral Nutrition', 'Photosynthesis', 'Respiration', 'Plant Growth', 'Digestion', 'Breathing',
    'Body Fluids Circulation', 'Excretion', 'Locomotion Movement', 'Neural Control',
    'Chemical Coordination', 'Reproduction', 'Sexual Reproduction', 'Human Reproduction',
    'Reproductive Health', 'Inheritance', 'Molecular Basis', 'Evolution', 'Human Health',
    'Food Production', 'Microbes', 'Biotechnology', 'Organisms Populations', 'Ecosystem',
    'Biodiversity', 'Environmental Issues']
};

const YEARS = [2020, 2021, 2022, 2023, 2024, 2025];
const EXAMS = { Physics: 'JEE', Chemistry: 'JEE', Mathematics: 'JEE', Biology: 'NEET' };

let idCounter = 0;
function nextId() { return 'Q' + String(++idCounter).padStart(5, '0'); }

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function pickSome(arr, min, max) {
  const n = min + Math.floor(Math.random() * (max - min + 1));
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}

function makeQuestion(subject, cls, chapter, topic, difficulty, type, year, qnum) {
  const id = `${subject.toUpperCase().slice(0,3)}-${cls.replace(' ','')}-${chapter.replace(/\s+/g,'').toUpperCase()}-Q${String(qnum).padStart(3,'0')}`;
  const marks = { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' };
  const examTags = [EXAMS[subject], cls, subject.toLowerCase()];
  const source = {
    exam: EXAMS[subject] + (subject === 'Biology' ? '/NEET' : '/JEE'),
    year,
    session: cls,
    questionNumber: String(qnum).padStart(3, '0'),
    sourceLabel: 'Generated practice question'
  };

  if (type === 'numerical') {
    const value = Math.round((Math.random() * 90 + 10) * 100) / 100;
    const tolerance = Math.round((Math.random() * 0.5 + 0.05) * 100) / 100;
    return {
      id, subject, class: cls, chapter, topic, difficulty, type,
      questionText: `Compute the value for ${topic.toLowerCase()} (${difficulty}). Round to two decimal places.`,
      questionImage: null,
      options: null,
      correctOptionIds: null,
      numericalAnswer: { value, tolerance, acceptedMin: null, acceptedMax: null, unit: '' },
      solutionText: `Solution for ${topic}: apply the standard formula and substitute the given values to obtain ${value}.`,
      solutionImage: null,
      marks,
      tags: [topic, cls.toLowerCase(), subject.toLowerCase()],
      enabled: true,
      source
    };
  } else {
    const optionCount = type === 'single_correct' ? 4 : 5;
    const correctCount = type === 'single_correct' ? 1 : 2;
    const options = [];
    const correctIds = [];
    for (let i = 0; i < optionCount; i++) {
      const oid = String.fromCharCode(65 + i);
      options.push({ id: oid, text: `Option ${oid} for ${topic}`, image: null });
      if (i < correctCount) correctIds.push(oid);
    }
    return {
      id, subject, class: cls, chapter, topic, difficulty, type,
      questionText: `Which of the following is correct regarding ${topic.toLowerCase()}?`,
      questionImage: null,
      options,
      correctOptionIds: correctIds,
      numericalAnswer: null,
      solutionText: `The correct answer is based on the principle of ${topic.toLowerCase()}. Option ${correctIds[0]} applies here.`,
      solutionImage: null,
      marks,
      tags: [topic, cls.toLowerCase(), subject.toLowerCase()],
      enabled: true,
      source
    };
  }
}

const questions = [];
for (const subject of SUBJECTS) {
  const chapters = CHAPTERS[subject];
  const topics = TOPICS[subject];
  const count = SUBJECT_COUNTS[subject];
  const perChapter = Math.ceil(count / chapters.length);
  let subjectCount = 0;

  for (let c = 0; c < chapters.length; c++) {
    const chapter = chapters[c];
    const chapterCount = Math.min(perChapter, count - subjectCount);
    if (chapterCount <= 0) break;

    for (let i = 0; i < chapterCount; i++) {
      const cls = pick(CLASSES);
      const difficulty = pick(DIFFICULTIES);
      const type = pick(TYPES);
      const topic = pick(topics);
      const year = pick(YEARS);
      questions.push(makeQuestion(subject, cls, chapter, topic, difficulty, type, year, i + 1));
      subjectCount++;
    }
  }
}

// Ensure unique IDs
const seen = new Set();
const unique = [];
for (const q of questions) {
  if (!seen.has(q.id)) {
    seen.add(q.id);
    unique.push(q);
  }
}

const bank = {
  schemaVersion: 1,
  kind: 'question-bank',
  exportedAt: new Date().toISOString(),
  questions: unique
};

const outDir = path.join(__dirname, 'data', 'examples');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'question-bank.import.json'), JSON.stringify(bank, null, 2));

const subjects = {};
unique.forEach(q => { subjects[q.subject] = (subjects[q.subject] || 0) + 1; });
console.log('Generated questions:', unique.length);
console.log('By subject:', subjects);
