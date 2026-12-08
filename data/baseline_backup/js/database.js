/**
 * JEE Practice Lab — Database Layer
 * IndexedDB wrapper with schema management, CRUD operations, and transactions
 */

const Database = {
  db: null,
  ready: false,
  initPromise: null,

  // Initialize database
  async init() {
    if (this.ready) return this.db;
    if (this.initPromise) return this.initPromise;

    this.initPromise = this._openDatabase();
    this.db = await this.initPromise;
    this.ready = true;
    return this.db;
  },

  _openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(Schema.DB_NAME, Schema.DB_VERSION);

      request.onerror = () => {
        console.error('IndexedDB error:', request.error);
        reject(new Error(`Failed to open database: ${request.error?.message || 'Unknown error'}`));
      };

      request.onsuccess = () => {
        this.db = request.result;
        this._setupEventHandlers();
        console.log('Database opened successfully');
        resolve(this.db);
      };

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        this._createSchema(db, event.oldVersion, event);
      };

      request.onblocked = () => {
        console.warn('Database upgrade blocked - close other tabs');
      };
    });
  },

  _setupEventHandlers() {
    this.db.onerror = (event) => {
      console.error('Database error:', event.target.error);
    };

    this.db.onversionchange = () => {
      console.log('Database version change detected');
      this.db.close();
      this.ready = false;
      this.db = null;
      this.initPromise = null;
      // Notify app to reload
      window.dispatchEvent(new CustomEvent('db-version-change'));
    };
  },

  _createSchema(db, oldVersion, event) {
    console.log(`Upgrading database from version ${oldVersion} to ${Schema.DB_VERSION}`);

    // Questions store
    if (!db.objectStoreNames.contains(Schema.STORES.QUESTIONS)) {
      const qStore = db.createObjectStore(Schema.STORES.QUESTIONS, { keyPath: 'id' });
      for (const idx of Schema.INDEXES.questions) {
        qStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique, multiEntry: idx.multiEntry });
      }
    } else if (oldVersion > 0 && oldVersion < Schema.DB_VERSION) {
      // Clear old questions so they get reseeded with clean data
      const upgradeTx = event.target.transaction;
      const qStore = upgradeTx.objectStore(Schema.STORES.QUESTIONS);
      qStore.clear();
    }

    // Sets store
    if (!db.objectStoreNames.contains(Schema.STORES.SETS)) {
      const sStore = db.createObjectStore(Schema.STORES.SETS, { keyPath: 'id' });
      for (const idx of Schema.INDEXES.sets) {
        sStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
      }
    }

    // Tests store
    if (!db.objectStoreNames.contains(Schema.STORES.TESTS)) {
      const tStore = db.createObjectStore(Schema.STORES.TESTS, { keyPath: 'id' });
      for (const idx of Schema.INDEXES.tests) {
        tStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
      }
    }

    // Attempts store
    if (!db.objectStoreNames.contains(Schema.STORES.ATTEMPTS)) {
      const aStore = db.createObjectStore(Schema.STORES.ATTEMPTS, { keyPath: 'id' });
      for (const idx of Schema.INDEXES.attempts) {
        aStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
      }
    }

    // Question History store
    if (!db.objectStoreNames.contains(Schema.STORES.QUESTION_HISTORY)) {
      const hStore = db.createObjectStore(Schema.STORES.QUESTION_HISTORY, { keyPath: 'id' });
      for (const idx of Schema.INDEXES.questionHistory) {
        hStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
      }
    }

    // Revision Queue store
    if (!db.objectStoreNames.contains(Schema.STORES.REVISION_QUEUE)) {
      const rStore = db.createObjectStore(Schema.STORES.REVISION_QUEUE, { keyPath: 'questionId' });
      for (const idx of Schema.INDEXES.revisionQueue) {
        rStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
      }
    }

    // Settings store
    if (!db.objectStoreNames.contains(Schema.STORES.SETTINGS)) {
      db.createObjectStore(Schema.STORES.SETTINGS, { keyPath: 'key' });
    }

    // Recent Usage store
    if (!db.objectStoreNames.contains(Schema.STORES.RECENT_USAGE)) {
      const uStore = db.createObjectStore(Schema.STORES.RECENT_USAGE, { keyPath: 'questionId' });
      for (const idx of Schema.INDEXES.recentUsage) {
        uStore.createIndex(idx.name, idx.keyPath, { unique: idx.unique });
      }
    }
  },

  // Generic transaction helper
  async _transaction(storeNames, mode, callback) {
    await this.init();
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeNames, mode);
      transaction.onerror = () => reject(new Error(transaction.error?.message || 'Transaction failed'));
      transaction.onabort = () => reject(new Error('Transaction aborted'));
      // Resolve when the callback's returned promise settles, not on transaction complete.
      // This keeps the transaction alive while the IDB request is in flight.
      Promise.resolve(callback(transaction)).then(resolve, reject);
    });
  },

  // === QUESTIONS ===

  async getQuestion(id) {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.QUESTIONS).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getQuestions(ids) {
    if (!ids.length) return [];
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      const store = tx.objectStore(Schema.STORES.QUESTIONS);
      const promises = ids.map(id => new Promise((resolve, reject) => {
        const req = store.get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      }));
      return Promise.all(promises);
    });
  },

  async getAllQuestions() {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.QUESTIONS).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getQuestionsByIndex(indexName, value, limit = null) {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const store = tx.objectStore(Schema.STORES.QUESTIONS);
        const index = store.index(indexName);
        const req = limit ? index.getAll(value, limit) : index.getAll(value);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getQuestionsByCompoundIndex(indexName, keyRange, limit = null) {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const store = tx.objectStore(Schema.STORES.QUESTIONS);
        const index = store.index(indexName);
        const req = limit ? index.getAll(keyRange, limit) : index.getAll(keyRange);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async countQuestions(query = null) {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const store = tx.objectStore(Schema.STORES.QUESTIONS);
        const req = query ? store.count(query) : store.count();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putQuestion(question) {
    return this._transaction([Schema.STORES.QUESTIONS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.QUESTIONS).put(question);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putQuestions(questions) {
    if (!questions.length) return [];
    return this._transaction([Schema.STORES.QUESTIONS], 'readwrite', (tx) => {
      const store = tx.objectStore(Schema.STORES.QUESTIONS);
      const promises = questions.map(q => new Promise((resolve, reject) => {
        const req = store.put(q);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      }));
      return Promise.all(promises);
    });
  },

  async deleteQuestion(id) {
    return this._transaction([Schema.STORES.QUESTIONS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.QUESTIONS).delete(id);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getQuestionCountBySubjectChapter() {
    return this._transaction([Schema.STORES.QUESTIONS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const store = tx.objectStore(Schema.STORES.QUESTIONS);
        const index = store.index('by_subject_chapter');
        const req = index.openCursor();
        const counts = new Map();

        req.onsuccess = (event) => {
          const cursor = event.target.result;
          if (cursor) {
            const key = cursor.key; // [subject, chapter]
            const subjectChapter = `${key[0]}|${key[1]}`;
            counts.set(subjectChapter, (counts.get(subjectChapter) || 0) + 1);
            cursor.continue();
          } else {
            resolve(counts);
          }
        };
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === SETS ===

  async getSet(id) {
    return this._transaction([Schema.STORES.SETS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETS).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getAllSets() {
    return this._transaction([Schema.STORES.SETS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETS).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getSetsBySubject(subject) {
    return this._transaction([Schema.STORES.SETS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.SETS).index('by_subject');
        const req = index.getAll(subject);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putSet(set) {
    return this._transaction([Schema.STORES.SETS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETS).put(set);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async deleteSet(id) {
    return this._transaction([Schema.STORES.SETS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETS).delete(id);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === TESTS ===

  async getTest(id) {
    return this._transaction([Schema.STORES.TESTS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.TESTS).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getAllTests() {
    return this._transaction([Schema.STORES.TESTS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.TESTS).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putTest(test) {
    return this._transaction([Schema.STORES.TESTS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.TESTS).put(test);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async deleteTest(id) {
    return this._transaction([Schema.STORES.TESTS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.TESTS).delete(id);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === ATTEMPTS ===

  async getAttempt(id) {
    return this._transaction([Schema.STORES.ATTEMPTS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.ATTEMPTS).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getActiveAttempt() {
    return this._transaction([Schema.STORES.ATTEMPTS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.ATTEMPTS).index('by_status');
        const req = index.getAll('active');
        req.onsuccess = () => {
          const attempts = req.result;
          if (attempts.length === 0) resolve(null);
          else if (attempts.length === 1) resolve(attempts[0]);
          else resolve(attempts); // Multiple active - return all for recovery
        };
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getAttemptsByTest(testId) {
    return this._transaction([Schema.STORES.ATTEMPTS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.ATTEMPTS).index('by_test_id');
        const req = index.getAll(testId);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getAllAttempts(limit = null) {
    return this._transaction([Schema.STORES.ATTEMPTS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.ATTEMPTS).index('by_started');
        const req = limit ? index.getAll(null, limit) : index.getAll();
        req.onsuccess = () => resolve(req.result.reverse()); // Most recent first
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putAttempt(attempt) {
    return this._transaction([Schema.STORES.ATTEMPTS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.ATTEMPTS).put(attempt);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === QUESTION HISTORY ===

  async putQuestionHistory(history) {
    return this._transaction([Schema.STORES.QUESTION_HISTORY], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.QUESTION_HISTORY).put(history);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getQuestionHistory(questionId) {
    return this._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.QUESTION_HISTORY).index('by_question_id');
        const req = index.getAll(questionId);
        req.onsuccess = () => resolve(req.result.sort((a, b) => b.answeredAt - a.answeredAt));
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getHistoryByAttempt(attemptId) {
    return this._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.QUESTION_HISTORY).index('by_attempt_id');
        const req = index.getAll(attemptId);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === REVISION QUEUE ===

  async getRevisionEntry(questionId) {
    return this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.REVISION_QUEUE).get(questionId);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getDueRevisionQuestions(limit = null) {
    return this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.REVISION_QUEUE).index('by_due_at');
        const now = Date.now();
        const range = IDBKeyRange.upperBound(now);
        const req = limit ? index.getAll(range, limit) : index.getAll(range);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getRevisionQuestionsByPool(pool) {
    return this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.REVISION_QUEUE).index('by_pool');
        const req = index.getAll(pool);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putRevisionEntry(entry) {
    return this._transaction([Schema.STORES.REVISION_QUEUE], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.REVISION_QUEUE).put(entry);
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async deleteRevisionEntry(questionId) {
    return this._transaction([Schema.STORES.REVISION_QUEUE], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.REVISION_QUEUE).delete(questionId);
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === RECENT USAGE ===

  async updateRecentUsage(questionId) {
    const entry = {
      questionId,
      lastUsedAt: Date.now(),
      useCount: 1
    };

    return this._transaction([Schema.STORES.RECENT_USAGE], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const store = tx.objectStore(Schema.STORES.RECENT_USAGE);
        const getReq = store.get(questionId);
        getReq.onsuccess = () => {
          const existing = getReq.result;
          if (existing) {
            entry.useCount = existing.useCount + 1;
          }
          const putReq = store.put(entry);
          putReq.onsuccess = () => resolve(true);
          putReq.onerror = () => reject(putReq.error);
        };
        getReq.onerror = () => reject(getReq.error);
      });
    });
  },

  async getRecentQuestionIds(days = 7, limit = 1000) {
    const cutoff = Date.now() - (days * 24 * 60 * 60 * 1000);
    return this._transaction([Schema.STORES.RECENT_USAGE], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const index = tx.objectStore(Schema.STORES.RECENT_USAGE).index('by_last_used');
        const range = IDBKeyRange.lowerBound(cutoff);
        const req = index.getAll(range, limit);
        req.onsuccess = () => resolve(req.result.map(r => r.questionId));
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === SETTINGS ===

  async getSetting(key) {
    return this._transaction([Schema.STORES.SETTINGS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETTINGS).get(key);
        req.onsuccess = () => resolve(req.result?.value ?? null);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getAllSettings() {
    return this._transaction([Schema.STORES.SETTINGS], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETTINGS).getAll();
        req.onsuccess = () => {
          const settings = {};
          for (const item of req.result) {
            settings[item.key] = item.value;
          }
          resolve(settings);
        };
        req.onerror = () => reject(req.error);
      });
    });
  },

  async putSetting(key, value) {
    return this._transaction([Schema.STORES.SETTINGS], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.SETTINGS).put({ key, value, updatedAt: Date.now() });
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    });
  },

  // === UTILITIES ===

  async clearStore(storeName) {
    return this._transaction([storeName], 'readwrite', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(storeName).clear();
        req.onsuccess = () => resolve(true);
        req.onerror = () => reject(req.error);
      });
    });
  },

  async getStorageEstimate() {
    if (!navigator.storage || !navigator.storage.estimate) {
      return { usage: 0, quota: 0 };
    }
    return navigator.storage.estimate();
  },

  // Export all data for backup
  async exportAllData() {
    const [questions, sets, tests, attempts, history, revision, settings, recentUsage] = await Promise.all([
      this.getAllQuestions(),
      this.getAllSets(),
      this.getAllTests(),
      this.getAllAttempts(),
      this._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', tx => {
        return new Promise((resolve, reject) => {
          const req = tx.objectStore(Schema.STORES.QUESTION_HISTORY).getAll();
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      }),
      this._transaction([Schema.STORES.REVISION_QUEUE], 'readonly', tx => {
        return new Promise((resolve, reject) => {
          const req = tx.objectStore(Schema.STORES.REVISION_QUEUE).getAll();
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      }),
      this.getAllSettings(),
      this._transaction([Schema.STORES.RECENT_USAGE], 'readonly', tx => {
        return new Promise((resolve, reject) => {
          const req = tx.objectStore(Schema.STORES.RECENT_USAGE).getAll();
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      })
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
    const { mode = 'merge', clearFirst = false } = options; // mode: 'merge', 'replace'

    if (clearFirst) {
      await this._transaction(
        Object.values(Schema.STORES),
        'readwrite',
        async (tx) => {
          for (const storeName of Object.values(Schema.STORES)) {
            await new Promise((resolve, reject) => {
              const req = tx.objectStore(storeName).clear();
              req.onsuccess = () => resolve();
              req.onerror = () => reject(req.error);
            });
          }
        }
      );
    }

    // Import in dependency order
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
        await this._transaction([Schema.STORES.RECENT_USAGE], 'readwrite', (tx) => {
          return new Promise((resolve, reject) => {
            const req = tx.objectStore(Schema.STORES.RECENT_USAGE).put(r);
            req.onsuccess = () => resolve();
            req.onerror = () => reject(req.error);
          });
        });
      }
    }

    return true;
  }
};

window.Database = Database;