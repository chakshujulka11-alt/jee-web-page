/**
 * JEE Practice Lab — Analytics
 * Performance analysis, trends, and dashboard metrics
 */

const Analytics = {
  // Date range presets
  DATE_RANGES: {
    '7d': 7 * 24 * 60 * 60 * 1000,
    '30d': 30 * 24 * 60 * 60 * 1000,
    '90d': 90 * 24 * 60 * 60 * 1000,
    '1y': 365 * 24 * 60 * 60 * 1000,
    'all': null
  },

  // Get filtered attempts based on criteria
  async getFilteredAttempts(filters = {}) {
    const attempts = await Database.getAllAttempts();

    const result = [];
    for (const attempt of attempts) {
      // Status filter
      if (filters.status && filters.status !== 'all') {
        if (attempt.status !== filters.status) continue;
      } else {
        // Default to only completed attempts
        if (!['submitted', 'timed_out'].includes(attempt.status)) continue;
      }

      // Date range
      if (filters.dateRange) {
        const cutoff = Date.now() - (this.DATE_RANGES[filters.dateRange] || 0);
        if (this.DATE_RANGES[filters.dateRange] && (attempt.submittedAt || attempt.startedAt) < cutoff) {
          continue;
        }
      }

      // Subject filter
      if (filters.subject) {
        const test = await Database.getTest(attempt.testId);
        if (test && test.subject !== filters.subject) continue;
      }

      // Exam mode filter
      if (filters.examMode) {
        const test = await Database.getTest(attempt.testId);
        if (test && test.examMode !== filters.examMode) continue;
      }

      // Chapter filter (would need question-level data)
      // This is complex - skip for now

      result.push(attempt);
    }

    return result;
  },

  // Calculate overall metrics
  async calculateOverviewMetrics(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);

    if (attempts.length === 0) {
      return {
        totalTests: 0,
        totalQuestions: 0,
        totalCorrect: 0,
        totalIncorrect: 0,
        totalUnattempted: 0,
        overallAccuracy: 0,
        avgScore: 0,
        avgTimePerQuestion: 0,
        bestScore: 0,
        recentTrend: []
      };
    }

    let totalQuestions = 0;
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalUnattempted = 0;
    let totalScore = 0;
    let totalMaxScore = 0;
    let totalTimeMs = 0;
    let bestScore = 0;

    for (const attempt of attempts) {
      totalQuestions += attempt.correctCount + attempt.incorrectCount + attempt.unattemptedCount;
      totalCorrect += attempt.correctCount;
      totalIncorrect += attempt.incorrectCount;
      totalUnattempted += attempt.unattemptedCount;
      totalScore += attempt.score || 0;
      totalMaxScore += attempt.maxPossibleMarks || 0;
      totalTimeMs += attempt.durationMs || 0;

      const pct = attempt.maxPossibleMarks > 0
        ? (attempt.score / attempt.maxPossibleMarks) * 100
        : 0;
      if (pct > bestScore) bestScore = pct;
    }

    const attempted = totalCorrect + totalIncorrect;
    const accuracy = attempted > 0 ? (totalCorrect / attempted) * 100 : 0;
    const avgTime = attempted > 0 ? totalTimeMs / attempted : 0;

    // Recent trend (last 10 tests)
    const recent = attempts.slice(0, 10).map(a => ({
      date: a.submittedAt || a.startedAt,
      accuracy: a.accuracy,
      score: a.score,
      maxScore: a.maxPossibleMarks
    }));

    return {
      totalTests: attempts.length,
      totalQuestions,
      totalCorrect,
      totalIncorrect,
      totalUnattempted,
      overallAccuracy: Math.round(accuracy * 100) / 100,
      avgScore: totalMaxScore > 0 ? Math.round((totalScore / totalMaxScore) * 10000) / 100 : 0,
      avgTimePerQuestion: Math.round(avgTime),
      bestScore: Math.round(bestScore * 100) / 100,
      recentTrend: recent
    };
  },

  // Subject-wise performance
  async calculateSubjectPerformance(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);
    const subjects = { Physics: {}, Chemistry: {}, Mathematics: {}, Biology: {} };

    // Initialize
    for (const sub of Object.keys(subjects)) {
      subjects[sub] = {
        subject: sub,
        tests: 0,
        questions: 0,
        correct: 0,
        incorrect: 0,
        unattempted: 0,
        score: 0,
        maxScore: 0
      };
    }

    for (const attempt of attempts) {
      const test = await Database.getTest(attempt.testId);
      if (!test) continue;

      const sub = test.subject;
      if (!subjects[sub]) continue;

      const s = subjects[sub];
      s.tests++;
      s.questions += attempt.correctCount + attempt.incorrectCount + attempt.unattemptedCount;
      s.correct += attempt.correctCount;
      s.incorrect += attempt.incorrectCount;
      s.unattempted += attempt.unattemptedCount;
      s.score += attempt.score || 0;
      s.maxScore += attempt.maxPossibleMarks || 0;
    }

    // Calculate percentages
    for (const s of Object.values(subjects)) {
      if (s.tests === 0) continue;
      const attempted = s.correct + s.incorrect;
      s.accuracy = attempted > 0 ? Math.round((s.correct / attempted) * 10000) / 100 : 0;
      s.completion = s.questions > 0 ? Math.round((attempted / s.questions) * 10000) / 100 : 0;
      s.scorePercentage = s.maxScore > 0 ? Math.round((s.score / s.maxScore) * 10000) / 100 : 0;
    }

    return Object.values(subjects).filter(s => s.tests > 0);
  },

  // Chapter-wise performance
  async calculateChapterPerformance(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);
    const chapters = {};

    for (const attempt of attempts) {
      const test = await Database.getTest(attempt.testId);
      if (!test) continue;

      // Get question history for this attempt
      const history = await Database.getHistoryByAttempt(attempt.id);
      const questions = await Database.getQuestions(test.questionIds);
      const qMap = new Map(questions.map(q => [q.id, q]));

      for (const h of history) {
        const question = qMap.get(h.questionId);
        if (!question) continue;

        const chapter = question.chapter;
        if (!chapters[chapter]) {
          chapters[chapter] = {
            chapter,
            subject: question.subject,
            tests: new Set(),
            questions: 0,
            correct: 0,
            incorrect: 0,
            unattempted: 0,
            score: 0,
            maxScore: 0
          };
        }

        const ch = chapters[chapter];
        ch.tests.add(attempt.id);
        ch.questions++;
        ch.maxScore += question.marks?.correct || 0;

        if (h.isAttempted) {
          if (h.isCorrect) ch.correct++;
          else ch.incorrect++;
          ch.score += h.marksAwarded;
        } else {
          ch.unattempted++;
        }
      }
    }

    // Convert to array and calculate
    return Object.values(chapters)
      .map(ch => ({
        ...ch,
        tests: ch.tests.size,
        attempted: ch.correct + ch.incorrect,
        accuracy: (ch.correct + ch.incorrect) > 0
          ? Math.round((ch.correct / (ch.correct + ch.incorrect)) * 10000) / 100
          : 0,
        completion: ch.questions > 0
          ? Math.round(((ch.correct + ch.incorrect) / ch.questions) * 10000) / 100
          : 0,
        scorePercentage: ch.maxScore > 0
          ? Math.round((ch.score / ch.maxScore) * 10000) / 100
          : 0
      }))
      .filter(ch => ch.tests > 0)
      .sort((a, b) => b.questions - a.questions);
  },

  // Difficulty-wise performance
  async calculateDifficultyPerformance(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);
    const difficulties = { Easy: { correct: 0, total: 0 }, Medium: { correct: 0, total: 0 }, Hard: { correct: 0, total: 0 } };

    for (const attempt of attempts) {
      const test = await Database.getTest(attempt.testId);
      if (!test) continue;

      const history = await Database.getHistoryByAttempt(attempt.id);
      const questions = await Database.getQuestions(test.questionIds);
      const qMap = new Map(questions.map(q => [q.id, q]));

      for (const h of history) {
        const question = qMap.get(h.questionId);
        if (!question) continue;

        const diff = question.difficulty;
        if (!difficulties[diff]) continue;

        difficulties[diff].total++;
        if (h.isAttempted && h.isCorrect) difficulties[diff].correct++;
      }
    }

    return Object.entries(difficulties)
      .filter(([, v]) => v.total > 0)
      .map(([difficulty, data]) => ({
        difficulty,
        total: data.total,
        correct: data.correct,
        accuracy: Math.round((data.correct / data.total) * 10000) / 100
      }));
  },

  // Question type performance
  async calculateTypePerformance(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);
    const types = {};

    for (const attempt of attempts) {
      const test = await Database.getTest(attempt.testId);
      if (!test) continue;

      const history = await Database.getHistoryByAttempt(attempt.id);
      const questions = await Database.getQuestions(test.questionIds);
      const qMap = new Map(questions.map(q => [q.id, q]));

      for (const h of history) {
        const question = qMap.get(h.questionId);
        if (!question) continue;

        const type = question.type;
        if (!types[type]) {
          types[type] = { type, total: 0, correct: 0, attempted: 0 };
        }
        types[type].total++;
        if (h.isAttempted) {
          types[type].attempted++;
          if (h.isCorrect) types[type].correct++;
        }
      }
    }

    return Object.values(types)
      .map(t => ({
        ...t,
        accuracy: t.attempted > 0 ? Math.round((t.correct / t.attempted) * 10000) / 100 : 0,
        completion: t.total > 0 ? Math.round((t.attempted / t.total) * 10000) / 100 : 0
      }))
      .sort((a, b) => b.total - a.total);
  },

  // Accuracy trend over time
  async calculateAccuracyTrend(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);

    // Group by week
    const weeks = {};

    for (const attempt of attempts) {
      const date = new Date(attempt.submittedAt || attempt.startedAt);
      const weekStart = new Date(date);
      weekStart.setDate(date.getDate() - date.getDay()); // Start of week (Sunday)
      weekStart.setHours(0, 0, 0, 0);
      const weekKey = weekStart.getTime();

      if (!weeks[weekKey]) {
        weeks[weekKey] = { weekStart: weekKey, tests: 0, correct: 0, total: 0 };
      }

      weeks[weekKey].tests++;
      weeks[weekKey].correct += attempt.correctCount;
      weeks[weekKey].total += attempt.correctCount + attempt.incorrectCount;
    }

    return Object.values(weeks)
      .map(w => ({
        weekStart: w.weekStart,
        weekLabel: new Date(w.weekStart).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        tests: w.tests,
        accuracy: w.total > 0 ? Math.round((w.correct / w.total) * 10000) / 100 : 0
      }))
      .sort((a, b) => a.weekStart - b.weekStart)
      .slice(-12); // Last 12 weeks
  },

  // Weak chapters (low accuracy with minimum attempts)
  async getWeakChapters(filters = {}, minAttempts = 5) {
    const chapters = await this.calculateChapterPerformance(filters);

    return chapters
      .filter(ch => ch.attempted >= minAttempts && ch.accuracy < 60)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 10);
  },

  // Strong chapters
  async getStrongChapters(filters = {}, minAttempts = 5) {
    const chapters = await this.calculateChapterPerformance(filters);

    return chapters
      .filter(ch => ch.attempted >= minAttempts && ch.accuracy >= 80)
      .sort((a, b) => b.accuracy - a.accuracy)
      .slice(0, 10);
  },

  // Time analysis
  async calculateTimeAnalysis(filters = {}) {
    const attempts = await this.getFilteredAttempts(filters);

    let totalTimeMs = 0;
    let totalQuestions = 0;
    const timeBySubject = {};

    for (const attempt of attempts) {
      const test = await Database.getTest(attempt.testId);
      if (!test) continue;

      totalTimeMs += attempt.durationMs || 0;
      totalQuestions += attempt.correctCount + attempt.incorrectCount;

      if (!timeBySubject[test.subject]) {
        timeBySubject[test.subject] = { totalMs: 0, questions: 0 };
      }
      timeBySubject[test.subject].totalMs += attempt.durationMs || 0;
      timeBySubject[test.subject].questions += attempt.correctCount + attempt.incorrectCount;
    }

    const avgTimePerQuestion = totalQuestions > 0 ? totalTimeMs / totalQuestions : 0;

    const bySubject = Object.entries(timeBySubject).map(([subject, data]) => ({
      subject,
      avgTimePerQuestion: data.questions > 0 ? data.totalMs / data.questions : 0,
      totalTimeMinutes: Math.round(data.totalMs / 60000)
    }));

    return {
      overallAvgMs: Math.round(avgTimePerQuestion),
      overallAvgFormatted: this._formatTime(avgTimePerQuestion),
      bySubject,
      totalTimeHours: Math.round(totalTimeMs / 3600000 * 10) / 10
    };
  },

  // Format time in ms to readable string
  _formatTime(ms) {
    if (ms < 1000) return `${Math.round(ms)}ms`;
    if (ms < 60000) return `${Math.round(ms / 1000)}s`;
    if (ms < 3600000) return `${Math.round(ms / 60000)}m ${Math.round((ms % 60000) / 1000)}s`;
    return `${Math.round(ms / 3600000)}h ${Math.round((ms % 3600000) / 60000)}m`;
  },

  // Get dashboard summary (quick metrics)
  async getDashboardSummary() {
    const allQuestions = await Database.getAllQuestions();
    const allAttempts = await Database.getAllAttempts();
    const completedAttempts = allAttempts.filter(a => ['submitted', 'timed_out'].includes(a.status));
    const dueQuestions = await Database.getDueRevisionQuestions();

    let totalCorrect = 0;
    let totalAttempted = 0;

    for (const a of completedAttempts) {
      totalCorrect += a.correctCount;
      totalAttempted += a.correctCount + a.incorrectCount;
    }

    const enabledQuestions = allQuestions.filter(q => q.enabled !== false);

    return {
      questionsInBank: enabledQuestions.length,
      testsCompleted: completedAttempts.length,
      attemptAccuracy: totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 10000) / 100 : 0,
      dueForRevision: dueQuestions.length,
      totalQuestions: allQuestions.length,
      totalAttempts: allAttempts.length
    };
  },

  // Export analytics data as JSON
  async exportAnalytics(filters = {}) {
    const [
      overview,
      subjects,
      chapters,
      difficulties,
      types,
      trend,
      weakChapters,
      timeAnalysis
    ] = await Promise.all([
      this.calculateOverviewMetrics(filters),
      this.calculateSubjectPerformance(filters),
      this.calculateChapterPerformance(filters),
      this.calculateDifficultyPerformance(filters),
      this.calculateTypePerformance(filters),
      this.calculateAccuracyTrend(filters),
      this.getWeakChapters(filters),
      this.calculateTimeAnalysis(filters)
    ]);

    return {
      schemaVersion: 1,
      kind: 'analytics-export',
      generatedAt: Schema.nowISO(),
      filters,
      data: {
        overview,
        subjects,
        chapters,
        difficulties,
        types,
        trend,
        weakChapters,
        timeAnalysis
      }
    };
  }
};

window.Analytics = Analytics;