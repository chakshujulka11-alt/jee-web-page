/**
 * JEE Practice Lab — Test Generator
 * Custom test generation with availability preview and validation
 */

const TestGenerator = {
  // Current generator state
  state: {
    sourceType: 'chapter_selection',
    examMode: 'custom',
    subject: 'Physics',
    selectedChapters: [],
    questionCount: 30,
    durationMinutes: 60,
    difficulty: 'Mixed',
    questionType: 'All',
    examTags: [],
    yearRange: { min: null, max: null },
    includeAttempted: true,
    includeWrong: false,
    excludeMastered: false,
    avoidRecent: true,
    recentDays: 7,
    shuffleQuestions: true,
    shuffleOptions: false,
    availableQuestions: [],
    availabilitySummary: null,
    recentQuestionIds: new Set()
  },

  // Default configuration matching PRD example
  defaultConfig: {
    sourceType: 'chapter_selection',
    examMode: 'custom',
    subject: 'Physics',
    selectedChapters: [
      'Mechanical Properties of Fluids',
      'Laws of Motion',
      'Work, Energy and Power'
    ],
    questionCount: 30,
    durationMinutes: 60,
    difficulty: 'Mixed',
    questionType: 'All',
    examTags: [],
    yearRange: { min: null, max: null },
    includeAttempted: true,
    includeWrong: false,
    excludeMastered: false,
    avoidRecent: true,
    recentDays: 7,
    shuffleQuestions: true,
    shuffleOptions: false
  },

  // Initialize with defaults
  reset() {
    this.state = { ...this.defaultConfig, availableQuestions: [], availabilitySummary: null, recentQuestionIds: new Set() };
  },

  // Set source type and update dependent fields
  setSourceType(sourceType) {
    this.state.sourceType = sourceType;

    // Clear chapters for non-chapter sources
    if (sourceType !== 'chapter_selection') {
      this.state.selectedChapters = [];
    }

    // Update exam mode based on source
    if (sourceType === 'exam_preset') {
      this.state.examMode = 'jee'; // default
    }
  },

  // Set subject and clear chapters
  setSubject(subject) {
    this.state.subject = subject;
    this.state.selectedChapters = [];
  },

  // Toggle chapter selection
  toggleChapter(chapter) {
    const idx = this.state.selectedChapters.indexOf(chapter);
    if (idx >= 0) {
      this.state.selectedChapters.splice(idx, 1);
    } else {
      this.state.selectedChapters.push(chapter);
    }
  },

  // Set multiple chapters
  setChapters(chapters) {
    this.state.selectedChapters = [...chapters];
  },

  // Clear all chapters
  clearChapters() {
    this.state.selectedChapters = [];
  },

  // Update numeric field with validation
  setQuestionCount(count) {
    const num = parseInt(count, 10);
    if (!isNaN(num) && num > 0) this.state.questionCount = num;
  },

  setDurationMinutes(minutes) {
    const num = parseInt(minutes, 10);
    if (!isNaN(num) && num >= 0) this.state.durationMinutes = num;
  },

  setDifficulty(difficulty) {
    if (['Easy', 'Medium', 'Hard', 'Mixed'].includes(difficulty)) {
      this.state.difficulty = difficulty;
    }
  },

  setQuestionType(type) {
    if (['All', 'single_correct', 'multiple_correct', 'numerical'].includes(type)) {
      this.state.questionType = type;
    }
  },

  // Toggle boolean options
  toggleIncludeAttempted() { this.state.includeAttempted = !this.state.includeAttempted; },
  toggleIncludeWrong() { this.state.includeWrong = !this.state.includeWrong; },
  toggleExcludeMastered() { this.state.excludeMastered = !this.state.excludeMastered; },
  toggleAvoidRecent() { this.state.avoidRecent = !this.state.avoidRecent; },
  toggleShuffleQuestions() { this.state.shuffleQuestions = !this.state.shuffleQuestions; },
  toggleShuffleOptions() { this.state.shuffleOptions = !this.state.shuffleOptions; },

  // Set exam tags
  setExamTags(tags) {
    this.state.examTags = Array.isArray(tags) ? tags : [];
  },

  // Set year range
  setYearRange(min, max) {
    this.state.yearRange = { min, max };
  },

  // Load recent question IDs
  async loadRecentQuestions() {
    if (this.state.avoidRecent) {
      this.state.recentQuestionIds = new Set(
        await Database.getRecentQuestionIds(this.state.recentDays, 5000)
      );
    } else {
      this.state.recentQuestionIds.clear();
    }
  },

  // Build filter object for querying
  buildFilters() {
    const filters = {
      subject: this.state.sourceType === 'chapter_selection' ? this.state.subject : null,
      chapters: this.state.sourceType === 'chapter_selection' ? this.state.selectedChapters : [],
      difficulties: this.state.difficulty === 'Mixed' ? ['Easy', 'Medium', 'Hard'] : [this.state.difficulty],
      types: this.state.questionType === 'All' ? [] : [this.state.questionType],
      examTags: this.state.examTags,
      yearRange: this.state.yearRange,
      enabledOnly: true,
      includeAttempted: this.state.includeAttempted,
      includeWrong: this.state.includeWrong,
      excludeMastered: this.state.excludeMastered,
      avoidRecent: this.state.avoidRecent,
      recentDays: this.state.recentDays,
      searchText: ''
    };
    return filters;
  },

  // Check availability by querying database
  async checkAvailability(allQuestions) {
    await this.loadRecentQuestions();

    const filters = this.buildFilters();
    const available = Filters.applyFilters(allQuestions, filters, this.state.recentQuestionIds);
    this.state.availableQuestions = available;

    this.state.availabilitySummary = Filters.getAvailabilitySummary(allQuestions, this.state, this.state.recentQuestionIds);

    return this.state.availabilitySummary;
  },

  // Validate configuration
  validateConfig() {
    const errors = [];
    const warnings = [];

    // Source-specific validation
    if (this.state.sourceType === 'chapter_selection') {
      if (!this.state.subject) errors.push('Subject is required');
      if (!this.state.selectedChapters.length) errors.push('At least one chapter must be selected');
    }

    if (this.state.sourceType === 'saved_set') {
      // Would need set ID validation
    }

    // Question count
    if (!Number.isInteger(this.state.questionCount) || this.state.questionCount < 1) {
      errors.push('Question count must be a positive integer');
    }

    // Duration
    if (this.state.durationMinutes < 0) {
      errors.push('Duration must be non-negative');
    }
    if (this.state.durationMinutes === 0 && !this.state.untimed) {
      warnings.push('Zero duration - consider enabling untimed mode');
    }

    // Availability check
    if (this.state.availabilitySummary) {
      if (!this.state.availabilitySummary.canGenerate) {
        errors.push(`Insufficient questions: ${this.state.availabilitySummary.totalEligible} available, ${this.state.questionCount} requested`);
      }
      for (const w of this.state.availabilitySummary.warnings) {
        warnings.push(w.message);
      }
    }

    // Chapter representation
    if (this.state.sourceType === 'chapter_selection') {
      const chaptersWithQuestions = Object.values(this.state.availabilitySummary?.chapterRepresentation || {})
        .filter(c => c > 0).length;
      if (chaptersWithQuestions < this.state.selectedChapters.length) {
        warnings.push(`Only ${chaptersWithQuestions} of ${this.state.selectedChapters.length} chapters have questions`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  },

  // Generate test
  async generateTest(allQuestions) {
    const validation = this.validateConfig();
    if (!validation.valid) {
      return { success: false, errors: validation.errors };
    }

    const filters = this.buildFilters();
    const eligible = Filters.applyFilters(allQuestions, filters, this.state.recentQuestionIds);

    // Run randomization
    const result = Randomizer.generateTest(this.state, eligible);

    if (result.errors.length > 0) {
      return { success: false, errors: result.errors, warnings: result.warnings };
    }

    // Create test definition
    const testId = Schema.generateId('TEST');
    const test = {
      id: testId,
      name: this._generateTestName(),
      sourceType: this.state.sourceType,
      subject: this.state.subject,
      examMode: this.state.examMode,
      selectedChapters: [...this.state.selectedChapters],
      questionIds: result.selectedQuestions.map(q => q.id),
      requestedQuestionCount: this.state.questionCount,
      actualQuestionCount: result.selectedQuestions.length,
      durationMinutes: this.state.durationMinutes,
      difficulty: this.state.difficulty,
      actualDifficultyDistribution: result.actualDistribution.byDifficulty,
      markingProfile: this._getMarkingProfile(),
      filters: { ...this.state },
      randomizationVersion: 1,
      createdAt: Date.now()
    };

    // Save test
    await Database.putTest(test);

    return {
      success: true,
      test,
      selectedQuestions: result.selectedQuestions,
      distribution: result.actualDistribution,
      warnings: result.warnings
    };
  },

  // Get marking profile for current exam mode
  _getMarkingProfile() {
    const settings = Schema.DEFAULT_SETTINGS.markingProfiles;
    return settings[this.state.examMode] || settings.custom;
  },

  // Generate test name
  _generateTestName() {
    const modeNames = { custom: 'Custom', jee: 'JEE', neet: 'NEET' };
    const mode = modeNames[this.state.examMode] || 'Custom';
    const chapters = this.state.selectedChapters.length > 0
      ? this.state.selectedChapters.slice(0, 2).join(', ') + (this.state.selectedChapters.length > 2 ? ' +' : '')
      : 'Mixed';
    const date = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    return `${mode} ${this.state.subject} — ${chapters} (${this.state.questionCount}Q, ${this.state.durationMinutes}min) — ${date}`;
  },

  // Get pre-start summary
  getPreStartSummary(test, questions) {
    const marking = test.markingProfile;
    const diffDist = test.actualDifficultyDistribution;

    return {
      testName: test.name,
      subject: test.subject,
      chapters: test.selectedChapters,
      questionCount: test.actualQuestionCount,
      durationMinutes: test.durationMinutes,
      difficulty: test.difficulty,
      difficultyDistribution: diffDist,
      questionTypes: this._countQuestionTypes(questions),
      markingScheme: {
        correct: marking.correct,
        incorrect: marking.incorrect,
        unanswered: marking.unanswered,
        rule: marking.scoringRule
      },
      shuffleQuestions: test.filters.shuffleQuestions,
      shuffleOptions: test.filters.shuffleOptions
    };
  },

  _countQuestionTypes(questions) {
    const counts = {};
    for (const q of questions) {
      counts[q.type] = (counts[q.type] || 0) + 1;
    }
    return counts;
  },

  // Get chapter options for subject
  getChaptersForSubject(questions, subject) {
    const chapters = new Set();
    for (const q of questions) {
      if (q.subject === subject && q.enabled !== false) {
        chapters.add(q.chapter);
      }
    }
    return Array.from(chapters).sort();
  },

  // Get question count per chapter for subject
  getChapterQuestionCounts(questions, subject) {
    const counts = {};
    for (const q of questions) {
      if (q.subject === subject && q.enabled !== false) {
        counts[q.chapter] = (counts[q.chapter] || 0) + 1;
      }
    }
    return counts;
  }
};

window.TestGenerator = TestGenerator;// cache-bust: 1796642729
// cache-bust v4: 1796642743378780200
// cache-bust v5: 1796642799475700100
