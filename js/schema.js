/**
 * JEE Practice Lab — Database Schema & Data Structures
 * Defines IndexedDB schema, object stores, indexes, and data validation schemas
 */

const Schema = {
  // Database version - increment when schema changes
  DB_VERSION: 5,
  DB_NAME: 'JEEPracticeLab',

  // Object store names
  STORES: {
    QUESTIONS: 'questions',
    SETS: 'sets',
    TESTS: 'tests',
    ATTEMPTS: 'attempts',
    QUESTION_HISTORY: 'questionHistory',
    REVISION_QUEUE: 'revisionQueue',
    SETTINGS: 'settings',
    RECENT_USAGE: 'recentUsage'
  },

  // Index definitions for each store
  INDEXES: {
    questions: [
      { name: 'by_subject', keyPath: 'subject', unique: false },
      { name: 'by_chapter', keyPath: 'chapter', unique: false },
      { name: 'by_topic', keyPath: 'topic', unique: false },
      { name: 'by_difficulty', keyPath: 'difficulty', unique: false },
      { name: 'by_type', keyPath: 'type', unique: false },
      { name: 'by_enabled', keyPath: 'enabled', unique: false },
      { name: 'by_exam_tags', keyPath: 'examTags', unique: false, multiEntry: true },
      { name: 'by_subject_chapter', keyPath: ['subject', 'chapter'], unique: false },
      { name: 'by_subject_difficulty', keyPath: ['subject', 'difficulty'], unique: false }
    ],
    sets: [
      { name: 'by_subject', keyPath: 'subject', unique: false },
      { name: 'by_exam_mode', keyPath: 'examMode', unique: false },
      { name: 'by_updated', keyPath: 'updatedAt', unique: false }
    ],
    tests: [
      { name: 'by_source_type', keyPath: 'sourceType', unique: false },
      { name: 'by_subject', keyPath: 'subject', unique: false },
      { name: 'by_exam_mode', keyPath: 'examMode', unique: false },
      { name: 'by_created', keyPath: 'createdAt', unique: false }
    ],
    attempts: [
      { name: 'by_test_id', keyPath: 'testId', unique: false },
      { name: 'by_status', keyPath: 'status', unique: false },
      { name: 'by_started', keyPath: 'startedAt', unique: false },
      { name: 'by_test_status', keyPath: ['testId', 'status'], unique: false }
    ],
    questionHistory: [
      { name: 'by_question_id', keyPath: 'questionId', unique: false },
      { name: 'by_attempt_id', keyPath: 'attemptId', unique: false },
      { name: 'by_answered_at', keyPath: 'answeredAt', unique: false },
      { name: 'by_question_attempt', keyPath: ['questionId', 'attemptId'], unique: false }
    ],
    revisionQueue: [
      { name: 'by_question_id', keyPath: 'questionId', unique: true },
      { name: 'by_due_at', keyPath: 'dueAt', unique: false },
      { name: 'by_pool', keyPath: 'pool', unique: false },
      { name: 'by_streak', keyPath: 'correctStreak', unique: false }
    ],
    recentUsage: [
      { name: 'by_question_id', keyPath: 'questionId', unique: true },
      { name: 'by_last_used', keyPath: 'lastUsedAt', unique: false }
    ]
  },

  // Default settings
  DEFAULT_SETTINGS: {
    theme: 'dark',
    defaultQuestionCount: 30,
    defaultDurationMinutes: 60,
    defaultDifficulty: 'Mixed',
    shuffleQuestions: true,
    shuffleOptions: false,
    avoidRecentQuestions: true,
    recentQuestionWindowDays: 7,
    markingProfiles: {
      custom: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      jee: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' },
      neet: { correct: 4, incorrect: -1, unanswered: 0, scoringRule: 'all_or_nothing' }
    },
    revisionIntervals: {
      first: 1,    // days
      second: 3,
      third: 7,
      masteryThreshold: 3
    },
    confirmClearResponse: true,
    confirmSubmit: true,
    autoSaveInterval: 2000
  },

  // Question validation schema
  QUESTION_REQUIRED_FIELDS: [
    'id', 'subject', 'chapter', 'topic', 'type', 'difficulty',
    'questionText', 'options', 'correctOptionIds', 'marks'
  ],

  VALID_SUBJECTS: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
  VALID_DIFFICULTIES: ['Easy', 'Medium', 'Hard'],
  VALID_TYPES: ['single_correct', 'multiple_correct', 'numerical'],

  // Exam mode configurations
  EXAM_MODES: {
    custom: {
      name: 'Custom',
      subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology'],
      defaultMarkingProfile: 'custom'
    },
    jee: {
      name: 'JEE Practice',
      subjects: ['Physics', 'Chemistry', 'Mathematics'],
      defaultMarkingProfile: 'jee',
      presets: {
        'jee-main': {
          name: 'JEE Main',
          sections: [
            { subject: 'Physics', questions: 25, marks: 100 },
            { subject: 'Chemistry', questions: 25, marks: 100 },
            { subject: 'Mathematics', questions: 25, marks: 100 }
          ],
          durationMinutes: 180,
          totalQuestions: 75,
          totalMarks: 300
        },
        'jee-advanced': {
          name: 'JEE Advanced',
          sections: [
            { subject: 'Physics', questions: 18, marks: 60 },
            { subject: 'Chemistry', questions: 18, marks: 60 },
            { subject: 'Mathematics', questions: 18, marks: 60 }
          ],
          durationMinutes: 180,
          totalQuestions: 54,
          totalMarks: 180
        }
      }
    },
    neet: {
      name: 'NEET Practice',
      subjects: ['Physics', 'Chemistry', 'Biology'],
      defaultMarkingProfile: 'neet',
      presets: {
        'neet-ug': {
          name: 'NEET UG',
          sections: [
            { subject: 'Physics', questions: 45, marks: 180 },
            { subject: 'Chemistry', questions: 45, marks: 180 },
            { subject: 'Biology', questions: 90, marks: 360 }
          ],
          durationMinutes: 200,
          totalQuestions: 180,
          totalMarks: 720
        }
      }
    }
  },

  // Revision pools
  REVISION_POOLS: [
    'wrong',
    'due',
    'correct_once',
    'correct',
    'mastered',
    'unattempted',
    'marked'
  ],

  // Default revision schedule (days)
  DEFAULT_REVISION_SCHEDULE: {
    first: 1,
    second: 3,
    third: 7,
    masteryThreshold: 3
  },

  // Attempt statuses
  ATTEMPT_STATUSES: ['active', 'submitted', 'timed_out', 'abandoned'],

  // Question status in palette
  PALETTE_STATES: {
    NOT_VISITED: 'not_visited',
    VISITED_UNANSWERED: 'visited_unanswered',
    ANSWERED: 'answered',
    MARKED: 'marked',
    ANSWERED_MARKED: 'answered_marked'
  },

  // Source types for test generation
  SOURCE_TYPES: [
    'chapter_selection',
    'saved_set',
    'wrong_pool',
    'due_revision',
    'unattempted_pool',
    'exam_preset'
  ],

  // Difficulty distribution for Mixed
  MIXED_DIFFICULTY_TARGETS: {
    Easy: 0.30,
    Medium: 0.40,
    Hard: 0.30
  },

  // Export envelope schema
  EXPORT_ENVELOPE: {
    schemaVersion: 1,
    kind: 'full-backup', // or 'question-bank', 'question-set', 'backup'
    exportedAt: null, // ISO timestamp
    data: null
  },

  // Import envelope kinds
  IMPORT_KINDS: ['question-bank', 'question-set', 'full-backup']
};

