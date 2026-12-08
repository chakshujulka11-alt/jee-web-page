/**
 * JEE Practice Lab — Data Seed Module
 * Loads the imported question bank into IndexedDB on first application launch.
 * Reads from data/examples/question-bank.import.json via a synchronous script tag.
 * Includes data-version migration to replace stale placeholder question records
 * while preserving user settings, test history, and progress.
 */

const DataSeed = {
  // The imported question bank data (populated by data/question-bank.seed.js)
  QUESTIONS: [],

  // Mark that seeding has been attempted this session
  _seeded: false,

  // Data schema version — increment when question data format changes.
  // Used to detect stale placeholder records left in IndexedDB from earlier builds.
  DATA_VERSION: 2,
  DATA_VERSION_KEY: 'jee_data_version',

  // Normalize difficulty labels from source data to app values
  // Source uses Easy/Moderate/Difficult; app uses Easy/Medium/Hard
  normalizeDifficulty(difficulty) {
    const map = {
      easy: 'Easy',
      moderate: 'Medium',
      difficult: 'Hard'
    };
    const key = String(difficulty).toLowerCase().trim();
    return map[key] || difficulty;
  },

  // Load seed data from the global set by the seed script
  loadSeedData() {
    const data = typeof window !== 'undefined' ? window.__JEE_QUESTION_BANK__ : null;
    let questions = [];
    if (Array.isArray(data)) {
      questions = data;
    } else if (data && Array.isArray(data.questions)) {
      questions = data.questions;
    }
    // Normalize difficulty labels
    questions = questions.map(q => ({
      ...q,
      difficulty: this.normalizeDifficulty(q.difficulty)
    }));
    this.QUESTIONS = questions;
    console.log(`DataSeed: Loaded ${this.QUESTIONS.length} questions from seed data`);
  },

  // Read the persisted data version from settings
  async _getPersistedVersion() {
    try {
      const v = await Database.getSetting(this.DATA_VERSION_KEY);
      return v !== null && v !== undefined ? Number(v) : 0;
    } catch (e) {
      return 0;
    }
  },

  // Persist the data version
  async _setPersistedVersion(version) {
    await Database.putSetting(this.DATA_VERSION_KEY, version);
  },

  // Detect whether IndexedDB holds stale placeholder question records.
  // Returns true if any question looks like the old broken placeholder content.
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
      /which of the following is correct regarding/i,
    ];
    return allQuestions.some(q => {
      if (placeholderPatterns.some(p => p.test(q.questionText || ''))) return true;
      if (q.options && q.options.some(o => placeholderPatterns.some(p => p.test(o.text || '')))) return true;
      if (placeholderPatterns.some(p => p.test(q.solutionText || ''))) return true;
      return false;
    });
  },

  // Back up existing user progress before modifying question data.
  // Copies settings, sets, tests, attempts, history, revision queue to a settings snapshot.
  async _backupProgress() {
    try {
      const [settings, sets, tests, attempts, history, revision, recentUsage] = await Promise.all([
        Database.getAllSettings(),
        Database.getAllSets(),
        Database.getAllTests(),
        Database.getAllAttempts(),
        Database._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', tx => {
          return new Promise((resolve, reject) => {
            const req = tx.objectStore(Schema.STORES.QUESTION_HISTORY).getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
          });
        }),
        Database._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', tx => {
          return new Promise((resolve, reject) => {
            const req = tx.objectStore(Schema.STORES.REVISION_QUEUE).getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
          });
        }),
        Database._transaction([Schema.STORES.RECENT_USAGE], 'readonly', tx => {
          return new Promise((resolve, reject) => {
            const req = tx.objectStore(Schema.STORES.RECENT_USAGE).getAll();
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
          });
        })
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

  // Check if database needs seeding and seed it.
  // Handles migration: if IndexedDB contains stale placeholder questions from an
  // earlier build, they are replaced with the corrected question bank. User settings
  // and legitimate test history are preserved.
  async seedIfEmpty() {
    if (this._seeded) return;
    this._seeded = true;

    try {
      const persistedVersion = await this._getPersistedVersion();
      const count = await Database.countQuestions();

      if (count === 0 && this.QUESTIONS.length > 0) {
        // Fresh database — seed it
        console.log(`DataSeed: Seeding ${this.QUESTIONS.length} questions into IndexedDB`);
        await Database.putQuestions(this.QUESTIONS);
        await this._setPersistedVersion(this.DATA_VERSION);
        console.log('DataSeed: Seeding complete');
      } else if (count === 0) {
        console.warn('DataSeed: No seed data available to import');
      } else {
        // Database already has questions — check if migration is needed
        const needsVersionMigration = persistedVersion < this.DATA_VERSION;
        const all = await Database.getAllQuestions();
        const hasStalePlaceholders = await this._hasStalePlaceholderQuestions(all);

        if (needsVersionMigration || hasStalePlaceholders) {
          console.log('DataSeed: Stale/old question data detected; migrating to corrected bank');

          // Back up user progress before touching question data
          await this._backupProgress();

          // Replace stale question records with the corrected bank.
          // Settings, sets, tests, attempts, history, revision queue are preserved.
          await Database.clearStore(Schema.STORES.QUESTIONS);
          await Database.putQuestions(this.QUESTIONS);
          await this._setPersistedVersion(this.DATA_VERSION);
          console.log('DataSeed: Migration complete — stale questions replaced, user progress preserved');
        } else {
          console.log(`DataSeed: Database already has ${count} current questions, skipping seed`);
        }
      }
    } catch (error) {
      console.error('DataSeed: Seeding failed:', error);
    }
  },

  // Reset question data and re-import the corrected bank (explicit user action).
  // Preserves settings and attempt history; only replaces the questions store.
  async reimportQuestionBank() {
    console.log('DataSeed: Re-importing corrected question bank');
    await Database.clearStore(Schema.STORES.QUESTIONS);
    await Database.putQuestions(this.QUESTIONS);
    await this._setPersistedVersion(this.DATA_VERSION);
    console.log('DataSeed: Re-import complete');
  }
};

window.DataSeed = DataSeed;
