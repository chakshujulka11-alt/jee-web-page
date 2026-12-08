/**
 * JEE Practice Lab — Randomizer
 * Fisher-Yates shuffle, balanced selection, quota allocation
 */

const Randomizer = {
  // Fisher-Yates shuffle using crypto.getRandomValues for better randomness
  shuffle(array) {
    const arr = [...array]; // Don't mutate original
    const n = arr.length;

    // Use crypto.getRandomValues when available
    const getRandomInt = (max) => {
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const array = new Uint32Array(1);
        crypto.getRandomValues(array);
        return array[0] % max;
      }
      return Math.floor(Math.random() * max);
    };

    for (let i = n - 1; i > 0; i--) {
      const j = getRandomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }

    return arr;
  },

  // Shuffle array in place (mutates original)
  shuffleInPlace(array) {
    const n = array.length;
    const getRandomInt = (max) => {
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const arr = new Uint32Array(1);
        crypto.getRandomValues(arr);
        return arr[0] % max;
      }
      return Math.floor(Math.random() * max);
    };

    for (let i = n - 1; i > 0; i--) {
      const j = getRandomInt(i + 1);
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  },

  // Pick k unique random elements from array
  pickRandom(array, k) {
    if (k >= array.length) return [...array];
    const shuffled = this.shuffle(array);
    return shuffled.slice(0, k);
  },

  // Largest remainder allocation for quota distribution
  allocateQuotas(total, weights, maxPerCategory = null) {
    // weights: { category: weight } where weights sum to 1
    const categories = Object.keys(weights);
    const rawQuotas = {};
    let allocated = 0;

    // Calculate raw quotas
    for (const cat of categories) {
      const quota = Math.floor(total * weights[cat]);
      rawQuotas[cat] = maxPerCategory !== null ? Math.min(quota, maxPerCategory[cat] || quota) : quota;
      allocated += rawQuotas[cat];
    }

    // Distribute remainder using largest remainder method
    const remainders = {};
    for (const cat of categories) {
      const raw = total * weights[cat];
      remainders[cat] = raw - Math.floor(raw);
    }

    // Sort by remainder descending
    const sortedByRemainder = categories
      .map(cat => ({ cat, remainder: remainders[cat] }))
      .sort((a, b) => b.remainder - a.remainder);

    let remaining = total - allocated;
    for (const { cat } of sortedByRemainder) {
      if (remaining <= 0) break;
      const maxAllowed = maxPerCategory ? maxPerCategory[cat] : Infinity;
      if (rawQuotas[cat] < maxAllowed) {
        rawQuotas[cat]++;
        remaining--;
      }
    }

    return rawQuotas;
  },

  // Balanced chapter allocation
  allocateChapterQuotas(totalQuestions, chapters, questionsPerChapter) {
    // chapters: array of chapter names
    // questionsPerChapter: { chapter: availableCount }
    const chapterNames = [...chapters];
    const available = { ...questionsPerChapter };

    // Initial equal allocation
    const baseQuota = Math.floor(totalQuestions / chapterNames.length);
    let remaining = totalQuestions;
    const quotas = {};

    // First pass: give each chapter at least baseQuota (or available if less)
    for (const chapter of chapterNames) {
      const avail = available[chapter] || 0;
      quotas[chapter] = Math.min(baseQuota, avail);
      remaining -= quotas[chapter];
    }

    // Second pass: distribute remaining using largest remainder
    // Weight by available questions
    const totalAvailable = chapterNames.reduce((sum, c) => sum + (available[c] || 0), 0);
    if (totalAvailable > 0 && remaining > 0) {
      const weights = {};
      for (const chapter of chapterNames) {
        weights[chapter] = (available[chapter] || 0) / totalAvailable;
      }

      const extra = this.allocateQuotas(remaining, weights, available);
      for (const chapter of chapterNames) {
        quotas[chapter] += extra[chapter] || 0;
      }
    }

    // Third pass: if still remaining, give to chapters with spare capacity
    let stillRemaining = totalQuestions - Object.values(quotas).reduce((a, b) => a + b, 0);
    if (stillRemaining > 0) {
      // Sort by available capacity descending
      const sorted = chapterNames
        .map(c => ({ chapter: c, spare: (available[c] || 0) - quotas[c] }))
        .filter(x => x.spare > 0)
        .sort((a, b) => b.spare - a.spare);

      for (const { chapter, spare } of sorted) {
        if (stillRemaining <= 0) break;
        const give = Math.min(spare, stillRemaining);
        quotas[chapter] += give;
        stillRemaining -= give;
      }
    }

    // Ensure we don't exceed total
    let finalTotal = Object.values(quotas).reduce((a, b) => a + b, 0);
    if (finalTotal > totalQuestions) {
      // Reduce proportionally
      const excess = finalTotal - totalQuestions;
      const sorted = chapterNames
        .map(c => ({ chapter: c, quota: quotas[c] }))
        .sort((a, b) => b.quota - a.quota);

      for (const { chapter, quota } of sorted) {
        if (excess <= 0) break;
        const reduce = Math.min(quota, excess);
        quotas[chapter] -= reduce;
        excess -= reduce;
      }
    }

    return quotas;
  },

  // Balanced difficulty allocation within chapter
  allocateDifficultyQuotas(totalQuestions, difficulties, questionsByDifficulty) {
    // difficulties: array like ['Easy', 'Medium', 'Hard']
    // questionsByDifficulty: { difficulty: availableCount }
    const targets = { ...Schema.MIXED_DIFFICULTY_TARGETS };
    const available = { ...questionsByDifficulty };

    // Filter to only requested difficulties
    const requestedDifficulties = difficulties.filter(d => available[d] > 0);
    if (requestedDifficulties.length === 0) return {};

    // If only one difficulty requested, all go there
    if (requestedDifficulties.length === 1) {
      const d = requestedDifficulties[0];
      return { [d]: Math.min(totalQuestions, available[d]) };
    }

    // Normalize weights for requested difficulties
    const weightSum = requestedDifficulties.reduce((sum, d) => sum + targets[d], 0);
    const weights = {};
    for (const d of requestedDifficulties) {
      weights[d] = targets[d] / weightSum;
    }

    // Allocate with max constraints
    const maxPerDifficulty = {};
    for (const d of requestedDifficulties) {
      maxPerDifficulty[d] = available[d];
    }

    return this.allocateQuotas(totalQuestions, weights, maxPerDifficulty);
  },

  // Main test generation algorithm
  generateTest(config, eligibleQuestions) {
    // config: {
    //   sourceType, subject, selectedChapters, questionCount, difficulty,
    //   questionType, examTags, yearRange, includeAttempted, includeWrong,
    //   excludeMastered, avoidRecent, recentQuestionIds, shuffleQuestions
    // }
    // eligibleQuestions: array of question objects (already filtered)

    const result = {
      selectedQuestions: [],
      actualDistribution: {},
      chapterDistribution: {},
      difficultyDistribution: {},
      warnings: [],
      errors: []
    };

    // Deduplicate by ID
    const uniqueQuestions = [];
    const seenIds = new Set();
    for (const q of eligibleQuestions) {
      if (!seenIds.has(q.id)) {
        seenIds.add(q.id);
        uniqueQuestions.push(q);
      }
    }

    if (uniqueQuestions.length === 0) {
      result.errors.push('No eligible questions found');
      return result;
    }

    const requestedCount = config.questionCount;
    const availableCount = uniqueQuestions.length;

    if (availableCount < requestedCount) {
      result.warnings.push(`Only ${availableCount} eligible questions available; requested ${requestedCount}`);
      // Don't auto-reduce - let caller decide
      return result;
    }

    // Group by chapter
    const byChapter = {};
    for (const q of uniqueQuestions) {
      if (!byChapter[q.chapter]) byChapter[q.chapter] = [];
      byChapter[q.chapter].push(q);
    }

    // Determine chapter quotas
    let chapterQuotas = {};
    if (config.sourceType === 'chapter_selection' && config.selectedChapters.length > 0) {
      const questionsPerChapter = {};
      for (const ch of config.selectedChapters) {
        questionsPerChapter[ch] = (byChapter[ch] || []).length;
      }
      chapterQuotas = this.allocateChapterQuotas(requestedCount, config.selectedChapters, questionsPerChapter);
      result.chapterDistribution = { ...chapterQuotas };
    } else {
      // For other sources, treat as single pool
      chapterQuotas['__all__'] = requestedCount;
      result.chapterDistribution = { '__all__': requestedCount };
    }

    // Select questions per chapter
    const selectedQuestions = [];

    for (const [chapter, quota] of Object.entries(chapterQuotas)) {
      if (quota <= 0) continue;

      let chapterQuestions = chapter === '__all__' ? uniqueQuestions : (byChapter[chapter] || []);

      if (chapterQuestions.length === 0) {
        result.warnings.push(`Chapter "${chapter}" has no eligible questions`);
        continue;
      }

      if (chapterQuestions.length < quota) {
        result.warnings.push(`Chapter "${chapter}" has only ${chapterQuestions.length} questions; requested ${quota}`);
      }

      // Difficulty allocation within chapter
      const difficulties = config.difficulty === 'Mixed' ? ['Easy', 'Medium', 'Hard'] : [config.difficulty];
      const byDifficulty = {};
      for (const d of difficulties) {
        byDifficulty[d] = chapterQuestions.filter(q => q.difficulty === d);
      }

      const difficultyQuotas = this.allocateDifficultyQuotas(quota, difficulties, byDifficulty);
      result.difficultyDistribution[chapter] = { ...difficultyQuotas };

      // Select questions per difficulty
      for (const [diff, diffQuota] of Object.entries(difficultyQuotas)) {
        if (diffQuota <= 0) continue;

        const pool = byDifficulty[diff] || [];
        if (pool.length === 0) {
          result.warnings.push(`No ${diff} questions in chapter "${chapter}"`);
          continue;
        }

        const picked = this.pickRandom(pool, Math.min(diffQuota, pool.length));
        selectedQuestions.push(...picked);
      }
    }

    // Final shuffle to mix chapters
    if (config.shuffleQuestions !== false) {
      this.shuffleInPlace(selectedQuestions);
    }

    // Trim to exact count if we got more
    result.selectedQuestions = selectedQuestions.slice(0, requestedCount);

    // Calculate actual distributions
    const actualChapterDist = {};
    const actualDifficultyDist = { Easy: 0, Medium: 0, Hard: 0 };

    for (const q of result.selectedQuestions) {
      actualChapterDist[q.chapter] = (actualChapterDist[q.chapter] || 0) + 1;
      actualDifficultyDist[q.difficulty] = (actualDifficultyDist[q.difficulty] || 0) + 1;
    }

    result.actualDistribution = {
      byChapter: actualChapterDist,
      byDifficulty: actualDifficultyDist,
      total: result.selectedQuestions.length
    };

    // Safety net: if chapter/difficulty allocation yielded nothing but eligible
    // questions exist, fall back to drawing from the full eligible pool so a
    // test is never generated empty.
    if (result.selectedQuestions.length === 0 && uniqueQuestions.length > 0) {
      const picked = this.pickRandom(uniqueQuestions, Math.min(requestedCount, uniqueQuestions.length));
      result.selectedQuestions = picked;
      result.warnings.push('Fell back to full question pool for selection');
    }

    // Trim to exact count if we got more
    result.selectedQuestions = result.selectedQuestions.slice(0, requestedCount);

    // Mark success/failure explicitly
    result.success = result.selectedQuestions.length > 0;

    // Check for duplicates
    const finalIds = result.selectedQuestions.map(q => q.id);
    const uniqueFinal = new Set(finalIds);
    if (uniqueFinal.size !== finalIds.length) {
      result.errors.push('Duplicate question IDs in final selection');
    }

    // Verify chapter representation
    if (config.sourceType === 'chapter_selection') {
      for (const ch of config.selectedChapters) {
        if (!actualChapterDist[ch] || actualChapterDist[ch] === 0) {
          result.warnings.push(`Chapter "${ch}" not represented in final test`);
        }
      }
    }

    return result;
  },

  // Generate multiple tests and check for similarity
  generateMultipleTests(config, eligibleQuestions, count = 5) {
    const tests = [];
    const fingerprints = new Set();

    for (let i = 0; i < count; i++) {
      const result = this.generateTest(config, eligibleQuestions);
      if (result.errors.length > 0) break;

      // Create fingerprint (sorted IDs)
      const fp = result.selectedQuestions.map(q => q.id).sort().join(',');
      if (fingerprints.has(fp)) {
        // Duplicate test - reshuffle up to 5 times
        let attempts = 0;
        while (fingerprints.has(fp) && attempts < 5) {
          const retry = this.generateTest(config, eligibleQuestions);
          if (retry.errors.length === 0) {
            const newFp = retry.selectedQuestions.map(q => q.id).sort().join(',');
            if (!fingerprints.has(newFp)) {
              result.selectedQuestions = retry.selectedQuestions;
              result.actualDistribution = retry.actualDistribution;
              break;
            }
          }
          attempts++;
        }
      }
      fingerprints.add(fp);
      tests.push(result);
    }

    return tests;
  }
};

window.Randomizer = Randomizer;// cache-bust v5: 1796642799960984600
