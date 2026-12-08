/**
 * JEE Practice Lab — Database Layer (IndexedDB + localStorage fallback)
 * Tries IndexedDB first, falls back to localStorage if unavailable.
 * All data persists in the browser — no backend required.
 */

const Database = {
  DB_NAME: 'JEEPracticeLab',
  DB_VERSION: 1,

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

  db: null,
  ready: false,
  useIndexedDB: false,
  useLocalStorage: false,

  async init() {
    if (window.indexedDB) {
      try {
        await this._initIndexedDB();
        this.useIndexedDB = true;
        this.ready = true;
        console.log('Database (IndexedDB) initialized');
        return this.db;
      } catch (e) {
        console.warn('IndexedDB not available, falling back to localStorage:', e.message);
      }
    }

    try {
      this.useLocalStorage = true;
      this.ready = true;
      console.log('Database (localStorage) initialized');
      return this.db;
    } catch (e) {
      console.error('Database: failed to initialize any storage backend', e);
      throw e;
    }
  },

  async _initIndexedDB() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);

      request.onerror = (event) => {
        reject(event.target.error);
      };

      request.onsuccess = (event) => {
        this.db = event.target.result;
        console.log('Database (IndexedDB) initialized');
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;

        for (const storeName of Object.values(this.STORES)) {
          if (!db.objectStoreNames.contains(storeName)) {
            db.createObjectStore(storeName, { keyPath: 'id' });
          }
        }

        for (const [storeName, indexes] of Object.entries(this.INDEXES)) {
          const store = event.target.transaction.objectStore(storeName);
          for (const index of indexes) {
            if (!store.indexNames.contains(index.name)) {
              store.createIndex(index.name, index.keyPath, {
                unique: index.unique || false,
                multiEntry: index.multiEntry || false
              });
            }
          }
        }
      };
    });
  },

  async _transaction(storeNames, mode, callback) {
    if (!this.ready) {
      throw new Error('Database not initialized');
    }

    if (this.useIndexedDB) {
      return this._indexedDBTransaction(storeNames, mode, callback);
    } else {
      return this._localStorageTransaction(storeNames, mode, callback);
    }
  },

  async _indexedDBTransaction(storeNames, mode, callback) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeNames, mode);

      tx.onerror = (event) => {
        reject(event.target.error);
      };

      tx.oncomplete = () => {
        resolve();
      };

      const txObj = {
        objectStore: (storeName) => ({
          getAll: () => this._indexedDBReadStore(storeName),
          get: (key) => this._indexedDBGet(storeName, key),
          put: (item) => this._indexedDBPut(storeName, item),
          delete: (key) => this._indexedDBDelete(storeName, key),
          add: (item) => this._indexedDBAdd(storeName, item),
          clear: () => this._indexedDBClear(storeName)
        })
      };

      try {
        const result = callback(txObj);
        if (result && result.then) {
          result.then(resolve).catch(reject);
        } else {
          resolve(result);
        }
      } catch (error) {
        reject(error);
      }
    });
  },

  async _localStorageTransaction(storeNames, mode, callback) {
    const txObj = {
      objectStore: (storeName) => ({
        getAll: () => this._localStorageReadStore(storeName),
        get: (key) => this._localStorageGet(storeName, key),
        put: (item) => this._localStoragePut(storeName, item),
        delete: (key) => this._localStorageDelete(storeName, key),
        add: (item) => this._localStorageAdd(storeName, item),
        clear: () => this._localStorageClear(storeName)
      })
    };

    try {
      const result = callback(txObj);
      if (result && result.then) {
        return result;
      }
      return result;
    } catch (error) {
      throw error;
    }
  },

  _indexedDBReadStore(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  },

  _indexedDBGet(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  },

  _indexedDBPut(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.put(item);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  _indexedDBAdd(storeName, item) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.add(item);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  _indexedDBDelete(storeName, key) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.delete(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  _indexedDBClear(storeName) {
    return new Promise((resolve, reject) => {
      const tx = this.db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const request = store.clear();
      request.onsuccess = () => resolve(true);
      request.onerror = () => reject(request.error);
    });
  },

  _localStorageReadStore(storeName) {
    try {
      const raw = localStorage.getItem('jee_' + storeName);
      if (raw === null || raw === undefined) return [];
      return JSON.parse(raw);
    } catch (e) {
      return [];
    }
  },

  _localStorageGet(storeName, key) {
    const all = this._localStorageReadStore(storeName);
    return all.find(item => item.id === key) || null;
  },

  _localStoragePut(storeName, item) {
    return new Promise((resolve, reject) => {
      try {
        const all = this._localStorageReadStore(storeName);
        const idx = all.findIndex(item => item.id === item.id);
        if (idx >= 0) {
          all[idx] = item;
        } else {
          all.push(item);
        }
        localStorage.setItem('jee_' + storeName, JSON.stringify(all));
        resolve(item.id);
      } catch (e) {
        reject(e);
      }
    });
  },

  _localStorageAdd(storeName, item) {
    return this._localStoragePut(storeName, item);
  },

  _localStorageDelete(storeName, key) {
    return new Promise((resolve, reject) => {
      try {
        const all = this._localStorageReadStore(storeName);
        const filtered = all.filter(item => item.id !== key);
        localStorage.setItem('jee_' + storeName, JSON.stringify(filtered));
        resolve(true);
      } catch (e) {
        reject(e);
      }
    });
  },

  _localStorageClear(storeName) {
    return new Promise((resolve, reject) => {
      try {
        localStorage.setItem('jee_' + storeName, JSON.stringify([]));
        resolve(true);
      } catch (e) {
        reject(e);
      }
    });
  },

  async _readStore(storeName) {
    if (this.useIndexedDB) {
      return this._indexedDBReadStore(storeName);
    } else {
      return this._localStorageReadStore(storeName);
    }
  },

  async _get(storeName, key) {
    if (this.useIndexedDB) {
      return this._indexedDBGet(storeName, key);
    } else {
      return this._localStorageGet(storeName, key);
    }
  },

  async _put(storeName, item) {
    if (this.useIndexedDB) {
      return this._indexedDBPut(storeName, item);
    } else {
      return this._localStoragePut(storeName, item);
    }
  },

  async _add(storeName, item) {
    if (this.useIndexedDB) {
      return this._indexedDBAdd(storeName, item);
    } else {
      return this._localStorageAdd(storeName, item);
    }
  },

  async _delete(storeName, key) {
    if (this.useIndexedDB) {
      return this._indexedDBDelete(storeName, key);
    } else {
      return this._localStorageDelete(storeName, key);
    }
  },

  async _clear(storeName) {
    if (this.useIndexedDB) {
      return this._indexedDBClear(storeName);
    } else {
      return this._localStorageClear(storeName);
    }
  },

  async getQuestion(id) {
    const result = await this._get(Schema.STORES.QUESTIONS, id);
    return result || null;
  },

  async getQuestions(ids) {
    if (!ids.length) return [];
    const all = await this.getAllQuestions();
    const map = new Map(all.map(q => [q.id, q]));
    return ids.map(id => map.get(id) || null).filter(Boolean);
  },

  async getAllQuestions() {
    return this._readStore(Schema.STORES.QUESTIONS);
  },

  async getQuestionsByIndex(indexName, value, limit = null) {
    const all = await this.getAllQuestions();
    let filtered = all.filter(q => {
      const v = q[indexName];
      if (Array.isArray(v)) return v.includes(value);
      return v === value;
    });
    if (limit) filtered = filtered.slice(0, limit);
    return filtered;
  },

  async getQuestionsByCompoundIndex(indexName, keyRange, limit = null) {
    const all = await this.getAllQuestions();
    let filtered = all.filter(q => {
      const v = q[indexName];
      if (!Array.isArray(v)) return false;
      return v[0] === keyRange[0] && v[1] === keyRange[1];
    });
    if (limit) filtered = filtered.slice(0, limit);
    return filtered;
  },

  async countQuestions(query = null) {
    const all = await this._readStore(Schema.STORES.QUESTIONS);
    return all.length;
  },

  async countTests() {
    const all = await this._readStore(Schema.STORES.TESTS);
    return all.length;
  },

  async putQuestion(question) {
    return this._put(Schema.STORES.QUESTIONS, question);
  },

  async putQuestions(questions) {
    if (!questions.length) return [];
    const results = [];
    for (const q of questions) {
      try {
        await this._put(Schema.STORES.QUESTIONS, q);
        results.push(q.id);
      } catch (e) {
        console.error('Failed to upsert question:', q.id, e);
      }
    }
    return results;
  },

  async deleteQuestion(id) {
    return this._delete(Schema.STORES.QUESTIONS, id);
  },

  async getSet(id) {
    return this._get(Schema.STORES.SETS, id);
  },

  async getAllSets() {
    return this._readStore(Schema.STORES.SETS);
  },

  async getSetsBySubject(subject) {
    const all = await this._readStore(Schema.STORES.SETS);
    return all.filter(s => s.subject === subject);
  },

  async putSet(set) {
    return this._put(Schema.STORES.SETS, set);
  },

  async deleteSet(id) {
    return this._delete(Schema.STORES.SETS, id);
  },

  async getTest(id) {
    return this._get(Schema.STORES.TESTS, id);
  },

  async getAllTests() {
    return this._readStore(Schema.STORES.TESTS);
  },

  async putTest(test) {
    return this._put(Schema.STORES.TESTS, test);
  },

  async deleteTest(id) {
    return this._delete(Schema.STORES.TESTS, id);
  },

  async getAttempt(id) {
    return this._get(Schema.STORES.ATTEMPTS, id);
  },

  async getActiveAttempt() {
    const all = await this._readStore(Schema.STORES.ATTEMPTS);
    const active = all.filter(a => a.status === 'active');
    if (active.length === 0) return null;
    if (active.length === 1) return active[0];
    return active;
  },

  async getAttemptsByTest(testId) {
    const all = await this._readStore(Schema.STORES.ATTEMPTS);
    return all.filter(a => a.testId === testId);
  },

  async getAllAttempts(limit = null) {
    const all = await this._readStore(Schema.STORES.ATTEMPTS);
    const sorted = [...all].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
    return limit ? sorted.slice(0, limit) : sorted;
  },

  async putAttempt(attempt) {
    return this._put(Schema.STORES.ATTEMPTS, attempt);
  },

  async putQuestionHistory(history) {
    return this._put(Schema.STORES.QUESTION_HISTORY, history);
  },

  async getQuestionHistory(questionId) {
    const all = await this._readStore(Schema.STORES.QUESTION_HISTORY);
    return all.filter(h => h.questionId === questionId).sort((a, b) => b.answeredAt - a.answeredAt);
  },

  async getHistoryByAttempt(attemptId) {
    const all = await this._readStore(Schema.STORES.QUESTION_HISTORY);
    return all.filter(h => h.attemptId === attemptId);
  },

  async getRevisionEntry(questionId) {
    const all = await this._readStore(Schema.STORES.REVISION_QUEUE);
    return all.find(r => r.questionId === questionId) || null;
  },

  async getDueRevisionQuestions(limit = null) {
    const all = await this._readStore(Schema.STORES.REVISION_QUEUE);
    const now = Date.now();
    const due = all.filter(r => r.due_at != null && r.due_at <= now);
    if (limit) return due.slice(0, limit);
    return due;
  },

  async getRevisionQuestionsByPool(pool) {
    const all = await this._readStore(Schema.STORES.REVISION_QUEUE);
    return all.filter(r => r.pool === pool);
  },

  async putRevisionEntry(entry) {
    return this._put(Schema.STORES.REVISION_QUEUE, entry);
  },

  async deleteRevisionEntry(questionId) {
    return this._delete(Schema.STORES.REVISION_QUEUE, questionId);
  },

  async updateRecentUsage(questionId) {
    const all = await this._readStore(Schema.STORES.RECENT_USAGE);
    const idx = all.findIndex(r => r.questionId === questionId);
    const entry = { questionId, lastUsedAt: Date.now(), useCount: 1 };

    if (idx >= 0) {
      entry.useCount = (all[idx].useCount || 1) + 1;
      return this._put(Schema.STORES.RECENT_USAGE, entry);
    } else {
      return this._put(Schema.STORES.RECENT_USAGE, entry);
    }
  },

  async getRecentQuestionIds(days = 7, limit = 1000) {
    const all = await this._readStore(Schema.STORES.RECENT_USAGE);
    const cutoff = Date.now() - (days * 24 * 60 * 60 * 1000);
    const recent = all.filter(r => r.lastUsedAt >= cutoff)
      .sort((a, b) => b.lastUsedAt - a.lastUsedAt)
      .map(r => r.questionId);
    return limit ? recent.slice(0, limit) : recent;
  },

  async getSetting(key) {
    const all = await this._readStore(Schema.STORES.SETTINGS);
    const item = all.find(s => s.key === key);
    return item ? item.value : null;
  },

  async getAllSettings() {
    const all = await this._readStore(Schema.STORES.SETTINGS);
    const settings = {};
    for (const item of all) settings[item.key] = item.value;
    return settings;
  },

  async putSetting(key, value) {
    return this._put(Schema.STORES.SETTINGS, { key, value, updatedAt: Date.now() });
  },

  async clearStore(storeName) {
    return this._clear(storeName);
  },

  async getStorageEstimate() {
    try {
      const estimate = await navigator.storage.storage ? navigator.storage.estimate() : { usage: 0, quota: 5 * 1024 * 1024 };
      return estimate;
    } catch (e) {
      return { usage: 0, quota: 5 * 1024 * 1024 };
    }
  },

  async exportAllData() {
    const [questions, sets, tests, attempts, history, revision, settings, recentUsage] = await Promise.all([
      this.getAllQuestions(),
      this.getAllSets(),
      this.getAllTests(),
      this.getAllAttempts(),
      this._readStore(Schema.STORES.QUESTION_HISTORY),
      this._readStore(Schema.STORES.REVISION_QUEUE),
      this.getAllSettings(),
      this._readStore(Schema.STORES.RECENT_USAGE)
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

  async importData(data, options = {}) {
    const { mode = 'merge', clearFirst = false } = options;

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
        await this._put(Schema.STORES.RECENT_USAGE, r);
      }
    }

    return true;
  },
};

window.Database = Database;