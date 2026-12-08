// JEE Practice Lab — Import Questions Script
// Run this in the browser console on the JEE Practice Lab page

async function importQuestions() {
  console.log('=== Starting Question Import ===');

  // Configuration
  const FILES = {
    jee: 'jee_pyq_style_practice_1000.jsonl',
    neet: 'neet_pyq_style_practice_1000.jsonl',
    hard: 'hard_bank_500_per_subject_2000.jsonl'
  };

  const VALID_SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
  const VALID_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
  const VALID_TYPES = ['single_correct', 'multiple_correct', 'numerical'];

  // Normalize difficulty
  function normalizeDifficulty(d) {
    if (d === 'Moderate') return 'Medium';
    if (d === 'JEE Advanced') return 'Hard';
    return d;
  }

  // Transform a JSONL record to app schema
  function transformRecord(record, sourceFile) {
    const normDiff = normalizeDifficulty(record.difficulty);

    // Validate
    if (!VALID_SUBJECTS.includes(record.subject)) {
      return { valid: false, error: `Invalid subject: ${record.subject}` };
    }
    if (!VALID_DIFFICULTIES.includes(normDiff)) {
      return { valid: false, error: `Invalid difficulty: ${record.difficulty} -> ${normDiff}` };
    }
    if (!VALID_TYPES.includes(record.question_type)) {
      return { valid: false, error: `Invalid type: ${record.question_type}` };
    }

    // Check for duplicate option texts
    const optionTexts = record.options.map(o => o.text.trim());
    if (new Set(optionTexts).size !== optionTexts.length) {
      return { valid: false, error: 'Duplicate option texts' };
    }

    // Verify correct_answer matches correct option
    const correctOption = record.options.find(o => o.id === record.correct_option_ids[0]);
    if (!correctOption || correctOption.text.trim() !== String(record.correct_answer).trim()) {
      return { valid: false, error: 'correct_answer does not match correct option' };
    }

    // Build app-format question
    const question = {
      id: record.id,
      subject: record.subject,
      chapter: record.chapter,
      topic: record.topic,
      type: record.question_type,
      difficulty: normDiff,
      questionText: record.question_text,
      questionImage: null,
      options: record.options.map(o => ({
        id: o.id,
        text: o.text,
        image: null
      })),
      correctOptionIds: record.correct_option_ids,
      numericalAnswer: null,
      solutionText: record.explanation,
      solutionImage: null,
      marks: {
        correct: 4,
        incorrect: -1,
        unanswered: 0,
        scoringRule: 'all_or_nothing'
      },
      tags: record.tags || [],
      enabled: true,
      source: {
        exam: record.exam,
        year: record.source_metadata?.year || null,
        session: record.source_metadata?.session || null,
        questionNumber: record.source_metadata?.questionNumber || null,
        sourceLabel: record.source_metadata?.source_note || 'Original practice question'
      },
      // Store original import metadata
      importMetadata: {
        sourceFile: sourceFile,
        contentFingerprint: record.content_fingerprint,
        originalExam: record.exam,
        originalDifficulty: record.difficulty,
        officialPyq: record.source_metadata?.official_pyq ?? false
      }
    };

    // Add visual field if present
    if (record.visual) {
      question.visual = record.visual;
    }

    return { valid: true, question };
  }

  // Read and parse JSONL file
  async function fetchAndParseJsonl(filename) {
    const response = await fetch(filename);
    const text = await response.text();
    const lines = text.trim().split('\n');
    const records = [];
    for (const line of lines) {
      try {
        records.push(JSON.parse(line));
      } catch (e) {
        console.warn('Failed to parse line:', e.message);
      }
    }
    return records;
  }

  // Main import process
  const prefix = 'jee_';
  const STORE_KEY = 'questions';

  // Get existing questions
  const existingRaw = localStorage.getItem(prefix + STORE_KEY);
  const existingQuestions = existingRaw ? JSON.parse(existingRaw) : [];
  const existingIds = new Set(existingQuestions.map(q => q.id));

  console.log(`Existing questions in database: ${existingQuestions.length}`);

  let totalAdded = 0;
  let totalSkipped = 0;
  let totalErrors = 0;
  const errors = [];

  for (const [sourceKey, filename] of Object.entries(FILES)) {
    console.log(`\n--- Processing ${sourceKey} (${filename}) ---`);

    // Note: We can't fetch local files directly in browser
    // This script needs the files to be served or embedded
    console.log(`File ${filename} needs to be available via HTTP or embedded`);

    // For now, we'll use the already-loaded data from the validation script
    // In practice, you'd run this after serving the files
  }

  console.log('\n=== Import Summary ===');
  console.log(`Added: ${totalAdded}`);
  console.log(`Skipped (duplicates): ${totalSkipped}`);
  console.log(`Errors: ${totalErrors}`);

  if (errors.length > 0) {
    console.log('\nErrors:');
    errors.forEach(e => console.log(`  ${e.id}: ${e.error}`));
  }

  return { added: totalAdded, skipped: totalSkipped, errors: totalErrors };
}

