/**
 * JEE Practice Lab — Validators
 * Validation utilities for import/export, question data, and user inputs
 */

const Validators = {
  // Validate import envelope
  validateEnvelope(data, expectedKind = null) {
    const errors = [];
    const warnings = [];

    if (!data || typeof data !== 'object') {
      return { valid: false, errors: ['Invalid JSON: root must be an object'], warnings, data: null };
    }

    // Check schema version
    if (!data.schemaVersion || data.schemaVersion !== 1) {
      errors.push(`Unsupported schema version: ${data.schemaVersion || 'missing'}. Expected 1.`);
    }

    // Check kind
    if (!data.kind || typeof data.kind !== 'string') {
      errors.push('Missing or invalid "kind" field');
    } else if (expectedKind && data.kind !== expectedKind) {
      errors.push(`Expected kind "${expectedKind}", got "${data.kind}"`);
    }

    // Check questions array for question-bank
    if (data.kind === 'question-bank' || data.kind === 'full-backup') {
      if (!Array.isArray(data.questions)) {
        errors.push('Missing or invalid "questions" array');
      } else if (data.questions.length === 0) {
        warnings.push('Question bank is empty');
      }
    }

    // Check sets array for full-backup
    if (data.kind === 'full-backup') {
      if (data.sets && !Array.isArray(data.sets)) {
        errors.push('"sets" must be an array');
      }
      if (data.tests && !Array.isArray(data.tests)) {
        errors.push('"tests" must be an array');
      }
      if (data.attempts && !Array.isArray(data.attempts)) {
        errors.push('"attempts" must be an array');
      }
    }

    // Check question-set
    if (data.kind === 'question-set') {
      if (!data.id || typeof data.id !== 'string') errors.push('Set must have an ID');
      if (!data.name || typeof data.name !== 'string') errors.push('Set must have a name');
      if (!Array.isArray(data.questionIds)) errors.push('Set must have questionIds array');
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      data: errors.length === 0 ? data : null
    };
  },

  // Validate individual question record
  validateQuestion(question, existingIds = new Set()) {
    const errors = [];
    const warnings = [];

    if (!question || typeof question !== 'object') {
      return { valid: false, errors: ['Question must be an object'], warnings };
    }

    // Required fields
    const required = ['id', 'subject', 'chapter', 'topic', 'type', 'difficulty', 'questionText', 'options', 'correctOptionIds', 'marks'];
    for (const field of required) {
      if (!question.hasOwnProperty(field) || question[field] === null || question[field] === undefined || question[field] === '') {
        errors.push(`Missing required field: ${field}`);
      }
    }

    if (errors.length > 0) return { valid: false, errors, warnings, question };

    // ID validation
    if (typeof question.id !== 'string' || question.id.trim() === '') {
      errors.push('ID must be a non-empty string');
    } else if (existingIds.has(question.id)) {
      errors.push(`Duplicate ID in import: ${question.id}`);
    } else {
      existingIds.add(question.id);
    }

    // Subject validation
    const validSubjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
    if (!validSubjects.includes(question.subject)) {
      errors.push(`Invalid subject: ${question.subject}. Must be one of: ${validSubjects.join(', ')}`);
    }

    // Difficulty validation
    const validDifficulties = ['Easy', 'Medium', 'Hard'];
    if (!validDifficulties.includes(question.difficulty)) {
      errors.push(`Invalid difficulty: ${question.difficulty}. Must be one of: ${validDifficulties.join(', ')}`);
    }

    // Type validation
    const validTypes = ['single_correct', 'multiple_correct', 'numerical'];
    if (!validTypes.includes(question.type)) {
      errors.push(`Invalid type: ${question.type}. Must be one of: ${validTypes.join(', ')}`);
    }

    // Question text
    if (typeof question.questionText !== 'string' || question.questionText.trim().length < 5) {
      errors.push('questionText must be a string with at least 5 characters');
    }

    // Options validation
    if (!Array.isArray(question.options) || question.options.length < 2) {
      errors.push('Options must be an array with at least 2 items');
    } else {
      const optionIds = [];
      for (let i = 0; i < question.options.length; i++) {
        const opt = question.options[i];
        if (!opt || typeof opt !== 'object') {
          errors.push(`Option ${i}: must be an object`);
          continue;
        }
        if (!opt.id || typeof opt.id !== 'string') {
          errors.push(`Option ${i}: missing or invalid id`);
        } else {
          optionIds.push(opt.id);
        }
        if (!opt.text || typeof opt.text !== 'string' || opt.text.trim() === '') {
          errors.push(`Option ${i}: missing or empty text`);
        }
      }

      // Check unique option IDs
      const uniqueOptionIds = new Set(optionIds);
      if (uniqueOptionIds.size !== optionIds.length) {
        errors.push('Option IDs must be unique within question');
      }

      // Validate correctOptionIds
      if (!Array.isArray(question.correctOptionIds) || question.correctOptionIds.length === 0) {
        errors.push('correctOptionIds must be a non-empty array');
      } else {
        for (const cid of question.correctOptionIds) {
          if (!optionIds.includes(cid)) {
            errors.push(`Correct option ID "${cid}" not found in options`);
          }
        }

        // Type-specific validation
        if (question.type === 'single_correct' && question.correctOptionIds.length !== 1) {
          errors.push('Single correct questions must have exactly 1 correct option');
        }
        if (question.type === 'multiple_correct' && question.correctOptionIds.length === 0) {
          errors.push('Multiple correct questions must have at least 1 correct option');
        }
      }
    }

    // Numerical answer validation
    if (question.type === 'numerical') {
      if (!question.numericalAnswer || typeof question.numericalAnswer !== 'object') {
        errors.push('Numerical questions must have a numericalAnswer object');
      } else {
        const na = question.numericalAnswer;
        if (typeof na.value !== 'number' || !isFinite(na.value)) {
          errors.push('numericalAnswer.value must be a finite number');
        }
        if (na.tolerance !== undefined && (typeof na.tolerance !== 'number' || na.tolerance < 0)) {
          errors.push('numericalAnswer.tolerance must be a non-negative number');
        }
        if (na.acceptedMin !== null && na.acceptedMin !== undefined && typeof na.acceptedMin !== 'number') {
          errors.push('numericalAnswer.acceptedMin must be a number or null');
        }
        if (na.acceptedMax !== null && na.acceptedMax !== undefined && typeof na.acceptedMax !== 'number') {
          errors.push('numericalAnswer.acceptedMax must be a number or null');
        }
        if (na.acceptedMin !== null && na.acceptedMax !== null && na.acceptedMin > na.acceptedMax) {
          errors.push('numericalAnswer.acceptedMin cannot exceed acceptedMax');
        }
      }
    } else {
      // Non-numerical questions should have null numericalAnswer
      if (question.numericalAnswer !== null && question.numericalAnswer !== undefined) {
        warnings.push('Non-numerical question has numericalAnswer; will be ignored');
      }
    }

    // Marks validation
    if (!question.marks || typeof question.marks !== 'object') {
      errors.push('marks object is required');
    } else {
      const { correct, incorrect, unanswered, scoringRule } = question.marks;
      if (typeof correct !== 'number' || !isFinite(correct)) errors.push('marks.correct must be a finite number');
      if (typeof incorrect !== 'number' || !isFinite(incorrect)) errors.push('marks.incorrect must be a finite number');
      if (typeof unanswered !== 'number' || !isFinite(unanswered)) errors.push('marks.unanswered must be a finite number');
      if (scoringRule !== undefined && scoringRule !== 'all_or_nothing') {
        errors.push('marks.scoringRule must be "all_or_nothing" for version 1');
      }
    }

    // Exam tags
    if (question.examTags !== undefined) {
      if (!Array.isArray(question.examTags)) {
        errors.push('examTags must be an array');
      } else {
        for (const tag of question.examTags) {
          if (typeof tag !== 'string') errors.push('examTags items must be strings');
        }
      }
    }

    // Source metadata
    if (question.source !== undefined) {
      if (question.source !== null && typeof question.source !== 'object') {
        errors.push('source must be an object or null');
      }
    }

    // Images
    if (question.questionImage !== undefined && question.questionImage !== null) {
      const img = question.questionImage;
      if (typeof img !== 'object' || !img.src || typeof img.src !== 'string') {
        errors.push('questionImage must have a valid src string');
      }
    }

    if (question.solutionImage !== undefined && question.solutionImage !== null) {
      const img = question.solutionImage;
      if (typeof img !== 'object' || !img.src || typeof img.src !== 'string') {
        errors.push('solutionImage must have a valid src string');
      }
    }

    // Enabled flag
    if (question.enabled !== undefined && typeof question.enabled !== 'boolean') {
      errors.push('enabled must be a boolean');
    }

    // Tags
    if (question.tags !== undefined) {
      if (!Array.isArray(question.tags)) {
        errors.push('tags must be an array');
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      question: errors.length === 0 ? question : null
    };
  },

  // Validate entire question bank import
  validateQuestionBank(questions) {
    const results = {
      valid: [],
      invalid: [],
      duplicates: [],
      conflicts: [], // Same ID, different content
      contentDuplicates: [], // Different ID, same content
      stats: { total: 0, valid: 0, invalid: 0, duplicate: 0, conflict: 0, contentDuplicate: 0 }
    };

    const seenIds = new Map(); // id -> question
    const contentHashes = new Map(); // hash -> [questions]

    // Simple content hash for duplicate detection
    function contentHash(q) {
      return `${q.subject}|${q.chapter}|${q.topic}|${q.questionText.trim().substring(0, 100)}`;
    }

    for (const q of questions) {
      results.stats.total++;

      // Check for ID duplicates within import
      if (seenIds.has(q.id)) {
        const existing = seenIds.get(q.id);
        const sameContent = JSON.stringify(existing) === JSON.stringify(q);
        if (sameContent) {
          results.duplicates.push({ id: q.id, question: q, reason: 'identical' });
          results.stats.duplicate++;
        } else {
          results.conflicts.push({ id: q.id, existing, incoming: q, reason: 'content_mismatch' });
          results.stats.conflict++;
        }
        continue;
      }

      seenIds.set(q.id, q);

      // Validate
      const validation = this.validateQuestion(q);
      if (!validation.valid) {
        results.invalid.push({ question: q, errors: validation.errors });
        results.stats.invalid++;
        continue;
      }

      // Check content duplicates
      const hash = contentHash(q);
      if (contentHashes.has(hash)) {
        results.contentDuplicates.push({ question: q, similarTo: contentHashes.get(hash)[0] });
        results.stats.contentDuplicate++;
      } else {
        contentHashes.set(hash, [q]);
      }

      results.valid.push(q);
      results.stats.valid++;
    }

    return results;
  },

  // Validate set import
  validateSetImport(setData, existingQuestionIds = new Set()) {
    const errors = [];
    const warnings = [];
    const missingIds = [];

    if (!setData || typeof setData !== 'object') {
      return { valid: false, errors: ['Set data must be an object'], warnings, missingIds };
    }

    // Basic fields
    if (!setData.id || typeof setData.id !== 'string') errors.push('Set must have an ID');
    if (!setData.name || typeof setData.name !== 'string') errors.push('Set must have a name');
    if (!setData.subject || !['Physics', 'Chemistry', 'Mathematics', 'Biology'].includes(setData.subject)) {
      errors.push('Set must have a valid subject');
    }
    if (!Array.isArray(setData.questionIds)) {
      errors.push('Set must have questionIds array');
    } else {
      // Check for duplicates within set
      const unique = new Set(setData.questionIds);
      if (unique.size !== setData.questionIds.length) {
        errors.push('Set contains duplicate question IDs');
      }
      // Check against existing questions
      for (const qid of setData.questionIds) {
        if (!existingQuestionIds.has(qid)) {
          missingIds.push(qid);
        }
      }
      if (missingIds.length > 0) {
        warnings.push(`${missingIds.length} referenced question IDs not found in question bank`);
      }
    }

    if (setData.examMode && !['custom', 'jee', 'neet'].includes(setData.examMode)) {
      errors.push('Invalid examMode');
    }

    if (setData.defaultConfig) {
      if (typeof setData.defaultConfig.durationMinutes !== 'number' || setData.defaultConfig.durationMinutes < 0) {
        warnings.push('defaultConfig.durationMinutes should be a positive number');
      }
      if (setData.defaultConfig.difficulty && !['Easy', 'Medium', 'Hard', 'Mixed'].includes(setData.defaultConfig.difficulty)) {
        warnings.push('defaultConfig.difficulty should be Easy, Medium, Hard, or Mixed');
      }
    }

    return {
      valid: errors.length === 0,
      errors,
      warnings,
      missingIds,
      set: errors.length === 0 ? setData : null
    };
  },

  // Validate user input for test generation
  validateTestConfig(config) {
    const errors = [];
    const warnings = [];

    // Source type
    const validSources = ['chapter_selection', 'saved_set', 'wrong_pool', 'due_revision', 'unattempted_pool', 'exam_preset'];
    if (!config.sourceType || !validSources.includes(config.sourceType)) {
      errors.push('Invalid or missing sourceType');
    }

    // Subject (required for chapter_selection)
    if (config.sourceType === 'chapter_selection') {
      if (!config.subject || !['Physics', 'Chemistry', 'Mathematics', 'Biology'].includes(config.subject)) {
        errors.push('Subject is required for chapter selection');
      }
      if (!Array.isArray(config.selectedChapters) || config.selectedChapters.length === 0) {
        errors.push('At least one chapter must be selected');
      }
    }

    // Question count
    if (!Number.isInteger(config.questionCount) || config.questionCount < 1) {
      errors.push('Question count must be a positive integer');
    } else if (config.questionCount > 500) {
      warnings.push('Question count exceeds 500; performance may be affected');
    }

    // Duration
    if (config.durationMinutes !== undefined) {
      if (!Number.isInteger(config.durationMinutes) || config.durationMinutes < 0) {
        errors.push('Duration must be a non-negative integer');
      }
      if (config.durationMinutes === 0 && !config.untimed) {
        warnings.push('Zero duration with untimed=false; consider enabling untimed mode');
      }
    }

    // Difficulty
    if (config.difficulty && !['Easy', 'Medium', 'Hard', 'Mixed'].includes(config.difficulty)) {
      errors.push('Invalid difficulty');
    }

    // Question type
    if (config.questionType && !['All', 'single_correct', 'multiple_correct', 'numerical'].includes(config.questionType)) {
      errors.push('Invalid question type');
    }

    // Year range
    if (config.yearRange) {
      if (config.yearRange.min && (!Number.isInteger(config.yearRange.min) || config.yearRange.min < 2000)) {
        warnings.push('Year range min should be a valid year');
      }
      if (config.yearRange.max && (!Number.isInteger(config.yearRange.max) || config.yearRange.max > new Date().getFullYear() + 1)) {
        warnings.push('Year range max should be a valid year');
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  },

  // Sanitize string input (prevent XSS)
  sanitizeString(str, maxLength = 10000) {
    if (typeof str !== 'string') return '';
    return str.substring(0, maxLength).replace(/[<>]/g, c => c === '<' ? '&lt;' : '&gt;');
  },

  // Validate numeric input
  validateNumber(value, { min = -Infinity, max = Infinity, integer = false, allowNull = false } = {}) {
    if (value === null || value === undefined || value === '') {
      return allowNull ? { valid: true, value: null } : { valid: false, error: 'Value is required' };
    }
    const num = Number(value);
    if (isNaN(num) || !isFinite(num)) return { valid: false, error: 'Must be a valid number' };
    if (integer && !Number.isInteger(num)) return { valid: false, error: 'Must be an integer' };
    if (num < min) return { valid: false, error: `Must be at least ${min}` };
    if (num > max) return { valid: false, error: `Must be at most ${max}` };
    return { valid: true, value: num };
  },

  // Validate file for import
  validateImportFile(file, allowedTypes = ['application/json']) {
    const errors = [];
    if (!file) return { valid: false, errors: ['No file selected'] };
    if (!allowedTypes.includes(file.type) && !file.name.endsWith('.json')) {
      errors.push('File must be a JSON file (.json)');
    }
    if (file.size > 50 * 1024 * 1024) { // 50MB limit
      errors.push('File size exceeds 50MB limit');
    }
    return { valid: errors.length === 0, errors };
  }
};

window.Validators = Validators;// cache-bust v5: 1796642800427546100
