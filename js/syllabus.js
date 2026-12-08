/**
 * JEE Practice Lab — Syllabus Section Mapping (Presentation Only)
 *
 * Display-only grouping keyed by canonical chapter names exactly as stored in
 * question records. This file does NOT modify any question record, tag, ID, or
 * chapter assignment. Unmapped chapters fall into "Other / Unmapped chapters".
 *
 * Structure: exam -> subject -> section -> { chapters: [canonical chapter names] }
 *
 * Exam keys: 'jee' (Physics/Chemistry/Mathematics), 'neet' (Physics/Chemistry/Biology),
 * 'custom' (all four subjects). Subjects use canonical Schema.VALID_SUBJECTS names.
 */

const Syllabus = {
  // Physics chapters (canonical names from question records)
  physics: {
    'Mechanics': [
      'Units and Measurements',
      'Motion in a Straight Line',
      'Motion in a Plane',
      'Laws of Motion',
      'Work, Energy and Power',
      'System of Particles and Rotational Motion',
      'Gravitation',
      'Mechanical Properties of Solids',
      'Mechanical Properties of Fluids',
      'Thermal Properties of Matter',
      'Kinetic Theory',
      'Oscillations',
      'Waves'
    ],
    'Electricity & Magnetism': [
      'Electric Charges and Fields',
      'Electrostatic Potential and Capacitance',
      'Current Electricity',
      'Moving Charges and Magnetism',
      'Magnetism and Matter',
      'Electromagnetic Induction',
      'Alternating Current',
      'Electromagnetic Waves'
    ],
    'Optics & Modern Physics': [
      'Ray Optics and Optical Instruments',
      'Wave Optics',
      'Dual Nature of Radiation and Matter',
      'Atoms',
      'Nuclei',
      'Semiconductor Electronics',
      'Communication Systems'
    ]
  },

  // Chemistry chapters (canonical names from question records)
  chemistry: {
    'Physical Chemistry': [
      'Some Basic Concepts of Chemistry',
      'Structure of Atom',
      'Chemical Bonding',
      'Chemical Bonding and Molecular Structure',
      'Thermodynamics',
      'Equilibrium',
      'Redox Reactions',
      'Solid State',
      'Solutions',
      'Electrochemistry',
      'Chemical Kinetics',
      'Surface Chemistry',
      'General Principles of Isolation of Elements'
    ],
    'Inorganic Chemistry': [
      'Classification of Elements and Periodicity',
      'Hydrogen',
      'The s-Block Elements',
      'The p-Block Elements',
      'p-Block Elements',
      'd- and f-Block Elements',
      'Coordination Compounds'
    ],
    'Organic Chemistry': [
      'Organic Chemistry',
      'Organic Chemistry - Some Basic Principles',
      'Organic Chemistry Basics',
      'Hydrocarbons',
      'Haloalkanes and Haloarenes',
      'Alcohols, Phenols and Ethers',
      'Aldehydes, Ketones',
      'Aldehydes, Ketones and Carboxylic Acids',
      'Amines',
      'Biomolecules',
      'Polymers',
      'Chemistry in Everyday Life',
      'Environmental Chemistry'
    ]
  },

  // Mathematics chapters (canonical names from question records)
  mathematics: {
    'Algebra': [
      'Sets',
      'Relations and Functions',
      'Complex Numbers',
      'Permutations and Combinations',
      'Binomial Theorem',
      'Sequences and Series',
      'Straight Lines',
      'Conic Sections',
      'Three Dimensional Geometry',
      'Linear Programming',
      'Linear Inequalities',
      'Mathematical Reasoning'
    ],
    'Vector Algebra': [
      'Vector Algebra'
    ],
    'Calculus': [
      'Limits and Derivatives',
      'Continuity and Differentiability',
      'Application of Derivatives',
      'Integrals',
      'Application of Integrals',
      'Differential Equations'
    ],
    'Trigonometry': [
      'Trigonometric Functions',
      'Inverse Trigonometric Functions',
      'Inverse Trigonometric'
    ],
    'Probability & Statistics': [
      'Probability',
      'Statistics'
    ],
    'Matrices & Determinants': [
      'Matrices',
      'Determinants'
    ]
  },

  // Biology chapters (canonical names from question records)
  biology: {
    'Diversity of Life': [
      'The Living World',
      'Biological Classification',
      'Plant Kingdom',
      'Animal Kingdom'
    ],
    'Cell Biology & Biomolecules': [
      'Cell - The Unit of Life',
      'Cell: The Unit of Life',
      'Biomolecules',
      'Cell Cycle and Cell Division'
    ],
    'Plant Physiology': [
      'Photosynthesis in Higher Plants',
      'Photosynthesis',
      'Respiration in Plants',
      'Respiration',
      'Transport in Plants',
      'Mineral Nutrition',
      'Plant Growth and Development'
    ],
    'Human Physiology': [
      'Digestion and Absorption',
      'Digestion',
      'Breathing and Exchange of Gases',
      'Body Fluids and Circulation',
      'Circulation',
      'Excretory Products and their Elimination',
      'Locomotion and Movement',
      'Neural Control and Coordination',
      'Chemical Coordination and Integration',
      'Human Health',
      'Human Health and Disease'
    ],
    'Genetics & Evolution': [
      'Genetics',
      'Evolution',
      'Principles of Inheritance and Variation',
      'Molecular Basis of Inheritance'
    ],
    'Reproduction': [
      'Reproduction in Organisms',
      'Sexual Reproduction in Flowering Plants',
      'Human Reproduction',
      'Reproductive Health',
      'Reproduction'
    ],
    'Ecology & Environment': [
      'Ecology',
      'Organisms and Populations',
      'Ecosystem',
      'Biodiversity and Conservation',
      'Environmental Issues'
    ],
    'Biotechnology': [
      'Biotechnology',
      'Biotechnology Principles and Processes',
      'Biotechnology: Principles and Processes',
      'Biotechnology Applications',
      'Biotechnology and its Applications',
      'Strategies for Enhancement in Food Production',
      'Microbes in Human Welfare'
    ]
  }
};

