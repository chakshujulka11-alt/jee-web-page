/**
 * JEE Practice Lab — Database Layer (localStorage backend)
 * Replaces IndexedDB with synchronous localStorage storage so the app works
 * as a pure static site without any backend database.
 *
 * API surface is intentionally identical to the previous IndexedDB version so
 * that all other modules (app, test-generator, revision, analytics, etc.)
 * keep working unchanged.
 */

const Database = {
  // localStorage key prefix
  PREFIX: 'jee_',

  // Mapping of logical store names to localStorage keys
  STORE_KEYS: {
    QUESTIONS: 'questions',
    SETS: 'sets',
    TESTS: 'tests',
    ATTEMPTS: 'attempts',
    QUESTION_HISTORY: 'questionHistory',
    REVISION_QUEUE: 'revisionQueue',
    SETTINGS: 'settings',
    RECENT_USAGE: 'recentUsage'
  },

  db: null,
  ready: false,

  // Initialize (localStorage is always available synchronously)
  async init() {
    this.ready = true;
    this.db = {}; // placeholder for compatibility
    console.log('Database (localStorage) initialized');
    return this.db;
  },

  // Read a whole store from localStorage
  _readStore(storeName) {
    try {
      const raw = localStorage.getItem(this.PREFIX + storeName);
      if (raw === null || raw === undefined) return [];
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Database: failed to read store ' + storeName, e);
      return [];
    }
  },

  // Write a whole store to localStorage
  _writeStore(storeName, data) {
    try {
      localStorage.setItem(this.PREFIX + storeName, JSON.stringify(data));
    } catch (e) {
      console.error('Database: failed to write store ' + storeName, e);
      throw e;
    }
  },

  // Generic transaction helper — keeps the same signature as the IndexedDB version
  // so callers don't need to change. localStorage is synchronous, so we resolve
  // immediately after the callback runs. Provides a minimal transaction object
  // with objectStore() for code that uses tx.objectStore(...).
  async _transaction(storeNames, mode, callback) {
    // Ensure data exists for every store touched
    for (const name of storeNames) {
      if (localStorage.getItem(this.PREFIX + name) === null) {
        localStorage.setItem(this.PREFIX + name, JSON.stringify([]));
      }
    }

    // Provide a minimal transaction object with objectStore() for callbacks
    // that use tx.objectStore(storeName).getAll() pattern
    const tx = {
      objectStore: (storeName) => ({
        getAll: () => this._readStore(storeName)
      })
    };

    const result = callback(tx);
    return Promise.resolve(result);
  },

  // === QUESTIONS ===

  async getQuestion(id) {
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
    return all.find(q => q.id === id) || null;
  },

  async getQuestions(ids) {
    if (!ids.length) return [];
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
    const map = new Map(all.map(q => [q.id, q]));
    return ids.map(id => map.get(id) || null).filter(Boolean);
  },

  async getAllQuestions() {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
  },

  async getQuestionsByIndex(indexName, value, limit = null) {
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
    let filtered = all.filter(q => {
      const v = q[indexName];
      if (Array.isArray(v)) return v.includes(value);
      return v === value;
    });
    if (limit) filtered = filtered.slice(0, limit);
    return filtered;
  },

  async getQuestionsByCompoundIndex(indexName, keyRange, limit = null) {
    // keyRange is [subject, chapter] for by_subject_chapter
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
    let filtered = all.filter(q => {
      const v = q[indexName];
      if (!Array.isArray(v)) return false;
      return v[0] === keyRange[0] && v[1] === keyRange[1];
    });
    if (limit) filtered = filtered.slice(0, limit);
    return filtered;
  },

  async countQuestions(query = null) {
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
    return all.length;
  },

  async putQuestion(question) {
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readwrite', () => this._readStore(Schema.STORES.QUESTIONS));
    const idx = all.findIndex(q => q.id === question.id);
    if (idx >= 0) all[idx] = question;
    else all.push(question);
    await this._transaction([Schema.STORES.QUESTIONS], 'readwrite', () => this._writeStore(Schema.STORES.QUESTIONS, all));
    return question.id;
  },

  async putQuestions(questions) {
    if (!questions.length) return [];
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readwrite', () => this._readStore(Schema.STORES.QUESTIONS));
    const map = new Map(all.map(q => [q.id, q]));
    for (const q of questions) map.set(q.id, q);
    const out = Array.from(map.values());
    await this._transaction([Schema.STORES.QUESTIONS], 'readwrite', () => this._writeStore(Schema.STORES.QUESTIONS, out));
    return out.map(q => q.id);
  },

  async deleteQuestion(id) {
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readwrite', () => this._readStore(Schema.STORES.QUESTIONS));
    const filtered = all.filter(q => q.id !== id);
    await this._transaction([Schema.STORES.QUESTIONS], 'readwrite', () => this._writeStore(Schema.STORES.QUESTIONS, filtered));
    return true;
  },

  async getQuestionCountBySubjectChapter() {
    const all = await this._transaction([Schema.STORES.QUESTIONS], 'readonly', () => this._readStore(Schema.STORES.QUESTIONS));
    const counts = new Map();
    for (const q of all) {
      const key = `${q.subject}|${q.chapter}`;
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    return counts;
  },

  // === SETS ===

  async getSet(id) {
    const all = await this._transaction([Schema.STORES.SETS], 'readonly', () => this._readStore(Schema.STORES.SETS));
    return all.find(s => s.id === id) || null;
  },

  async getAllSets() {
    return this._transaction([Schema.STORES.SETS], 'readonly', () => this._readStore(Schema.STORES.SETS));
  },

  async getSetsBySubject(subject) {
    const all = await this._transaction([Schema.STORES.SETS], 'readonly', () => this._readStore(Schema.STORES.SETS));
    return all.filter(s => s.subject === subject);
  },

  async putSet(set) {
    const all = await this._transaction([Schema.STORES.SETS], 'readwrite', () => this._readStore(Schema.STORES.SETS));
    const idx = all.findIndex(s => s.id === set.id);
    if (idx >= 0) all[idx] = set;
    else all.push(set);
    await this._transaction([Schema.STORES.SETS], 'readwrite', () => this._writeStore(Schema.STORES.SETS, all));
    return set.id;
  },

  async deleteSet(id) {
    const all = await this._transaction([Schema.STORES.SETS], 'readwrite', () => this._readStore(Schema.STORES.SETS));
    const filtered = all.filter(s => s.id !== id);
    await this._transaction([Schema.STORES.SETS], 'readwrite', () => this._writeStore(Schema.STORES.SETS, filtered));
    return true;
  },

  // === TESTS ===

  async getTest(id) {
    const all = await this._transaction([Schema.STORES.TESTS], 'readonly', () => this._readStore(Schema.STORES.TESTS));
    return all.find(t => t.id === id) || null;
  },

  async getAllTests() {
    return this._transaction([Schema.STORES.TESTS], 'readonly', () => this._readStore(Schema.STORES.TESTS));
  },

  async putTest(test) {
    const all = await this._transaction([Schema.STORES.TESTS], 'readwrite', () => this._readStore(Schema.STORES.TESTS));
    const idx = all.findIndex(t => t.id === test.id);
    if (idx >= 0) all[idx] = test;
    else all.push(test);
    await this._transaction([Schema.STORES.TESTS], 'readwrite', () => this._writeStore(Schema.STORES.TESTS, all));
    return test.id;
  },

  async deleteTest(id) {
    const all = await this._transaction([Schema.STORES.TESTS], 'readwrite', () => this._readStore(Schema.STORES.TESTS));
    const filtered = all.filter(t => t.id !== id);
    await this._transaction([Schema.STORES.TESTS], 'readwrite', () => this._writeStore(Schema.STORES.TESTS, filtered));
    return true;
  },

  async putTests(tests) {
    if (!tests.length) return [];
    const all = await this._transaction([Schema.STORES.TESTS], 'readwrite', () => this._readStore(Schema.STORES.TESTS));
    const map = new Map(all.map(t => [t.id, t]));
    for (const t of tests) map.set(t.id, t);
    const out = Array.from(map.values());
    await this._transaction([Schema.STORES.TESTS], 'readwrite', () => this._writeStore(Schema.STORES.TESTS, out));
    return out.map(t => t.id);
  },

  async countTests() {
    const all = await this._transaction([Schema.STORES.TESTS], 'readonly', () => this._readStore(Schema.STORES.TESTS));
    return all.length;
  },

  async clearStore(storeName) {
    await this._transaction([storeName], 'readwrite', () => this._writeStore(storeName, []));
    return true;
  },

  // === ATTEMPTS ===

  async getAttempt(id) {
    const all = await this._transaction([Schema.STORES.ATTEMPTS], 'readonly', () => this._readStore(Schema.STORES.ATTEMPTS));
    return all.find(a => a.id === id) || null;
  },

  async getActiveAttempt() {
    const all = await this._transaction([Schema.STORES.ATTEMPTS], 'readonly', () => this._readStore(Schema.STORES.ATTEMPTS));
    const active = all.filter(a => a.status === 'active');
    if (active.length === 0) return null;
    if (active.length === 1) return active[0];
    return active; // multiple active for recovery
  },

  async getAttemptsByTest(testId) {
    const all = await this._transaction([Schema.STORES.ATTEMPTS], 'readonly', () => this._readStore(Schema.STORES.ATTEMPTS));
    return all.filter(a => a.testId === testId);
  },

  async getAllAttempts(limit = null) {
    const all = await this._transaction([Schema.STORES.ATTEMPTS], 'readonly', () => this._readStore(Schema.STORES.ATTEMPTS));
    const sorted = [...all].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
    return limit ? sorted.slice(0, limit) : sorted;
  },

  async putAttempt(attempt) {
    const all = await this._transaction([Schema.STORES.ATTEMPTS], 'readwrite', () => this._readStore(Schema.STORES.ATTEMPTS));
    const idx = all.findIndex(a => a.id === attempt.id);
    if (idx >= 0) all[idx] = attempt;
    else all.push(attempt);
    await this._transaction([Schema.STORES.ATTEMPTS], 'readwrite', () => this._writeStore(Schema.STORES.ATTEMPTS, all));
    return attempt.id;
  },

  // === QUESTION HISTORY ===

  async putQuestionHistory(history) {
    const all = await this._transaction([Schema.STORES.QUESTION_HISTORY], 'readwrite', () => this._readStore(Schema.STORES.QUESTION_HISTORY));
    const idx = all.findIndex(h => h.id === history.id);
    if (idx >= 0) all[idx] = history;
    else all.push(history);
    await this._transaction([Schema.STORES.QUESTION_HISTORY], 'readwrite', () => this._writeStore(Schema.STORES.QUESTION_HISTORY, all));
    return history.id;
  },

  async getQuestionHistory(questionId) {
    const all = await this._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', () => this._readStore(Schema.STORES.QUESTION_HISTORY));
    return all.filter(h => h.questionId === questionId).sort((a, b) => b.answeredAt - a.answeredAt);
  },

  async getHistoryByAttempt(attemptId) {
    const all = await this._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', () => this._readStore(Schema.STORES.QUESTION_HISTORY));
    return all.filter(h => h.attemptId === attemptId);
  },

  // === REVISION QUEUE ===

  async getRevisionEntry(questionId) {
    const all = await this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', () => this._readStore(Schema.STORES.REVISION_QUEUE));
    return all.find(r => r.questionId === questionId) || null;
  },

  async getDueRevisionQuestions(limit = null) {
    const all = await this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', () => this._readStore(Schema.STORES.REVISION_QUEUE));
    const now = Date.now();
    const due = all.filter(r => r.dueAt != null && r.dueAt <= now);
    if (limit) return due.slice(0, limit);
    return due;
  },

  async getRevisionQuestionsByPool(pool) {
    const all = await this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', () => this._readStore(Schema.STORES.REVISION_QUEUE));
    return all.filter(r => r.pool === pool);
  },

  async putRevisionEntry(entry) {
    const all = await this._transaction([Schema.STORES.REVISION_QUEUE], 'readwrite', () => this._readStore(Schema.STORES.REVISION_QUEUE));
    const idx = all.findIndex(r => r.questionId === entry.questionId);
    if (idx >= 0) all[idx] = entry;
    else all.push(entry);
    await this._transaction([Schema.STORES.REVISION_QUEUE], 'readwrite', () => this._writeStore(Schema.STORES.REVISION_QUEUE, all));
    return entry.questionId;
  },

  async deleteRevisionEntry(questionId) {
    const all = await this._transaction([Schema.STORES.REVISION_QUEUE], 'readwrite', () => this._readStore(Schema.STORES.REVISION_QUEUE));
    const filtered = all.filter(r => r.questionId !== questionId);
    await this._transaction([Schema.STORES.REVISION_QUEUE], 'readwrite', () => this._writeStore(Schema.STORES.REVISION_QUEUE, filtered));
    return true;
  },

  // === RECENT USAGE ===

  async updateRecentUsage(questionId) {
    const all = await this._transaction([Schema.STORES.RECENT_USAGE], 'readwrite', () => this._readStore(Schema.STORES.RECENT_USAGE));
    const idx = all.findIndex(r => r.questionId === questionId);
    const entry = { questionId, lastUsedAt: Date.now(), useCount: 1 };
    if (idx >= 0) {
      entry.useCount = (all[idx].useCount || 1) + 1;
      all[idx] = entry;
    } else {
      all.push(entry);
    }
    await this._transaction([Schema.STORES.RECENT_USAGE], 'readwrite', () => this._writeStore(Schema.STORES.RECENT_USAGE, all));
    return true;
  },

  async getRecentQuestionIds(days = 7, limit = 1000) {
    const all = await this._transaction([Schema.STORES.RECENT_USAGE], 'readonly', () => this._readStore(Schema.STORES.RECENT_USAGE));
    const cutoff = Date.now() - (days * 24 * 60 * 60 * 1000);
    const recent = all.filter(r => r.lastUsedAt >= cutoff)
      .sort((a, b) => b.lastUsedAt - a.lastUsedAt)
      .map(r => r.questionId);
    return limit ? recent.slice(0, limit) : recent;
  },

  // === SETTINGS ===

  async getSetting(key) {
    const all = await this._transaction([Schema.STORES.SETTINGS], 'readonly', () => this._readStore(Schema.STORES.SETTINGS));
    const item = all.find(s => s.key === key);
    return item ? item.value : null;
  },

  async getAllSettings() {
    const all = await this._transaction([Schema.STORES.SETTINGS], 'readonly', () => this._readStore(Schema.STORES.SETTINGS));
    const settings = {};
    for (const item of all) settings[item.key] = item.value;
    return settings;
  },

  async putSetting(key, value) {
    const all = await this._transaction([Schema.STORES.SETTINGS], 'readwrite', () => this._readStore(Schema.STORES.SETTINGS));
    const idx = all.findIndex(s => s.key === key);
    const entry = { key, value, updatedAt: Date.now() };
    if (idx >= 0) all[idx] = entry;
    else all.push(entry);
    await this._transaction([Schema.STORES.SETTINGS], 'readwrite', () => this._writeStore(Schema.STORES.SETTINGS, all));
    return true;
  },

  // === UTILITIES ===

  async clearStore(storeName) {
    await this._transaction([storeName], 'readwrite', () => this._writeStore(storeName, []));
    return true;
  },

  async getStorageEstimate() {
    // Estimate usage from localStorage size
    let total = 0;
    for (const key in localStorage) {
      if (key.startsWith(this.PREFIX)) {
        total += (localStorage.getItem(key) || '').length;
      }
    }
    return { usage: total, quota: 5 * 1024 * 1024 };
  },

  // Export all data for backup
  async exportAllData() {
    const [questions, sets, tests, attempts, history, revision, settings, recentUsage] = await Promise.all([
      this.getAllQuestions(),
      this.getAllSets(),
      this.getAllTests(),
      this.getAllAttempts(),
      this._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', () => this._readStore(Schema.STORES.QUESTION_HISTORY)),
      this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', () => this._readStore(Schema.STORES.REVISION_QUEUE)),
      this.getAllSettings(),
      this._transaction([Schema.STORES.RECENT_USAGE], 'readonly', () => this._readStore(Schema.STORES.RECENT_USAGE))
    ]);
    return {
      questions,
      sets,
      tests,
      attempts,
      questionHistory: history,
      revisionQueue: revision,
      settings,
      recentUsage
    };
  },

  // Import data (with conflict resolution)
  async importData(data, options = {}) {
    const { mode = 'merge', clearFirst = false } = options;

    if (clearFirst) {
      for (const storeName of Object.values(Schema.STORES)) {
        await this._transaction([storeName], 'readwrite', () => this._writeStore(storeName, []));
      }
    }

    if (data.questions) await this.putQuestions(data.questions);
    if (data.sets) {
      for (const set of data.sets) await this.putSet(set);
    }
    if (data.tests) {
      for (const test of data.tests) await this.putTest(test);
    }
    if (data.attempts) {
      for (const attempt of data.attempts) await this.putAttempt(attempt);
    }
    if (data.questionHistory) {
      for (const h of data.questionHistory) await this.putQuestionHistory(h);
    }
    if (data.revisionQueue) {
      for (const r of data.revisionQueue) await this.putRevisionEntry(r);
    }
    if (data.settings) {
      for (const [key, value] of Object.entries(data.settings)) {
        await this.putSetting(key, value);
      }
    }
    if (data.recentUsage) {
      for (const r of data.recentUsage) {
        await this._transaction([Schema.STORES.RECENT_USAGE], 'readwrite', () => {
          const all = this._readStore(Schema.STORES.RECENT_USAGE);
          all.push(r);
          return this._writeStore(Schema.STORES.RECENT_USAGE, all);
        });
      }
    }

    return true;
  }
};

window.Database = Database;
// cache-bust: 1796642723
// cache-bust v4: 1796642743278576500
// cache-bust v5: 1796642799390119400
