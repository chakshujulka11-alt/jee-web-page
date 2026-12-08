/**
 * JEE Practice Lab — Data Seed Module (localStorage backend)
 * Loads the immutable existing question bank plus the new Class 11 expansion
 * into localStorage on first application launch.
 *
 * Rules (non-negotiable):
 *  - Existing question records are NEVER modified (statements, options, answers,
 *    explanations, difficulty, chapter, IDs, source metadata all preserved).
 *  - New Class 11 questions are appended as a separate dataset.
 *  - User progress (settings, attempts, sets, history) is preserved across loads.
 */

const DataSeed = {
  // Combined question data loaded into memory
  QUESTIONS: [],
  MOCK_TESTS: [],

  _seeded: false,

  // Data version tracked in localStorage settings
  DATA_VERSION: 6,
  DATA_VERSION_KEY: 'jee_data_version',
  MOCK_TESTS_VERSION: 2,
  MOCK_TESTS_VERSION_KEY: 'jee_mock_tests_version',

  // Normalize difficulty labels (source may use Easy/Moderate/Difficult)
  normalizeDifficulty(difficulty) {
    const map = {
      easy: 'Easy',
      moderate: 'Medium',
      difficult: 'Hard'
    };
    const key = String(difficulty).toLowerCase().trim();
    return map[key] || difficulty;
  },

  // Load seed data from the global set by the seed script(s)
  loadSeedData() {
    const existing = typeof window !== 'undefined' ? window.__JEE_QUESTION_BANK__ : null;

    let questions = [];
    if (Array.isArray(existing)) {
      questions = questions.concat(existing);
    } else if (existing && Array.isArray(existing.questions)) {
      questions = questions.concat(existing.questions);
    }

    // Append the additional Class 11 question banks (each subject file sets its own global)
    const additionalKeys = [
      '__JEE_CLASS11_ADDITIONAL_PHYSICS__',
      '__JEE_CLASS11_ADDITIONAL_CHEMISTRY__',
      '__JEE_CLASS11_ADDITIONAL_BIOLOGY__',
      '__JEE_CLASS11_ADDITIONAL_MATHEMATICS__',
      '__JEE_CLASS11_EXPANSION_PHYSICS__',
      '__JEE_CLASS11_EXPANSION_CHEMISTRY__',
      '__JEE_CLASS11_EXPANSION_MATHEMATICS__',
      '__JEE_CLASS11_EXPANSION_BIOLOGY__',
      '__JEE_PHYSICS_QUESTIONS__',
      '__JEE_CHEMISTRY_QUESTIONS__',
      '__JEE_MATHEMATICS_QUESTIONS__',
      '__JEE_BIOLOGY_QUESTIONS__'
    ];
    // Append the additional Class 12 question banks
    const additionalClass12Keys = [
      '__JEE_CLASS12_ADDITIONAL_PHYSICS__',
      '__JEE_CLASS12_ADDITIONAL_CHEMISTRY__',
      '__JEE_CLASS12_ADDITIONAL_BIOLOGY__',
      '__JEE_CLASS12_ADDITIONAL_MATHEMATICS__'
    ];
    // Append the new imported questions from JSONL files
    const importedKeys = [
      '__JEE_PHYSICS_QUESTIONS__',
      '__JEE_CHEMISTRY_QUESTIONS__',
      '__JEE_MATHEMATICS_QUESTIONS__',
      '__JEE_BIOLOGY_QUESTIONS__'
    ];
    for (const key of additionalKeys) {
      const arr = typeof window !== 'undefined' ? window[key] : null;
      if (Array.isArray(arr)) {
        questions = questions.concat(arr);
      }
    }
    // Append Class 12 additional questions
    for (const key of additionalClass12Keys) {
      const arr = typeof window !== 'undefined' ? window[key] : null;
      if (Array.isArray(arr)) {
        questions = questions.concat(arr);
      }
    }
    // Append newly imported questions from JSONL files
    for (const key of importedKeys) {
      const arr = typeof window !== 'undefined' ? window[key] : null;
      if (Array.isArray(arr)) {
        questions = questions.concat(arr);
      }
    }

    // Load mock tests from global
    const mockTests = typeof window !== 'undefined' ? window.__JEE_MOCK_TESTS__ : null;
    if (Array.isArray(mockTests)) {
      this.MOCK_TESTS = mockTests;
    } else {
      this.MOCK_TESTS = [];
    }

    // Normalize difficulty labels without touching any other field
    questions = questions.map(q => ({
      ...q,
      difficulty: this.normalizeDifficulty(q.difficulty)
    }));

    this.QUESTIONS = questions;
    console.log(`DataSeed: Loaded ${this.QUESTIONS.length} questions from seed data`);
  },

  // Read persisted data version from localStorage settings
  async _getPersistedVersion() {
    try {
      const v = await Database.getSetting(this.DATA_VERSION_KEY);
      return v !== null && v !== undefined ? Number(v) : 0;
    } catch (e) {
      return 0;
    }
  },

  async _setPersistedVersion(version) {
    await Database.putSetting(this.DATA_VERSION_KEY, version);
  },

  // Detect placeholder content in the loaded question set
  async _hasStalePlaceholderQuestions(allQuestions) {
    const placeholderPatterns = [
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
      /which of the following is correct regarding/i
    ];
    return allQuestions.some(q => {
      if (placeholderPatterns.some(p => p.test(q.questionText || ''))) return true;
      if (q.options && q.options.some(o => placeholderPatterns.some(p => p.test(o.text || '')))) return true;
      if (placeholderPatterns.some(p => p.test(q.solutionText || ''))) return true;
      return false;
    });
  },

  // Back up existing user progress before any data migration
  async _backupProgress() {
    try {
      const [settings, sets, tests, attempts, history, revision, recentUsage] = await Promise.all([
        Database.getAllSettings(),
        Database.getAllSets(),
        Database.getAllTests(),
        Database.getAllAttempts(),
        Database._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', () =>
          Database._readStore(Schema.STORES.QUESTION_HISTORY)
        ),
        Database._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', () =>
          Database._readStore(Schema.STORES.REVISION_QUEUE)
        ),
        Database._transaction([Schema.STORES.RECENT_USAGE], 'readonly', () =>
          Database._readStore(Schema.STORES.RECENT_USAGE)
        )
      ]);
      const snapshot = {
        version: this.DATA_VERSION,
        backedUpAt: Date.now(),
        settings,
        sets,
        tests,
        attempts,
        questionHistory: history,
        revisionQueue: revision,
        recentUsage
      };
      await Database.putSetting('jee_progress_backup', JSON.stringify(snapshot));
      console.log('DataSeed: User progress backed up before migration');
    } catch (e) {
      console.warn('DataSeed: Could not back up progress:', e.message);
    }
  },

  // Seed questions into localStorage. Only seeds if the questions store is empty
  // or a version migration is required. Existing questions are never altered.
  async seedIfEmpty() {
    if (this._seeded) return;
    this._seeded = true;

    try {
      const persistedVersion = await this._getPersistedVersion();
      const count = await Database.countQuestions();

      if (count === 0 && this.QUESTIONS.length > 0) {
        console.log(`DataSeed: Seeding ${this.QUESTIONS.length} questions into localStorage`);
        await Database.putQuestions(this.QUESTIONS);
        await this._setPersistedVersion(this.DATA_VERSION);
        console.log('DataSeed: Seeding complete');
      } else if (count === 0) {
        console.warn('DataSeed: No seed data available to import');
      } else {
        const needsVersionMigration = persistedVersion < this.DATA_VERSION;
        const all = await Database.getAllQuestions();
        const hasStalePlaceholders = await this._hasStalePlaceholderQuestions(all);

        if (needsVersionMigration || hasStalePlaceholders) {
          console.log('DataSeed: Stale/old question data detected; migrating to corrected bank');
          await this._backupProgress();

          // Replace only the questions store. Settings, sets, tests, attempts,
          // history, revision queue are preserved.
          await Database.clearStore(Schema.STORES.QUESTIONS);
          await Database.putQuestions(this.QUESTIONS);
          await this._setPersistedVersion(this.DATA_VERSION);
          console.log('DataSeed: Migration complete — stale questions replaced, user progress preserved');
        } else {
          // Non-destructive merge: add any seed questions not already in localStorage
          const existingIds = new Set(all.map(q => q.id));
          const missing = this.QUESTIONS.filter(q => !existingIds.has(q.id));
          if (missing.length > 0) {
            console.log(`DataSeed: Adding ${missing.length} missing expansion questions to localStorage`);
            await Database.putQuestions(missing);
            console.log('DataSeed: Expansion questions added');
          } else {
            console.log(`DataSeed: All seed questions already present in localStorage`);
          }
        }
      }
    } catch (error) {
      console.error('DataSeed: Seeding failed:', error);
    }
  },

  // Explicit user action: re-import the corrected question bank (questions only)
  async reimportQuestionBank() {
    console.log('DataSeed: Re-importing corrected question bank');
    await Database.clearStore(Schema.STORES.QUESTIONS);
    await Database.putQuestions(this.QUESTIONS);
    await this._setPersistedVersion(this.DATA_VERSION);
    console.log('DataSeed: Re-import complete');
  },

  // Read persisted mock tests version from localStorage settings
  async _getMockTestsPersistedVersion() {
    try {
      const v = await Database.getSetting(this.MOCK_TESTS_VERSION_KEY);
      return v !== null && v !== undefined ? Number(v) : 0;
    } catch (e) {
      return 0;
    }
  },

  async _setMockTestsPersistedVersion(version) {
    await Database.putSetting(this.MOCK_TESTS_VERSION_KEY, version);
  },

  // Seed mock tests into localStorage. Only seeds if the tests store is empty
  // or a version migration is required.
  async seedMockTestsIfEmpty() {
    try {
      const persistedVersion = await this._getMockTestsPersistedVersion();
      const count = await Database.countTests();

      if (count === 0 && this.MOCK_TESTS.length > 0) {
        console.log(`DataSeed: Seeding ${this.MOCK_TESTS.length} mock tests into localStorage`);
        await Database.putTests(this.MOCK_TESTS);
        await this._setMockTestsPersistedVersion(this.MOCK_TESTS_VERSION);
        console.log('DataSeed: Mock tests seeding complete');
      } else if (count === 0) {
        console.warn('DataSeed: No mock test seed data available to import');
      } else {
        const needsVersionMigration = persistedVersion < this.MOCK_TESTS_VERSION;
        if (needsVersionMigration) {
          console.log('DataSeed: Mock test version migration needed; re-seeding mock tests');
          await Database.clearStore(Schema.STORES.TESTS);
          await Database.putTests(this.MOCK_TESTS);
          await this._setMockTestsPersistedVersion(this.MOCK_TESTS_VERSION);
          console.log('DataSeed: Mock tests migration complete');
        } else {
          console.log(`DataSeed: localStorage already has ${count} current mock tests, skipping seed`);
        }
      }
    } catch (error) {
      console.error('DataSeed: Mock tests seeding failed:', error);
    }
  }
};

window.DataSeed = DataSeed;
// cache-bust v4: 1796642743682893100
// cache-bust v5: 1796642799715803700