// Since we can't fetch local files in browser, we need to embed the data
// Let's create a version that accepts the data directly

async function importFromData(dataBySource) {
  console.log('=== Starting Question Import from Data ===');

  const VALID_SUBJECTS = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
  const VALID_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
  const VALID_TYPES = ['single_correct', 'multiple_correct', 'numerical'];

  function normalizeDifficulty(d) {
    if (d === 'Moderate') return 'Medium';
    if (d === 'JEE Advanced') return 'Hard';
    return d;
  }

  function transformRecord(record, sourceFile) {
    const normDiff = normalizeDifficulty(record.difficulty);

    if (!VALID_SUBJECTS.includes(record.subject)) {
      return { valid: false, error: `Invalid subject: ${record.subject}` };
    }
    if (!VALID_DIFFICULTIES.includes(normDiff)) {
      return { valid: false, error: `Invalid difficulty: ${record.difficulty} -> ${normDiff}` };
    }
    if (!VALID_TYPES.includes(record.question_type)) {
      return { valid: false, error: `Invalid type: ${record.question_type}` };
    }

    const optionTexts = record.options.map(o => o.text.trim());
    if (new Set(optionTexts).size !== optionTexts.length) {
      return { valid: false, error: 'Duplicate option texts' };
    }

    const correctOption = record.options.find(o => o.id === record.correct_option_ids[0]);
    if (!correctOption || correctOption.text.trim() !== String(record.correct_answer).trim()) {
      return { valid: false, error: 'correct_answer does not match correct option' };
    }

    const question = {
      id: record.id,
      subject: record.subject,
      chapter: record.chapter,
      topic: record.topic,
      type: record.question_type,
      difficulty: normDiff,
      questionText: record.question_text,
      questionImage: null,
      options: record.options.map(o => ({
        id: o.id,
        text: o.text,
        image: null
      })),
      correctOptionIds: record.correct_option_ids,
      numericalAnswer: null,
      solutionText: record.explanation,
      solutionImage: null,
      marks: {
        correct: 4,
        incorrect: -1,
        unanswered: 0,
        scoringRule: 'all_or_nothing'
      },
      tags: record.tags || [],
      enabled: true,
      source: {
        exam: record.exam,
        year: record.source_metadata?.year || null,
        session: record.source_metadata?.session || null,
        questionNumber: record.source_metadata?.questionNumber || null,
        sourceLabel: record.source_metadata?.source_note || 'Original practice question'
      },
      importMetadata: {
        sourceFile: sourceFile,
        contentFingerprint: record.content_fingerprint,
        originalExam: record.exam,
        originalDifficulty: record.difficulty,
        officialPyq: record.source_metadata?.official_pyq ?? false
      }
    };

    if (record.visual) {
      question.visual = record.visual;
    }

    return { valid: true, question };
  }

  const prefix = 'jee_';
  const STORE_KEY = 'questions';

  const existingRaw = localStorage.getItem(prefix + STORE_KEY);
  const existingQuestions = existingRaw ? JSON.parse(existingRaw) : [];
  const existingIds = new Set(existingQuestions.map(q => q.id));

  console.log(`Existing questions in database: ${existingQuestions.length}`);

  let totalAdded = 0;
  let totalSkipped = 0;
  let totalErrors = 0;
  const errors = [];
  const addedQuestions = [];

  for (const [sourceKey, records] of Object.entries(dataBySource)) {
    console.log(`\n--- Processing ${sourceKey} (${records.length} records) ---`);

    for (const record of records) {
      const result = transformRecord(record, sourceKey);

      if (!result.valid) {
        totalErrors++;
        errors.push({ id: record.id, error: result.error, source: sourceKey });
        continue;
      }

      const question = result.question;

      if (existingIds.has(question.id)) {
        totalSkipped++;
        continue;
      }

      existingIds.add(question.id);
      addedQuestions.push(question);
      totalAdded++;
    }

    console.log(`  ${sourceKey}: Added ${addedQuestions.filter(q => q.importMetadata.sourceFile === sourceKey).length}, Skipped ${totalSkipped}, Errors ${totalErrors}`);
  }

  // Save to localStorage
  if (addedQuestions.length > 0) {
    const allQuestions = [...existingQuestions, ...addedQuestions];
    localStorage.setItem(prefix + STORE_KEY, JSON.stringify(allQuestions));
    console.log(`\nSaved ${allQuestions.length} total questions to localStorage`);
  }

  console.log('\n=== Import Summary ===');
  console.log(`Added: ${totalAdded}`);
  console.log(`Skipped (duplicates): ${totalSkipped}`);
  console.log(`Errors: ${totalErrors}`);

  if (errors.length > 0) {
    console.log('\nErrors:');
    errors.forEach(e => console.log(`  ${e.id} (${e.source}): ${e.error}`));
  }

  return { added: totalAdded, skipped: totalSkipped, errors: totalErrors, errorDetails: errors };
}

// Export for use
window.importQuestions = importQuestions;
window.importFromData = importFromData;

console.log('Import functions loaded. Use importFromData(dataBySource) to import.');
console.log('dataBySource should be an object with keys: jee, neet, hard');