// Utility functions
Schema.generateId = function(prefix = '') {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).substring(2, 8);
  return `${prefix}${prefix ? '-' : ''}${timestamp}${random}`.toUpperCase();
};

Schema.nowISO = function() {
  return new Date().toISOString();
};

Schema.validateQuestion = function(question) {
  const errors = [];

  // Required fields
  for (const field of this.QUESTION_REQUIRED_FIELDS) {
    if (!question.hasOwnProperty(field) || question[field] === null || question[field] === undefined) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  if (errors.length > 0) return { valid: false, errors };

  // Subject
  if (!this.VALID_SUBJECTS.includes(question.subject)) {
    errors.push(`Invalid subject: ${question.subject}`);
  }

  // Difficulty
  if (!this.VALID_DIFFICULTIES.includes(question.difficulty)) {
    errors.push(`Invalid difficulty: ${question.difficulty}`);
  }

  // Type
  if (!this.VALID_TYPES.includes(question.type)) {
    errors.push(`Invalid type: ${question.type}`);
  }

  // Options validation for MCQ types
  if (question.type === 'single_correct' || question.type === 'multiple_correct') {
    if (!Array.isArray(question.options) || question.options.length < 2) {
      errors.push('MCQ questions must have at least 2 options');
    } else {
      const optionIds = question.options.map(o => o.id);
      const uniqueIds = new Set(optionIds);
      if (uniqueIds.size !== optionIds.length) {
        errors.push('Option IDs must be unique');
      }

      // Check correctOptionIds exist in options
      for (const correctId of question.correctOptionIds) {
        if (!optionIds.includes(correctId)) {
          errors.push(`Correct option ID "${correctId}" not found in options`);
        }
      }

      // Single correct must have exactly 1 correct answer
      if (question.type === 'single_correct' && question.correctOptionIds.length !== 1) {
        errors.push('Single correct questions must have exactly 1 correct option');
      }

      // Multiple correct must have at least 1 correct answer
      if (question.type === 'multiple_correct' && question.correctOptionIds.length === 0) {
        errors.push('Multiple correct questions must have at least 1 correct option');
      }
    }
  }

  // Numerical validation
  if (question.type === 'numerical') {
    if (!question.numericalAnswer || typeof question.numericalAnswer.value !== 'number') {
      errors.push('Numerical questions must have a valid numericalAnswer with numeric value');
    }
    if (question.numericalAnswer && question.numericalAnswer.tolerance !== undefined) {
      if (typeof question.numericalAnswer.tolerance !== 'number' || question.numericalAnswer.tolerance < 0) {
        errors.push('Tolerance must be a non-negative number');
      }
    }
  }

  // Marks validation
  if (question.marks) {
    const { correct, incorrect, unanswered, scoringRule } = question.marks;
    if (typeof correct !== 'number' || !isFinite(correct)) errors.push('marks.correct must be a finite number');
    if (typeof incorrect !== 'number' || !isFinite(incorrect)) errors.push('marks.incorrect must be a finite number');
    if (typeof unanswered !== 'number' || !isFinite(unanswered)) errors.push('marks.unanswered must be a finite number');
    if (scoringRule && scoringRule !== 'all_or_nothing') {
      errors.push('marks.scoringRule must be "all_or_nothing" for version 1');
    }
  }

  // ID format check
  if (question.id && typeof question.id !== 'string') {
    errors.push('Question ID must be a string');
  }

  return {
    valid: errors.length === 0,
    errors
  };
};

Schema.validateSet = function(set) {
  const errors = [];

  if (!set.id || typeof set.id !== 'string') errors.push('Set must have a string ID');
  if (!set.name || typeof set.name !== 'string') errors.push('Set must have a name');
  if (!set.subject || !this.VALID_SUBJECTS.includes(set.subject)) errors.push('Set must have a valid subject');
  if (!Array.isArray(set.questionIds)) errors.push('Set must have questionIds array');
  if (set.examMode && !Object.keys(this.EXAM_MODES).includes(set.examMode)) {
    errors.push('Invalid examMode');
  }

  // Check for duplicate IDs in set
  if (Array.isArray(set.questionIds)) {
    const unique = new Set(set.questionIds);
    if (unique.size !== set.questionIds.length) {
      errors.push('Set contains duplicate question IDs');
    }
  }

  return { valid: errors.length === 0, errors };
};

// Make available globally
window.Schema = Schema;// cache-bust v5: 1796642800329300500
