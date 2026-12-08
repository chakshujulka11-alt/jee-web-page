/**
 * JEE Practice Lab — Evaluator
 * Scoring logic for single-correct, multiple-correct, and numerical questions
 */

const Evaluator = {
  // Evaluate a single response against a question
  evaluateResponse(question, response, markingProfile) {
    const result = {
      questionId: question.id,
      isCorrect: false,
      isAttempted: false,
      marksAwarded: 0,
      selectedOptionIds: [],
      numericResponse: null
    };

    if (!question || !question.marks) {
      return result;
    }

    const { correct, incorrect, unanswered, scoringRule } = question.marks;
    const effectiveMarking = markingProfile || question.marks;

    // Single correct MCQ
    if (question.type === 'single_correct') {
      const selected = Array.isArray(response?.selectedOptionIds) ? response.selectedOptionIds : [];
      result.selectedOptionIds = selected;
      result.isAttempted = selected.length > 0;

      if (selected.length === 1 && selected[0] === question.correctOptionIds[0]) {
        result.isCorrect = true;
        result.marksAwarded = effectiveMarking.correct;
      } else if (selected.length > 0) {
        result.isCorrect = false;
        result.marksAwarded = effectiveMarking.incorrect;
      } else {
        result.marksAwarded = effectiveMarking.unanswered;
      }
    }

    // Multiple correct MCQ
    else if (question.type === 'multiple_correct') {
      const selected = Array.isArray(response?.selectedOptionIds) ? response.selectedOptionIds : [];
      result.selectedOptionIds = selected;
      result.isAttempted = selected.length > 0;

      if (selected.length === 0) {
        result.marksAwarded = effectiveMarking.unanswered;
      } else {
        // All-or-nothing scoring (version 1)
        const correctSet = new Set(question.correctOptionIds);
        const selectedSet = new Set(selected);

        const isExactMatch = correctSet.size === selectedSet.size &&
          [...correctSet].every(id => selectedSet.has(id));

        if (isExactMatch) {
          result.isCorrect = true;
          result.marksAwarded = effectiveMarking.correct;
        } else {
          result.isCorrect = false;
          result.marksAwarded = effectiveMarking.incorrect;
        }
      }
    }

    // Numerical answer
    else if (question.type === 'numerical') {
      const numericValue = response?.numericResponse;
      result.numericResponse = numericValue;

      // Parse and validate response
      const parsed = this._parseNumericResponse(numericValue);
      result.isAttempted = parsed !== null;

      if (parsed !== null && question.numericalAnswer) {
        const answer = question.numericalAnswer;
        let isCorrect = false;

        // Check tolerance
        if (answer.tolerance !== undefined && answer.tolerance !== null) {
          isCorrect = Math.abs(parsed - answer.value) <= answer.tolerance;
        }
        // Check range
        else if (answer.acceptedMin !== null && answer.acceptedMax !== null) {
          isCorrect = parsed >= answer.acceptedMin && parsed <= answer.acceptedMax;
        }
        // Exact match
        else {
          isCorrect = Math.abs(parsed - answer.value) < 0.0001;
        }

        if (isCorrect) {
          result.isCorrect = true;
          result.marksAwarded = effectiveMarking.correct;
        } else {
          result.isCorrect = false;
          result.marksAwarded = effectiveMarking.incorrect;
        }
      } else if (parsed === null) {
        result.marksAwarded = effectiveMarking.unanswered;
      }
    }

    return result;
  },

  // Parse numeric response from user input
  _parseNumericResponse(value) {
    if (value === null || value === undefined || value === '') return null;

    // Handle string input
    const str = String(value).trim();

    // Remove common formatting
    const cleaned = str
      .replace(/,/g, '') // Remove commas
      .replace(/\s+/g, '') // Remove whitespace
      .replace(/[^0-9.\-eE]/g, ''); // Keep only numeric chars

    if (cleaned === '' || cleaned === '-' || cleaned === '.') return null;

    const num = parseFloat(cleaned);
    return isNaN(num) || !isFinite(num) ? null : num;
  },

  // Evaluate entire test attempt
  evaluateAttempt(test, questions, responses, markingProfile) {
    const results = [];
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;
    let totalMarks = 0;
    let maxPossibleMarks = 0;

    // Map questions by ID for quick lookup
    const questionMap = new Map(questions.map(q => [q.id, q]));

    for (const questionId of test.questionIds) {
      const question = questionMap.get(questionId);
      if (!question) continue;

      const response = responses[questionId] || {};
      const evaluation = this.evaluateResponse(question, response, markingProfile);

      results.push({
        questionId,
        ...evaluation
      });

      maxPossibleMarks += question.marks?.correct || 0;

      if (evaluation.isAttempted) {
        if (evaluation.isCorrect) {
          correctCount++;
        } else {
          incorrectCount++;
        }
        totalMarks += evaluation.marksAwarded;
      } else {
        unattemptedCount++;
        totalMarks += evaluation.marksAwarded; // Usually 0
      }
    }

    const attemptedCount = correctCount + incorrectCount;
    const accuracy = attemptedCount > 0 ? (correctCount / attemptedCount) * 100 : 0;
    const completion = test.questionIds.length > 0 ? (attemptedCount / test.questionIds.length) * 100 : 0;

    return {
      results,
      summary: {
        totalQuestions: test.questionIds.length,
        correctCount,
        incorrectCount,
        unattemptedCount,
        attemptedCount,
        score: totalMarks,
        maxPossibleMarks,
        accuracy: Math.round(accuracy * 100) / 100,
        completion: Math.round(completion * 100) / 100
      }
    };
  },

  // Generate question history entries from attempt
  generateHistoryEntries(attemptId, evaluation, test, questions, responses, visitedQuestions, markedQuestions, questionTimes) {
    const entries = [];
    const questionMap = new Map(questions.map(q => [q.id, q]));

    for (const result of evaluation.results) {
      const question = questionMap.get(result.questionId);
      if (!question) continue;

      const response = responses[result.questionId] || {};
      const visited = visitedQuestions.includes(result.questionId);
      const marked = markedQuestions.includes(result.questionId);
      const timeSpent = questionTimes[result.questionId] || 0;

      entries.push({
        id: Schema.generateId('HIST'),
        questionId: result.questionId,
        attemptId,
        answeredAt: Date.now(),
        selectedOptionIds: result.selectedOptionIds || [],
        numericResponse: result.numericResponse,
        isCorrect: result.isCorrect,
        isAttempted: result.isAttempted,
        wasMarkedForReview: marked,
        wasVisited: visited,
        timeSpentMs: timeSpent,
        marksAwarded: result.marksAwarded,
        questionSnapshot: {
          type: question.type,
          difficulty: question.difficulty,
          chapter: question.chapter,
          subject: question.subject,
          correctOptionIds: question.correctOptionIds,
          numericalAnswer: question.numericalAnswer,
          marks: question.marks
        }
      });
    }

    return entries;
  },

  // Calculate chapter-wise performance
  calculateChapterPerformance(evaluation, questions) {
    const questionMap = new Map(questions.map(q => [q.id, q]));
    const chapters = {};

    for (const result of evaluation.results) {
      const question = questionMap.get(result.questionId);
      if (!question) continue;

      const chapter = question.chapter;
      if (!chapters[chapter]) {
        chapters[chapter] = {
          chapter,
          subject: question.subject,
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          marks: 0,
          maxMarks: 0
        };
      }

      const ch = chapters[chapter];
      ch.total++;
      ch.maxMarks += question.marks?.correct || 0;

      if (result.isAttempted) {
        ch.attempted++;
        if (result.isCorrect) {
          ch.correct++;
        } else {
          ch.incorrect++;
        }
        ch.marks += result.marksAwarded;
      } else {
        ch.unattempted++;
      }
    }

    // Calculate percentages
    for (const ch of Object.values(chapters)) {
      ch.accuracy = ch.attempted > 0 ? Math.round((ch.correct / ch.attempted) * 10000) / 100 : 0;
      ch.completion = ch.total > 0 ? Math.round((ch.attempted / ch.total) * 10000) / 100 : 0;
      ch.marksPercentage = ch.maxMarks > 0 ? Math.round((ch.marks / ch.maxMarks) * 10000) / 100 : 0;
    }

    return Object.values(chapters).sort((a, b) => b.total - a.total);
  },

  // Calculate difficulty-wise performance
  calculateDifficultyPerformance(evaluation, questions) {
    const questionMap = new Map(questions.map(q => [q.id, q]));
    const difficulties = { Easy: {}, Medium: {}, Hard: {} };

    // Initialize
    for (const diff of Object.keys(difficulties)) {
      difficulties[diff] = {
        difficulty: diff,
        total: 0,
        attempted: 0,
        correct: 0,
        incorrect: 0,
        unattempted: 0,
        marks: 0,
        maxMarks: 0
      };
    }

    for (const result of evaluation.results) {
      const question = questionMap.get(result.questionId);
      if (!question) continue;

      const diff = question.difficulty;
      if (!difficulties[diff]) continue;

      const d = difficulties[diff];
      d.total++;
      d.maxMarks += question.marks?.correct || 0;

      if (result.isAttempted) {
        d.attempted++;
        if (result.isCorrect) d.correct++;
        else d.incorrect++;
        d.marks += result.marksAwarded;
      } else {
        d.unattempted++;
      }
    }

    // Calculate percentages
    for (const d of Object.values(difficulties)) {
      d.accuracy = d.attempted > 0 ? Math.round((d.correct / d.attempted) * 10000) / 100 : 0;
      d.completion = d.total > 0 ? Math.round((d.attempted / d.total) * 10000) / 100 : 0;
      d.marksPercentage = d.maxMarks > 0 ? Math.round((d.marks / d.maxMarks) * 10000) / 100 : 0;
    }

    return Object.values(difficulties).filter(d => d.total > 0);
  },

  // Calculate question-type performance
  calculateTypePerformance(evaluation, questions) {
    const questionMap = new Map(questions.map(q => [q.id, q]));
    const types = {};

    for (const result of evaluation.results) {
      const question = questionMap.get(result.questionId);
      if (!question) continue;

      const type = question.type;
      if (!types[type]) {
        types[type] = {
          type,
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          marks: 0,
          maxMarks: 0
        };
      }

      const t = types[type];
      t.total++;
      t.maxMarks += question.marks?.correct || 0;

      if (result.isAttempted) {
        t.attempted++;
        if (result.isCorrect) t.correct++;
        else t.incorrect++;
        t.marks += result.marksAwarded;
      } else {
        t.unattempted++;
      }
    }

    for (const t of Object.values(types)) {
      t.accuracy = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 10000) / 100 : 0;
      t.completion = t.total > 0 ? Math.round((t.attempted / t.total) * 10000) / 100 : 0;
    }

    return Object.values(types);
  },

  // Calculate overall analytics from multiple attempts
  calculateOverallAnalytics(attempts, allQuestions) {
    const questionMap = new Map(allQuestions.map(q => [q.id, q]));

    let totalTests = attempts.length;
    let totalQuestionsAttempted = 0;
    let totalCorrect = 0;
    let totalIncorrect = 0;
    let totalUnattempted = 0;
    let totalMarks = 0;
    let totalMaxMarks = 0;
    let totalTimeMs = 0;

    const subjectStats = {};
    const chapterStats = {};
    const difficultyStats = { Easy: { correct: 0, total: 0 }, Medium: { correct: 0, total: 0 }, Hard: { correct: 0, total: 0 } };
    const recentTests = [];

    for (const attempt of attempts) {
      if (attempt.status !== 'submitted' && attempt.status !== 'timed_out') continue;

      totalQuestionsAttempted += attempt.correctCount + attempt.incorrectCount;
      totalCorrect += attempt.correctCount;
      totalIncorrect += attempt.incorrectCount;
      totalUnattempted += attempt.unattemptedCount;
      totalMarks += attempt.score || 0;
      totalMaxMarks += attempt.maxPossibleMarks || 0;
      totalTimeMs += attempt.durationMs || 0;

      recentTests.push({
        id: attempt.id,
        testId: attempt.testId,
        date: attempt.submittedAt || attempt.startedAt,
        score: attempt.score,
        maxMarks: attempt.maxPossibleMarks,
        accuracy: attempt.accuracy,
        durationMinutes: Math.round((attempt.durationMs || 0) / 60000)
      });

      // Process question history for this attempt
      // This would need to be fetched separately in real implementation
    }

    // Sort recent tests by date descending
    recentTests.sort((a, b) => b.date - a.date);

    const overallAccuracy = (totalCorrect + totalIncorrect) > 0
      ? Math.round((totalCorrect / (totalCorrect + totalIncorrect)) * 10000) / 100
      : 0;

    const avgTimePerQuestion = totalQuestionsAttempted > 0
      ? Math.round(totalTimeMs / totalQuestionsAttempted)
      : 0;

    return {
      summary: {
        totalTests,
        totalQuestionsAttempted,
        totalCorrect,
        totalIncorrect,
        totalUnattempted,
        overallAccuracy,
        totalMarks,
        totalMaxMarks,
        avgTimePerQuestion,
        marksPercentage: totalMaxMarks > 0 ? Math.round((totalMarks / totalMaxMarks) * 10000) / 100 : 0
      },
      recentTests: recentTests.slice(0, 20),
      subjectStats,
      chapterStats,
      difficultyStats
    };
  },

  // Get correctness status label
  getStatusLabel(result) {
    if (!result.isAttempted) return { label: 'Unattempted', class: 'unattempted' };
    if (result.isCorrect) return { label: 'Correct', class: 'correct' };
    return { label: 'Incorrect', class: 'incorrect' };
  },

  // Format marks for display
  formatMarks(marks) {
    if (marks > 0) return `+${marks}`;
    return String(marks);
  }
};

window.Evaluator = Evaluator;// cache-bust v5: 1796642799887260200
