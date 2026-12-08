/**
 * JEE Practice Lab — Revision System
 * Smart revision with spaced repetition, wrong question tracking, mastery
 */

const Revision = {
  // Default revision intervals (days)
  DEFAULT_INTERVALS: {
    first: 1,
    second: 3,
    third: 7,
    masteryThreshold: 3
  },

  // Revision pools
  POOLS: ['wrong', 'due', 'correct_once', 'correct', 'mastered', 'unattempted', 'marked'],

  // Initialize revision entry for a question
  createRevisionEntry(questionId) {
    return {
      questionId,
      pool: 'unattempted',
      correctStreak: 0,
      totalAttempts: 0,
      correctAttempts: 0,
      incorrectAttempts: 0,
      dueAt: null,
      lastAttemptAt: null,
      lastCorrectAt: null,
      lastIncorrectAt: null,
      masteryAchievedAt: null,
      markedForReview: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
  },

  // Process attempt result and update revision queue
  async processAttempt(attemptId, evaluation, questions) {
    const questionMap = new Map(questions.map(q => [q.id, q]));

    for (const result of evaluation.results) {
      const question = questionMap.get(result.questionId);
      if (!question) continue;

      // Get or create revision entry
      let entry = await Database.getRevisionEntry(result.questionId);
      if (!entry) {
        entry = this.createRevisionEntry(result.questionId);
      }

      // Update attempt counts
      entry.totalAttempts++;
      entry.lastAttemptAt = Date.now();

      if (result.isAttempted) {
        if (result.isCorrect) {
          entry.correctAttempts++;
          entry.lastCorrectAt = Date.now();
          entry.correctStreak++;
        } else {
          entry.incorrectAttempts++;
          entry.lastIncorrectAt = Date.now();
          entry.correctStreak = 0; // Reset streak on wrong answer
        }
      }

      // Determine pool based on latest attempt and history
      entry.pool = this._determinePool(entry, result);

      // Calculate next due date
      entry.dueAt = this._calculateDueDate(entry);

      // Check for mastery
      if (entry.correctStreak >= this.DEFAULT_INTERVALS.masteryThreshold) {
        entry.pool = 'mastered';
        if (!entry.masteryAchievedAt) {
          entry.masteryAchievedAt = Date.now();
        }
      }

      entry.updatedAt = Date.now();
      await Database.putRevisionEntry(entry);
    }
  },

  // Determine which pool a question belongs to
  _determinePool(entry, latestResult) {
    // Marked for review takes precedence as its own pool
    if (latestResult.wasMarkedForReview) {
      entry.markedForReview = true;
      return 'marked';
    }

    // Wrong questions pool - most recent attempt was incorrect
    if (latestResult.isAttempted && !latestResult.isCorrect) {
      return 'wrong';
    }

    // Correct questions pool
    if (latestResult.isAttempted && latestResult.isCorrect) {
      if (entry.correctAttempts === 1) {
        return 'correct_once';
      }
      return 'correct';
    }

    // Unattempted (never attempted or not attempted in this session)
    if (!latestResult.isAttempted) {
      return 'unattempted';
    }

    return entry.pool; // Keep current
  },

  // Calculate next due date based on streak
  _calculateDueDate(entry) {
    const intervals = this.DEFAULT_INTERVALS;

    if (entry.correctStreak === 0) {
      // Wrong answer - retry in 1 day
      return Date.now() + intervals.first * 24 * 60 * 60 * 1000;
    } else if (entry.correctStreak === 1) {
      // First correct - review in 1 day
      return Date.now() + intervals.first * 24 * 60 * 60 * 1000;
    } else if (entry.correctStreak === 2) {
      // Second correct - review in 3 days
      return Date.now() + intervals.second * 24 * 60 * 60 * 1000;
    } else if (entry.correctStreak >= intervals.masteryThreshold) {
      // Mastered - no due date (or very long)
      return null;
    } else {
      // Subsequent correct reviews - use third interval
      return Date.now() + intervals.third * 24 * 60 * 60 * 1000;
    }
  },

  // Get questions for a specific revision pool
  async getPoolQuestions(pool, limit = null) {
    switch (pool) {
      case 'wrong':
      case 'due':
      case 'correct_once':
      case 'correct':
      case 'mastered':
      case 'marked':
        return Database.getRevisionQuestionsByPool(pool);
      case 'unattempted':
        // For unattempted, we need to find questions never attempted
        return this._getUnattemptedQuestions(limit);
      default:
        return [];
    }
  },

  // Get unattempted questions (questions with no history)
  async _getUnattemptedQuestions(limit) {
    const allQuestions = await Database.getAllQuestions();
    const history = await Database._transaction([Schema.STORES.QUESTION_HISTORY], 'readonly', (tx) => {
      return new Promise((resolve, reject) => {
        const req = tx.objectStore(Schema.STORES.QUESTION_HISTORY).getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    });

    const attemptedIds = new Set(history.map(h => h.questionId));
    const unattempted = allQuestions
      .filter(q => q.enabled !== false && !attemptedIds.has(q.id))
      .slice(0, limit || 1000);

    return unattempted;
  },

  // Get all revision queues with counts
  async getAllRevisionQueues() {
    const queues = {};

    for (const pool of this.POOLS) {
      const questions = await this.getPoolQuestions(pool);
      queues[pool] = {
        name: this._getPoolDisplayName(pool),
        count: questions.length,
        questions: questions.slice(0, 50) // Limit for display
      };
    }

    return queues;
  },

  // Get pool display name
  _getPoolDisplayName(pool) {
    const names = {
      wrong: 'Wrong Questions',
      due: 'Due for Revision',
      correct_once: 'Correct Once',
      correct: 'Correctly Answered',
      mastered: 'Mastered',
      unattempted: 'Unattempted',
      marked: 'Marked for Review'
    };
    return names[pool] || pool;
  },

  // Get due for revision questions
  async getDueQuestions(limit = 50) {
    return Database.getDueRevisionQuestions(limit);
  },

  // Mark question as reviewed (correct)
  async markReviewedCorrect(questionId) {
    const entry = await Database.getRevisionEntry(questionId);
    if (!entry) return;

    entry.correctStreak++;
    entry.correctAttempts++;
    entry.lastCorrectAt = Date.now();
    entry.lastAttemptAt = Date.now();
    entry.totalAttempts++;

    // Update pool
    if (entry.correctStreak >= this.DEFAULT_INTERVALS.masteryThreshold) {
      entry.pool = 'mastered';
      if (!entry.masteryAchievedAt) entry.masteryAchievedAt = Date.now();
    } else if (entry.correctStreak === 1) {
      entry.pool = 'correct_once';
    } else {
      entry.pool = 'correct';
    }

    entry.dueAt = this._calculateDueDate(entry);
    entry.updatedAt = Date.now();
    await Database.putRevisionEntry(entry);
  },

  // Mark question as reviewed (incorrect)
  async markReviewedIncorrect(questionId) {
    const entry = await Database.getRevisionEntry(questionId);
    if (!entry) return;

    entry.correctStreak = 0;
    entry.incorrectAttempts++;
    entry.lastIncorrectAt = Date.now();
    entry.lastAttemptAt = Date.now();
    entry.totalAttempts++;
    entry.pool = 'wrong';
    entry.dueAt = this._calculateDueDate(entry);
    entry.updatedAt = Date.now();
    await Database.putRevisionEntry(entry);
  },

  // Reset question revision state (without deleting history)
  async resetRevisionState(questionId) {
    const entry = await Database.getRevisionEntry(questionId);
    if (!entry) return;

    entry.pool = 'unattempted';
    entry.correctStreak = 0;
    entry.dueAt = null;
    entry.markedForReview = false;
    entry.masteryAchievedAt = null;
    entry.updatedAt = Date.now();
    await Database.putRevisionEntry(entry);
  },

  // Remove from revision queue entirely
  async removeFromQueue(questionId) {
    await Database.deleteRevisionEntry(questionId);
  },

  // Toggle marked for review
  async toggleMarkedForReview(questionId, marked) {
    const entry = await Database.getRevisionEntry(questionId);
    if (!entry) return;

    entry.markedForReview = marked;
    entry.updatedAt = Date.now();
    await Database.putRevisionEntry(entry);
  },

  // Get revision statistics
  async getRevisionStats() {
    const queues = await this.getAllRevisionQueues();
    const stats = {
      totalQuestions: 0,
      byPool: {},
      dueSoon: 0,
      overdue: 0
    };

    const now = Date.now();
    const soon = now + 24 * 60 * 60 * 1000; // 24 hours

    for (const [pool, data] of Object.entries(queues)) {
      stats.byPool[pool] = data.count;
      stats.totalQuestions += data.count;

      if (pool === 'due') {
        for (const q of data.questions) {
          if (q.dueAt) {
            if (q.dueAt <= now) stats.overdue++;
            else if (q.dueAt <= soon) stats.dueSoon++;
          }
        }
      }
    }

    return stats;
  },

  // Build revision test from pool
  async buildRevisionTest(pool, questionCount, options = {}) {
    const questions = await this.getPoolQuestions(pool);
    const shuffled = Randomizer.shuffle(questions);
    const selected = shuffled.slice(0, questionCount);

    return {
      pool,
      questionIds: selected.map(q => q.id),
      questions: selected,
      count: selected.length
    };
  },

  // Update intervals (from settings)
  updateIntervals(intervals) {
    Object.assign(this.DEFAULT_INTERVALS, intervals);
  },

  // Get next review date for a question
  getNextReviewDate(entry) {
    if (!entry || !entry.dueAt) return null;
    return new Date(entry.dueAt);
  },

  // Format due date for display
  formatDueDate(dueAt) {
    if (!dueAt) return '—';
    const now = Date.now();
    const diff = dueAt - now;

    if (diff <= 0) return 'Overdue';

    const days = Math.ceil(diff / (24 * 60 * 60 * 1000));
    if (days === 1) return 'Tomorrow';
    if (days <= 7) return `In ${days} days`;

    const date = new Date(dueAt);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  },

  // Get question status for display
  getQuestionStatus(entry, latestResult = null) {
    if (!entry) return { pool: 'unattempted', label: 'New', class: 'new' };

    if (entry.markedForReview && entry.pool !== 'marked') {
      return { pool: entry.pool, label: `${this._getPoolDisplayName(entry.pool)} • Marked`, class: entry.pool };
    }

    return {
      pool: entry.pool,
      label: this._getPoolDisplayName(entry.pool),
      class: entry.pool,
      dueDate: this.formatDueDate(entry.dueAt),
      streak: entry.correctStreak
    };
  }
};

window.Revision = Revision;// cache-bust v5: 1796642799807097700
