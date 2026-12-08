// JEE Practice Lab — Add New Mock Tests Script
// Run this in the browser console on the JEE Practice Lab page

async function addMockTests() {
  console.log('=== Adding New Mock Tests ===');

  // Get existing tests from the mock-tests.js module
  const existingTests = window.__JEE_MOCK_TESTS__ || [];
  console.log(`Existing mock tests: ${existingTests.length}`);

  // Get questions from database to select appropriate ones
  const prefix = 'jee_';
  const questionsRaw = localStorage.getItem(prefix + 'questions');
  const allQuestions = questionsRaw ? JSON.parse(questionsRaw) : [];

  // Helper to get question IDs by subject and chapters
  function getQuestionIds(subject, chapters, count) {
    const filtered = allQuestions.filter(q => {
      if (q.subject !== subject) return false;
      if (chapters && chapters.length > 0 && !chapters.includes(q.chapter)) return false;
      return q.enabled !== false;
    });

    // Shuffle and take first 'count'
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count).map(q => q.id);
  }

  // ============ 5 NEW JEE MOCK TESTS ============
  const newJeeMocks = [
    {
      id: 'MOCK-JEE-11-004',
      name: 'JEE Class 11 Mock 04 — Advanced Practice',
      category: 'Class 11 JEE',
      class: 'Class 11',
      exam: 'JEE',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      questionIds: [],
      questionCount: 75,
      durationMinutes: 180,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 25, marks: 100 },
        { subject: 'Chemistry', questions: 25, marks: 100 },
        { subject: 'Mathematics', questions: 25, marks: 100 }
      ],
      description: 'Class 11 advanced concepts for JEE. Focus on application-based questions from Rotational Motion, Thermodynamics, Chemical Equilibrium, Sequences and Series, Conic Sections.',
      chaptersCovered: {
        Physics: ['System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Kinetic Theory'],
        Chemistry: ['Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrocarbons'],
        Mathematics: ['Sequences and Series', 'Straight Lines', 'Conic Sections', 'Introduction to 3D Geometry', 'Limits and Derivatives']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-JEE-11-005',
      name: 'JEE Class 11 Mock 05 — Comprehensive Review',
      category: 'Class 11 JEE',
      class: 'Class 11',
      exam: 'JEE',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      questionIds: [],
      questionCount: 75,
      durationMinutes: 180,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 25, marks: 100 },
        { subject: 'Chemistry', questions: 25, marks: 100 },
        { subject: 'Mathematics', questions: 25, marks: 100 }
      ],
      description: 'Complete Class 11 comprehensive review. Balanced coverage with emphasis on concept integration and multi-topic problems.',
      chaptersCovered: {
        Physics: ['Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids'],
        Chemistry: ['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements', 'Chemical Bonding', 'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrogen', 's-Block', 'p-Block'],
        Mathematics: ['Sets', 'Relations and Functions', 'Trigonometric Functions', 'Complex Numbers', 'Linear Inequalities', 'Permutations and Combinations', 'Binomial Theorem', 'Sequences and Series']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-JEE-12-004',
      name: 'JEE Class 12 Mock 04 — Advanced Practice',
      category: 'Class 12 JEE',
      class: 'Class 12',
      exam: 'JEE',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      questionIds: [],
      questionCount: 75,
      durationMinutes: 180,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 25, marks: 100 },
        { subject: 'Chemistry', questions: 25, marks: 100 },
        { subject: 'Mathematics', questions: 25, marks: 100 }
      ],
      description: 'Class 12 advanced concepts for JEE. Focus on Electromagnetic Induction, Alternating Current, Wave Optics, Modern Physics, Coordination Chemistry, Organic Reaction Mechanisms, Calculus applications.',
      chaptersCovered: {
        Physics: ['Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics'],
        Chemistry: ['General Principles of Isolation', 'p-Block Elements', 'd- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines'],
        Mathematics: ['Application of Derivatives', 'Integrals', 'Application of Integrals', 'Differential Equations', 'Vector Algebra', 'Three Dimensional Geometry', 'Probability']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-JEE-12-005',
      name: 'JEE Class 12 Mock 05 — Comprehensive Review',
      category: 'Class 12 JEE',
      class: 'Class 12',
      exam: 'JEE',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      questionIds: [],
      questionCount: 75,
      durationMinutes: 180,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 25, marks: 100 },
        { subject: 'Chemistry', questions: 25, marks: 100 },
        { subject: 'Mathematics', questions: 25, marks: 100 }
      ],
      description: 'Complete Class 12 comprehensive review. Full syllabus coverage with balanced distribution across all topics.',
      chaptersCovered: {
        Physics: ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics'],
        Chemistry: ['Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'General Principles of Isolation', 'p-Block Elements', 'd- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines', 'Biomolecules', 'Polymers', 'Chemistry in Everyday Life'],
        Mathematics: ['Relations and Functions', 'Inverse Trigonometric Functions', 'Matrices', 'Determinants', 'Continuity and Differentiability', 'Application of Derivatives', 'Integrals', 'Application of Integrals', 'Differential Equations', 'Vector Algebra', 'Three Dimensional Geometry', 'Linear Programming', 'Probability']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-JEE-ADV-001',
      name: 'JEE Advanced Mock 01 — Advanced Pattern Practice',
      category: 'JEE Advanced',
      class: 'Combined',
      exam: 'JEE',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      questionIds: [],
      questionCount: 54,
      durationMinutes: 180,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 18, marks: 60 },
        { subject: 'Chemistry', questions: 18, marks: 60 },
        { subject: 'Mathematics', questions: 18, marks: 60 }
      ],
      description: 'JEE Advanced pattern practice mock. 54 questions (18 per subject) with JEE Advanced style marking. Includes single-correct, multiple-correct, and numerical type questions.',
      chaptersCovered: {
        Physics: ['System of Particles and Rotational Motion', 'Thermodynamics', 'Electromagnetic Induction', 'Wave Optics', 'Semiconductor Electronics'],
        Chemistry: ['Chemical Bonding', 'Coordination Compounds', 'Electrochemistry', 'Organic Chemistry', 'Chemical Kinetics'],
        Mathematics: ['Complex Numbers', 'Matrices and Determinants', 'Calculus', 'Vector Algebra', 'Probability']
      },
      enabled: true,
      source: 'Mock Test Generator'
    }
  ];

  // ============ 5 NEW NEET MOCK TESTS ============
  const newNeetMocks = [
    {
      id: 'MOCK-NEET-11-003',
      name: 'NEET Class 11 Mock 03 — Advanced Practice',
      category: 'Class 11 NEET',
      class: 'Class 11',
      exam: 'NEET',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      questionIds: [],
      questionCount: 180,
      durationMinutes: 200,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 45, marks: 180 },
        { subject: 'Chemistry', questions: 45, marks: 180 },
        { subject: 'Biology', questions: 90, marks: 360 }
      ],
      description: 'Class 11 advanced NEET practice. Focus on application-based questions from Thermodynamics, Chemical Equilibrium, Cell Biology, Plant and Human Physiology.',
      chaptersCovered: {
        Physics: ['System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Kinetic Theory', 'Oscillations', 'Waves'],
        Chemistry: ['Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrogen', 's-Block', 'p-Block', 'Organic Chemistry Basics', 'Hydrocarbons'],
        Biology: ['Cell - The Unit of Life', 'Biomolecules', 'Photosynthesis in Higher Plants', 'Respiration in Plants', 'Digestion and Absorption', 'Breathing and Exchange of Gases', 'Body Fluids and Circulation', 'Excretory Products and their Elimination', 'Neural Control and Coordination', 'Chemical Coordination and Integration']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-NEET-11-004',
      name: 'NEET Class 11 Mock 04 — Comprehensive Review',
      category: 'Class 11 NEET',
      class: 'Class 11',
      exam: 'NEET',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      questionIds: [],
      questionCount: 180,
      durationMinutes: 200,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 45, marks: 180 },
        { subject: 'Chemistry', questions: 45, marks: 180 },
        { subject: 'Biology', questions: 90, marks: 360 }
      ],
      description: 'Complete Class 11 NEET comprehensive review. Full NCERT syllabus coverage with emphasis on fundamental concepts.',
      chaptersCovered: {
        Physics: ['Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Kinetic Theory', 'Oscillations', 'Waves'],
        Chemistry: ['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements', 'Chemical Bonding', 'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrogen', 's-Block', 'p-Block', 'Organic Chemistry Basics', 'Hydrocarbons'],
        Biology: ['The Living World', 'Biological Classification', 'Plant Kingdom', 'Animal Kingdom', 'Cell - The Unit of Life', 'Biomolecules', 'Cell Cycle and Cell Division', 'Photosynthesis in Higher Plants', 'Respiration in Plants', 'Digestion and Absorption', 'Breathing and Exchange of Gases', 'Body Fluids and Circulation', 'Excretory Products and their Elimination', 'Locomotion and Movement', 'Neural Control and Coordination', 'Chemical Coordination and Integration']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-NEET-12-003',
      name: 'NEET Class 12 Mock 03 — Advanced Practice',
      category: 'Class 12 NEET',
      class: 'Class 12',
      exam: 'NEET',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      questionIds: [],
      questionCount: 180,
      durationMinutes: 200,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 45, marks: 180 },
        { subject: 'Chemistry', questions: 45, marks: 180 },
        { subject: 'Biology', questions: 90, marks: 360 }
      ],
      description: 'Class 12 advanced NEET practice. Focus on Electromagnetic Induction, Optics, Modern Physics, Coordination Chemistry, Organic Chemistry, Genetics, Evolution, Biotechnology.',
      chaptersCovered: {
        Physics: ['Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics'],
        Chemistry: ['Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'General Principles of Isolation', 'p-Block Elements', 'd- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines'],
        Biology: ['Reproduction', 'Genetics and Evolution', 'Biology and Human Welfare', 'Biotechnology and its Applications', 'Ecology and Environment', 'Human Reproduction', 'Sexual Reproduction in Flowering Plants', 'Human Health and Disease', 'Microbes in Human Welfare', 'Biotechnology: Principles and Processes', 'Evolution', 'Principles of Inheritance and Variation', 'Molecular Basis of Inheritance', 'Ecosystem', 'Organisms and Populations']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-NEET-12-004',
      name: 'NEET Class 12 Mock 04 — Comprehensive Review',
      category: 'Class 12 NEET',
      class: 'Class 12',
      exam: 'NEET',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      questionIds: [],
      questionCount: 180,
      durationMinutes: 200,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 45, marks: 180 },
        { subject: 'Chemistry', questions: 45, marks: 180 },
        { subject: 'Biology', questions: 90, marks: 360 }
      ],
      description: 'Complete Class 12 NEET comprehensive review. Full NCERT syllabus coverage across all subjects.',
      chaptersCovered: {
        Physics: ['Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics'],
        Chemistry: ['Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'General Principles of Isolation', 'p-Block Elements', 'd- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines', 'Biomolecules', 'Polymers', 'Chemistry in Everyday Life'],
        Biology: ['Reproduction', 'Genetics and Evolution', 'Biology and Human Welfare', 'Biotechnology and its Applications', 'Ecology and Environment', 'Human Reproduction', 'Sexual Reproduction in Flowering Plants', 'Human Health and Disease', 'Microbes in Human Welfare', 'Biotechnology: Principles and Processes', 'Evolution', 'Principles of Inheritance and Variation', 'Molecular Basis of Inheritance', 'Ecosystem', 'Organisms and Populations']
      },
      enabled: true,
      source: 'Mock Test Generator'
    },
    {
      id: 'MOCK-NEET-UG-001',
      name: 'NEET UG Mock 01 — Full Syllabus Practice',
      category: 'NEET UG',
      class: 'Combined',
      exam: 'NEET',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      questionIds: [],
      questionCount: 180,
      durationMinutes: 200,
      markingProfile: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      sections: [
        { subject: 'Physics', questions: 45, marks: 180 },
        { subject: 'Chemistry', questions: 45, marks: 180 },
        { subject: 'Biology', questions: 90, marks: 360 }
      ],
      description: 'NEET UG full syllabus practice mock. 180 questions (45 Physics, 45 Chemistry, 90 Biology) covering both Class 11 and Class 12 NCERT syllabus.',
      chaptersCovered: {
        Physics: ['Units and Measurements', 'Motion in a Straight Line', 'Motion in a Plane', 'Laws of Motion', 'Work, Energy and Power', 'System of Particles and Rotational Motion', 'Gravitation', 'Mechanical Properties of Solids', 'Mechanical Properties of Fluids', 'Thermal Properties of Matter', 'Kinetic Theory', 'Oscillations', 'Waves', 'Electric Charges and Fields', 'Electrostatic Potential and Capacitance', 'Current Electricity', 'Moving Charges and Magnetism', 'Magnetism and Matter', 'Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves', 'Ray Optics and Optical Instruments', 'Wave Optics', 'Dual Nature of Radiation and Matter', 'Atoms', 'Nuclei', 'Semiconductor Electronics'],
        Chemistry: ['Some Basic Concepts of Chemistry', 'Structure of Atom', 'Classification of Elements', 'Chemical Bonding', 'States of Matter', 'Thermodynamics', 'Equilibrium', 'Redox Reactions', 'Hydrogen', 's-Block', 'p-Block', 'Organic Chemistry Basics', 'Hydrocarbons', 'Solid State', 'Solutions', 'Electrochemistry', 'Chemical Kinetics', 'Surface Chemistry', 'General Principles of Isolation', 'p-Block Elements', 'd- and f-Block Elements', 'Coordination Compounds', 'Haloalkanes and Haloarenes', 'Alcohols, Phenols and Ethers', 'Aldehydes, Ketones and Carboxylic Acids', 'Amines', 'Biomolecules', 'Polymers', 'Chemistry in Everyday Life'],
        Biology: ['Diversity in Living World', 'Structural Organization in Animals and Plants', 'Cell Structure and Function', 'Plant Physiology', 'Human Physiology', 'Reproduction', 'Genetics and Evolution', 'Biology and Human Welfare', 'Biotechnology and its Applications', 'Ecology and Environment']
      },
      enabled: true,
      source: 'Mock Test Generator'
    }
  ];

  // Populate question IDs for each mock
  console.log('\nPopulating question IDs for JEE mocks...');
  for (const mock of newJeeMocks) {
    const ids = [];
    for (const section of mock.sections) {
      const subjectIds = getQuestionIds(section.subject, mock.chaptersCovered[section.subject], section.questions);
      ids.push(...subjectIds);
    }
    mock.questionIds = ids;
    console.log(`  ${mock.id}: ${ids.length} questions (${mock.sections.map(s => `${s.subject}: ${mock.questionIds.filter(id => allQuestions.find(q => q.id === id)?.subject === s.subject).length}`).join(', ')})`);
  }

  console.log('\nPopulating question IDs for NEET mocks...');
  for (const mock of newNeetMocks) {
    const ids = [];
    for (const section of mock.sections) {
      const subjectIds = getQuestionIds(section.subject, mock.chaptersCovered[section.subject], section.questions);
      ids.push(...subjectIds);
    }
    mock.questionIds = ids;
    console.log(`  ${mock.id}: ${ids.length} questions (${mock.sections.map(s => `${s.subject}: ${mock.questionIds.filter(id => allQuestions.find(q => q.id === id)?.subject === s.subject).length}`).join(', ')})`);
  }

  // Combine all tests
  const allNewTests = [...newJeeMocks, ...newNeetMocks];

  // Save to localStorage
  const testsRaw = localStorage.getItem(prefix + 'tests');
  const existingTestsInDb = testsRaw ? JSON.parse(testsRaw) : [];

  // Add new tests (avoid duplicates by ID)
  const existingIds = new Set(existingTestsInDb.map(t => t.id));
  const testsToAdd = allNewTests.filter(t => !existingIds.has(t.id));

  const allTests = [...existingTestsInDb, ...testsToAdd];
  localStorage.setItem(prefix + 'tests', JSON.stringify(allTests));

  // Also update the global mock tests array
  window.__JEE_MOCK_TESTS__ = [...existingTests, ...testsToAdd];

  console.log('\n=== Mock Test Addition Summary ===');
  console.log(`Existing tests in DB: ${existingTestsInDb.length}`);
  console.log(`New tests added: ${testsToAdd.length}`);
  console.log(`Total tests in DB: ${allTests.length}`);
  console.log(`JEE mocks added: ${newJeeMocks.length}`);
  console.log(`NEET mocks added: ${newNeetMocks.length}`);

  return { added: testsToAdd.length, total: allTests.length, tests: testsToAdd };
}

// Export for use
window.addMockTests = addMockTests;

console.log('Mock test functions loaded. Use addMockTests() to add new mocks.');