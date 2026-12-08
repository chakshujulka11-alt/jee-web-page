/**
 * JEE Practice Lab — Filters
 * Question filtering logic for test generation and question bank
 */

const Filters = {
  // Default filter state
  getDefaultFilters() {
    return {
      subject: null,
      chapters: [],
      topics: [],
      difficulties: [],
      types: [],
      examTags: [],
      yearRange: { min: null, max: null },
      enabledOnly: true,
      includeAttempted: true,
      includeWrong: false,
      excludeMastered: false,
      avoidRecent: false,
      recentDays: 7,
      searchText: ''
    };
  },

  // Apply filters to question array
  applyFilters(questions, filters, recentQuestionIds = new Set()) {
    if (!questions || !questions.length) return [];

    return questions.filter(q => {
      // Enabled only
      if (filters.enabledOnly && q.enabled === false) return false;

      // Subject
      if (filters.subject && q.subject !== filters.subject) return false;

      // Chapters
      if (filters.chapters && filters.chapters.length > 0) {
        if (!filters.chapters.includes(q.chapter)) return false;
      }

      // Topics
      if (filters.topics && filters.topics.length > 0) {
        if (!filters.topics.includes(q.topic)) return false;
      }

      // Difficulties
      if (filters.difficulties && filters.difficulties.length > 0) {
        if (!filters.difficulties.includes(q.difficulty)) return false;
      }

      // Types
      if (filters.types && filters.types.length > 0) {
        if (!filters.types.includes(q.type)) return false;
      }

      // Exam tags
      if (filters.examTags && filters.examTags.length > 0) {
        const qTags = q.examTags || [];
        const hasTag = filters.examTags.some(tag => qTags.includes(tag));
        if (!hasTag) return false;
      }

      // Year range
      if (filters.yearRange) {
        const year = q.source?.year;
        if (year !== undefined && year !== null) {
          if (filters.yearRange.min !== null && year < filters.yearRange.min) return false;
          if (filters.yearRange.max !== null && year > filters.yearRange.max) return false;
        }
      }

      // Search text
      if (filters.searchText && filters.searchText.trim()) {
        const search = filters.searchText.toLowerCase().trim();
        const haystack = [
          q.id,
          q.questionText,
          q.solutionText,
          q.chapter,
          q.topic,
          q.subject
        ].filter(Boolean).join(' ').toLowerCase();
        if (!haystack.includes(search)) return false;
      }

      // Recent questions filter
      if (filters.avoidRecent && recentQuestionIds.has(q.id)) {
        return false;
      }

      return true;
    });
  },

  // Get filter options from questions
  getFilterOptions(questions) {
    const options = {
      subjects: new Set(),
      chapters: new Map(), // subject -> Set(chapters)
      topics: new Map(),   // chapter -> Set(topics)
      difficulties: new Set(),
      types: new Set(),
      examTags: new Set(),
      years: new Set()
    };

    for (const q of questions) {
      if (!q.enabled && q.enabled !== undefined) continue;

      options.subjects.add(q.subject);
      options.difficulties.add(q.difficulty);
      options.types.add(q.type);

      if (q.examTags) {
        for (const tag of q.examTags) options.examTags.add(tag);
      }

      if (q.source?.year) {
        options.years.add(q.source.year);
      }

      // Chapters by subject
      if (!options.chapters.has(q.subject)) options.chapters.set(q.subject, new Set());
      options.chapters.get(q.subject).add(q.chapter);

      // Topics by chapter
      const chapterKey = `${q.subject}|${q.chapter}`;
      if (!options.topics.has(chapterKey)) options.topics.set(chapterKey, new Set());
      options.topics.get(chapterKey).add(q.topic);
    }

    // Convert to sorted arrays
    return {
      subjects: Array.from(options.subjects).sort(),
      chapters: Object.fromEntries(
        Array.from(options.chapters.entries()).map(([sub, set]) => [sub, Array.from(set).sort()])
      ),
      topics: Object.fromEntries(
        Array.from(options.topics.entries()).map(([key, set]) => [key, Array.from(set).sort()])
      ),
      difficulties: Array.from(options.difficulties).sort((a, b) => {
        const order = { Easy: 0, Medium: 1, Hard: 2 };
        return (order[a] || 99) - (order[b] || 99);
      }),
      types: Array.from(options.types).sort(),
      examTags: Array.from(options.examTags).sort(),
      years: Array.from(options.years).sort((a, b) => b - a) // Descending
    };
  },

  // Count questions by chapter for given filters
  getChapterCounts(questions, filters, recentQuestionIds = new Set()) {
    const filtered = this.applyFilters(questions, filters, recentQuestionIds);
    const counts = {};

    for (const q of filtered) {
      counts[q.chapter] = (counts[q.chapter] || 0) + 1;
    }

    return counts;
  },

  // Count questions by difficulty
  getDifficultyCounts(questions, filters, recentQuestionIds = new Set()) {
    const filtered = this.applyFilters(questions, filters, recentQuestionIds);
    const counts = { Easy: 0, Medium: 0, Hard: 0 };

    for (const q of filtered) {
      if (counts.hasOwnProperty(q.difficulty)) {
        counts[q.difficulty]++;
      }
    }

    return counts;
  },

  // Count questions by type
  getTypeCounts(questions, filters, recentQuestionIds = new Set()) {
    const filtered = this.applyFilters(questions, filters, recentQuestionIds);
    const counts = {};

    for (const q of filtered) {
      counts[q.type] = (counts[q.type] || 0) + 1;
    }

    return counts;
  },

  // Get availability summary for test generator
  getAvailabilitySummary(questions, config, recentQuestionIds = new Set()) {
    // Build filters from config
    const filters = {
      subject: config.subject,
      chapters: config.selectedChapters || [],
      difficulties: config.difficulty === 'Mixed' ? ['Easy', 'Medium', 'Hard'] : [config.difficulty],
      types: config.questionType === 'All' ? [] : [config.questionType],
      examTags: config.examTags || [],
      yearRange: config.yearRange || { min: null, max: null },
      enabledOnly: true,
      includeAttempted: config.includeAttempted !== false,
      includeWrong: config.includeWrong === true,
      excludeMastered: config.excludeMastered === true,
      avoidRecent: config.avoidRecent === true,
      recentDays: config.recentDays || 7,
      searchText: ''
    };

    const filtered = this.applyFilters(questions, filters, recentQuestionIds);
    const totalEligible = filtered.length;

    const chapterCounts = this.getChapterCounts(questions, filters, recentQuestionIds);
    const difficultyCounts = this.getDifficultyCounts(questions, filters, recentQuestionIds);
    const typeCounts = this.getTypeCounts(questions, filters, recentQuestionIds);

    // Check chapter representation
    const chapterRepresentation = {};
    for (const ch of (config.selectedChapters || [])) {
      chapterRepresentation[ch] = chapterCounts[ch] || 0;
    }

    return {
      totalEligible,
      requestedCount: config.questionCount,
      chapterCounts,
      difficultyCounts,
      typeCounts,
      chapterRepresentation,
      canGenerate: totalEligible >= config.questionCount,
      warnings: this._getWarnings(config, totalEligible, chapterRepresentation)
    };
  },

  _getWarnings(config, totalEligible, chapterRepresentation) {
    const warnings = [];

    if (totalEligible < config.questionCount) {
      warnings.push({
        type: 'insufficient_questions',
        message: `Only ${totalEligible} eligible questions available; requested ${config.questionCount}`
      });
    }

    if (config.sourceType === 'chapter_selection') {
      for (const [chapter, count] of Object.entries(chapterRepresentation)) {
        if (count === 0) {
          warnings.push({
            type: 'empty_chapter',
            message: `Chapter "${chapter}" has no eligible questions`
          });
        }
      }

      // Check if we can represent all chapters
      const chaptersWithQuestions = Object.values(chapterRepresentation).filter(c => c > 0).length;
      if (chaptersWithQuestions < config.selectedChapters.length) {
        warnings.push({
          type: 'incomplete_chapter_coverage',
          message: `Only ${chaptersWithQuestions} of ${config.selectedChapters.length} selected chapters have questions`
        });
      }
    }

    // Difficulty warnings for Mixed
    if (config.difficulty === 'Mixed') {
      // This would need difficulty counts from the availability
      // The caller should add these based on difficultyCounts
    }

    return warnings;
  },

  // Validate filter combination
  validateFilters(filters, questions) {
    const errors = [];
    const warnings = [];

    // Check if any filter combination yields zero results
    const filtered = this.applyFilters(questions, filters, new Set());
    if (filtered.length === 0) {
      errors.push('Filter combination yields no questions');
    }

    // Check for contradictory filters
    if (filters.difficulties && filters.difficulties.length > 0) {
      const availableDifficulties = new Set(questions.map(q => q.difficulty));
      const invalid = filters.difficulties.filter(d => !availableDifficulties.has(d));
      if (invalid.length > 0) {
        warnings.push(`Difficulties not in database: ${invalid.join(', ')}`);
      }
    }

    if (filters.chapters && filters.chapters.length > 0) {
      const availableChapters = new Set(questions.map(q => q.chapter));
      const invalid = filters.chapters.filter(c => !availableChapters.has(c));
      if (invalid.length > 0) {
        warnings.push(`Chapters not in database: ${invalid.join(', ')}`);
      }
    }

    return { valid: errors.length === 0, errors, warnings };
  },

  // Get unique values for a field
  getUniqueValues(questions, field) {
    const values = new Set();
    for (const q of questions) {
      if (q[field] !== undefined && q[field] !== null) {
        if (Array.isArray(q[field])) {
          for (const v of q[field]) values.add(v);
        } else {
          values.add(q[field]);
        }
      }
    }
    return Array.from(values).sort();
  },

  // Filter for revision pools
  getRevisionPoolFilters(pool) {
    const baseFilters = this.getDefaultFilters();
    baseFilters.enabledOnly = true;

    switch (pool) {
      case 'wrong':
        // Questions with recent wrong attempts - handled by revision queue
        break;
      case 'due':
        // Questions due for revision - handled by revision queue
        break;
      case 'correct_once':
        // Questions answered correctly exactly once
        break;
      case 'correct':
        // Questions answered correctly at least once
        break;
      case 'mastered':
        // Mastered questions
        break;
      case 'unattempted':
        // Never attempted
        break;
      case 'marked':
        // Marked for review
        break;
    }

    return baseFilters;
  }
};

window.Filters = Filters;// cache-bust v5: 1796642800059070300