// Canonical subject IDs -> human-readable labels
Syllabus.SUBJECT_LABELS = {
  Physics: 'Physics',
  Chemistry: 'Chemistry',
  Mathematics: 'Mathematics',
  Biology: 'Biology'
};

// Valid subjects per exam context (preserves JEE/NEET separation)
Syllabus.EXAM_SUBJECTS = {
  jee: ['Physics', 'Chemistry', 'Mathematics'],
  neet: ['Physics', 'Chemistry', 'Biology'],
  custom: ['Physics', 'Chemistry', 'Mathematics', 'Biology']
};

// Canonical exam modes -> display labels
Syllabus.EXAM_LABELS = {
  jee: 'JEE',
  neet: 'NEET',
  custom: 'Custom'
};

// Build a flat lookup: chapter name -> { subject, section }
Syllabus.chapterMap = {};
const subjectKeys = ['physics', 'chemistry', 'mathematics', 'biology'];
for (const subject of subjectKeys) {
  const sections = Syllabus[subject];
  if (!sections || typeof sections !== 'object') continue;
  for (const [sectionName, chapters] of Object.entries(sections)) {
    if (!Array.isArray(chapters)) continue;
    for (const chapter of chapters) {
      Syllabus.chapterMap[chapter] = { subject: Syllabus.SUBJECT_LABELS[subject] || subject, section: sectionName };
    }
  }
};

// Get all known chapter names
Syllabus.allKnownChapters = function() {
  return Object.keys(Syllabus.chapterMap);
};

// Get sections for a subject, each with its chapters
Syllabus.getSectionsForSubject = function(subject) {
  const key = subject.toLowerCase();
  const sections = Syllabus[key];
  if (!sections) return [];
  return Object.entries(sections).map(([name, chapters]) => ({ name, chapters }));
};

// Resolve the section for a canonical chapter name (presentation only)
Syllabus.resolveSection = function(subject, chapter) {
  const entry = Syllabus.chapterMap[chapter];
  if (entry && entry.subject === subject) return entry.section;
  return null;
};

// Group questions by subject -> section -> chapter (presentation only, read-only)
Syllabus.groupQuestions = function(questions, subjectFilter) {
  const result = {};
  const subjects = subjectFilter ? [subjectFilter] : Object.keys(Syllabus.SUBJECT_LABELS);

  for (const subject of subjects) {
    result[subject] = {};
    const sections = Syllabus.getSectionsForSubject(subject);
    for (const { name: sectionName, chapters: sectionChapters } of sections) {
      result[subject][sectionName] = {};
      for (const chapter of sectionChapters) {
        result[subject][sectionName][chapter] = questions.filter(q =>
          q.subject === subject && q.chapter === chapter && q.enabled !== false
        );
      }
    }
    // Unmapped chapters for this subject
    const mapped = new Set(Syllabus.allKnownChapters().filter(c => Syllabus.chapterMap[c].subject === subject));
    const unmappedChapters = {};
    for (const q of questions) {
      if (q.subject === subject && q.enabled !== false && !mapped.has(q.chapter)) {
        if (!unmappedChapters[q.chapter]) unmappedChapters[q.chapter] = [];
        unmappedChapters[q.chapter].push(q);
      }
    }
    if (Object.keys(unmappedChapters).length > 0) {
      result[subject]['Other / Unmapped chapters'] = unmappedChapters;
    }
  }

  return result;
};

window.Syllabus = Syllabus;
