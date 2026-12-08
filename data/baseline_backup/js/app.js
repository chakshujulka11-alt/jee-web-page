/**
 * JEE Practice Lab — Application Entry Point
 * Ties together all modules: routing, screens, exam engine, data layer
 */

const App = {
  // Application state
  state: {
    questions: [],
    sets: [],
    tests: [],
    attempts: [],
    activeAttempt: null,
    settings: Schema.DEFAULT_SETTINGS,
    currentTest: null,
    examEngine: null,
    initialized: false
  },

  // Initialize application
  async init() {
    try {
      // Initialize database
      await Database.init();

      // Load seed data from seed script
      DataSeed.loadSeedData();

      // Seed question bank on first launch
      await DataSeed.seedIfEmpty();

      // Load settings
      await this._loadSettings();

      // Check for active attempts on startup
      await this._checkActiveAttempts();

      // Load question counts for dashboard
      await this._refreshData();

      // Setup router
      this._setupRouter();

      // Handle keyboard shortcuts
      this._setupKeyboardShortcuts();

      // Handle visibility change for timer
      this._setupVisibilityHandling();

      // Handle beforeunload for active test
      this._setupBeforeUnload();

      this.state.initialized = true;
      console.log('JEE Practice Lab initialized');

    } catch (error) {
      console.error('Failed to initialize app:', error);
      const main = document.getElementById('mainContent');
      UI.renderErrorState(
        main,
        'Application failed to initialize. IndexedDB may be blocked or unavailable.',
        'Retry',
        () => location.reload()
      );
    }
  },

  // Load settings from database
  async _loadSettings() {
    const settings = await Database.getAllSettings();
    if (settings && Object.keys(settings).length > 0) {
      // Merge with defaults
      this.state.settings = { ...Schema.DEFAULT_SETTINGS, ...settings };
    } else {
      // Save defaults
      for (const [key, value] of Object.entries(Schema.DEFAULT_SETTINGS)) {
        await Database.putSetting(key, value);
      }
    }
  },

  // Check for active attempts on startup
  async _checkActiveAttempts() {
    const active = await Database.getActiveAttempt();
    if (active) {
      if (Array.isArray(active)) {
        // Multiple active attempts - show recovery screen
        this.state.activeAttempt = active;
        this._showActiveAttemptRecovery(active);
      } else if (active.status === 'active') {
        const now = Date.now();
        if (now < active.deadlineAt) {
          // Active test still running - show resume indicator
          this.state.activeAttempt = active;
          UI.showToast('Active test detected — use Resume to continue', 'warning', 5000);
        } else {
          // Deadline passed - finalize as timed out
          await this._finalizeTimedOut(active);
        }
      }
    }
  },

  // Show active attempt recovery screen
  _showActiveAttemptRecovery(attempts) {
    const main = document.getElementById('mainContent');
    const rows = attempts.map(a => {
      const test = this.state.tests.find(t => t.id === a.testId) || {};
      return `
        <tr>
          <td>${test.name || 'Unknown Test'}</td>
          <td>${this.formatDate(a.startedAt)}</td>
          <td>${Timer.getRemainingFormatted() || '00:00'}</td>
          <td>${a.responses ? Object.keys(a.responses).length : 0} answers saved</td>
          <td>
            <button class="btn btn-primary btn-sm" data-action="resume" data-attempt-id="${a.id}">Resume</button>
            <button class="btn btn-secondary btn-sm" data-action="abandon" data-attempt-id="${a.id}">Abandon</button>
          </td>
        </tr>
      `;
    }).join('');

    main.innerHTML = `
      <div class="panel">
        <div class="panel-header">
          <h2>Active Test Recovery</h2>
        </div>
        <p>One or more active tests were found. You can resume them or abandon them.</p>
        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr>
                <th>Test</th>
                <td>Started</th>
                <th>Remaining</th>
                <th>Answers Saved</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>
    `;

    // Add event listeners
    document.querySelectorAll('[data-action="resume"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const attemptId = btn.dataset.attemptId;
        const attempt = attempts.find(a => a.id === attemptId);
        if (attempt) this.startExam(attempt.testId, attempt);
      });
    });

    document.querySelectorAll('[data-action="abandon"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const attemptId = btn.dataset.attemptId;
        UI.confirm('Abandon Test', 'Are you sure you want to abandon this test? This cannot be undone.', () => {
          const attempt = attempts.find(a => a.id === attemptId);
          attempt.status = 'abandoned';
          attempt.submittedAt = Date.now();
          Database.putAttempt(attempt).then(() => {
            UI.showToast('Test abandoned', 'warning');
            this._refreshData();
            Router.navigate('#dashboard');
          });
        });
      });
    });
  },

  // Finalize timed out attempt
  async _finalizeTimedOut(attempt) {
    attempt.status = 'timed_out';
    attempt.submittedAt = Date.now();

    // Evaluate
    const test = await Database.getTest(attempt.testId);
    if (test) {
      const questions = await Database.getQuestions(test.questionIds);
      const responses = attempt.responses || {};
      const markingProfile = test.markingProfile || Schema.DEFAULT_SETTINGS.markingProfiles.custom;
      const evaluation = Evaluator.evaluateAttempt(test, questions, responses, markingProfile);

      attempt.score = evaluation.summary.score;
      attempt.correctCount = evaluation.summary.correctCount;
      attempt.incorrectCount = evaluation.summary.incorrectCount;
      attempt.unattemptedCount = evaluation.summary.unattemptedCount;
      attempt.accuracy = evaluation.summary.accuracy;
      attempt.maxPossibleMarks = evaluation.summary.maxPossibleMarks;

      // Save history
      const historyEntries = Evaluator.generateHistoryEntries(
        attempt.id, evaluation, test, questions, responses,
        attempt.visitedQuestionIds || [], attempt.markedForReviewIds || [], attempt.questionTimeMs || {}
      );
      for (const entry of historyEntries) {
        await Database.putQuestionHistory(entry);
      }

      // Process revision
      Revision.processAttempt(attempt.id, evaluation, questions);
    }

    await Database.putAttempt(attempt);
    UI.showToast('Test auto-submitted due to timeout', 'warning', 5000);
  },

  // Refresh data from database
  async _refreshData() {
    const [questions, sets, tests, attempts] = await Promise.all([
      Database.getAllQuestions(),
      Database.getAllSets(),
      Database.getAllTests(),
      Database.getAllAttempts()
    ]);

    this.state.questions = questions;
    this.state.sets = sets;
    this.state.tests = tests;
    this.state.attempts = attempts;
  },

  // Setup router with all routes
  _setupRouter() {
    // Dashboard
    Router.add('#dashboard', (params, path) => this._renderDashboard());
    Router.add('#', (params, path) => this._renderDashboard());

    // Subjects
    Router.add('#subjects', (params, path) => this._renderSubjects());

    // Subject detail
    Router.add('#subject/:subject', (params, path) => this._renderSubjectDetail(params.subject));

    // JEE Practice
    Router.add('#jee-practice', (params, path) => this._renderExamMode('jee'));

    // NEET Practice
    Router.add('#neet-practice', (params, path) => this._renderExamMode('neet'));

    // Custom Test
    Router.add('#custom-test', (params, path) => this._renderCustomTest());

    // Question Bank
    Router.add('#question-bank', (params, path) => this._renderQuestionBank());

    // My Sets
    Router.add('#my-sets', (params, path) => this._renderMySets());

    // Revision
    Router.add('#revision', (params, path) => this._renderRevision());

    // Analytics
    Router.add('#analytics', (params, path) => this._renderAnalytics());

    // Settings
    Router.add('#settings', (params, path) => this._renderSettings());

    // Exam
    Router.add('#exam', (params, path) => {
      const testId = this.currentTest?.id;
      if (testId) {
        this._renderExam(testId);
      } else {
        Router.navigate('#dashboard');
      }
    });

    Router.start();
  },

  // Setup keyboard shortcuts
  _setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      // Only handle shortcuts when not in an input
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;

      if (e.key === 'Escape') {
        // Close any open dialog
        const dialog = document.querySelector('.dialog-overlay');
        if (dialog) {
          dialog.querySelector('.dialog-close')?.click();
        }
      }
    });
  },

  // Setup visibility change handling for timer
  _setupVisibilityHandling() {
    document.addEventListener('visibilitychange', () => {
      if (this.state.activeAttempt && document.hidden) {
        // Tab hidden - save current state
        this.state.examEngine?.saveState();
      } else if (this.state.activeAttempt && !document.hidden) {
        // Tab visible - recalculate timer from deadline
        this.state.examEngine?.updateTimer();
      }
    });

    window.addEventListener('focus', () => {
      if (this.state.activeAttempt) {
        this.state.examEngine?.updateTimer();
      }
    });
  },

  // Setup beforeunload handler
  _setupBeforeUnload() {
    window.addEventListener('beforeunload', (e) => {
      if (this.state.activeAttempt) {
        e.preventDefault();
        e.returnValue = '';
      }
    });
  },

  // Format date
  formatDate(timestamp) {
    return UI.formatDate(timestamp);
  },

  // ==================== SCREEN RENDERING ====================

  // Render Dashboard
  _renderDashboard() {
    const main = document.getElementById('mainContent');

    // Calculate metrics
    const enabledQuestions = this.state.questions.filter(q => q.enabled !== false);
    const completedAttempts = this.state.attempts.filter(a => ['submitted', 'timed_out'].includes(a.status));
    let totalCorrect = 0;
    let totalAttempted = 0;

    for (const a of completedAttempts) {
      totalCorrect += a.correctCount || 0;
      totalAttempted += (a.correctCount || 0) + (a.incorrectCount || 0);
    }

    const accuracy = totalAttempted > 0 ? (totalCorrect / totalAttempted) * 100 : 0;

    // Check active attempt
    const activeAttempt = this.state.activeAttempt;

    const activeTestHTML = activeAttempt && !Array.isArray(activeAttempt) && activeAttempt.deadlineAt > Date.now()
      ? `
      <div class="panel">
        <div class="panel-header">
          <h3>Active Test</h3>
        </div>
        <p>${activeAttempt.testId ? this.state.tests.find(t => t.id === activeAttempt.testId)?.name || 'Test' : 'Test'}</p>
        <p>Remaining: <span id="activeTimerRemaining" style="font-family: monospace; font-weight: 600;">--:--</span></p>
        <button class="btn btn-primary" id="resumeActiveTest">Resume Test</button>
      </div>
      `
      : '';

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Dashboard</h1>
        </div>
        <p class="page-subtitle">Your practice overview</p>
      </div>

      ${activeTestHTML}

      <div class="content-grid content-grid-4">
        ${UI.renderMetricCard('Questions in Bank', enabledQuestions.length, 'Imported questions')}
        ${UI.renderMetricCard('Tests Completed', completedAttempts.length, 'Submitted attempts')}
        ${UI.renderMetricCard('Attempt Accuracy', totalAttempted > 0 ? accuracy.toFixed(1) + '%' : '—', totalAttempted > 0 ? 'Correct ÷ Attempted' : 'No attempts yet')}
        ${UI.renderMetricCard('Due for Revision', this.state.attempts.length, 'Questions needing review')}
      </div>

      <div class="content-grid">
        <div class="panel" style="grid-column: span 2;">
          <div class="panel-header">
            <h3>Recent Tests</h3>
          </div>
          <div class="table-wrapper" id="recentTestsContainer">
            <!-- Recent tests will be rendered here -->
          </div>
        </div>
        <div class="panel">
          <div class="panel-header">
            <h3>Subject Progress</h3>
          </div>
          <div id="subjectProgressContainer">
            <!-- Subject progress will be rendered here -->
          </div>
        </div>
      </div>

      <div class="content-grid">
        <div class="panel">
          <div class="panel-header">
            <h3>Quick Actions</h3>
          </div>
          <div style="display: grid; gap: var(--space-3);">
            <button class="btn btn-primary btn-lg" id="actionCreateTest">Create Custom Test</button>
            <button class="btn btn-secondary btn-lg" id="actionPracticeWrong">Practice Wrong Questions</button>
            <button class="btn btn-secondary btn-lg" id="actionBrowseBank">Browse Question Bank</button>
            <button class="btn btn-secondary btn-lg" id="actionImportQuestions">Import Questions</button>
            <button class="btn btn-secondary btn-lg" id="actionViewAnalytics">View Analytics</button>
          </div>
        </div>
        <div class="panel">
          <div class="panel-header">
            <h3>Weak Chapters</h3>
          </div>
          <div id="weakChaptersContainer">
            <!-- Weak chapters will be rendered here -->
          </div>
        </div>
      </div>
    `;

    // Wire up quick actions
    document.getElementById('actionCreateTest')?.addEventListener('click', () => Router.navigate('#custom-test'));
    document.getElementById('actionPracticeWrong')?.addEventListener('click', () => {
      // Navigate to custom test with wrong pool source
      TestGenerator.state.sourceType = 'wrong_pool';
      Router.navigate('#custom-test');
    });
    document.getElementById('actionBrowseBank')?.addEventListener('click', () => Router.navigate('#question-bank'));
    document.getElementById('actionImportQuestions')?.addEventListener('click', () => {
      // Show import dialog
      this._showImportDialog();
    });
    document.getElementById('actionViewAnalytics')?.addEventListener('click', () => Router.navigate('#analytics'));
    document.getElementById('resumeActiveTest')?.addEventListener('click', () => {
      if (activeAttempt) {
        this.startExam(activeAttempt.testId, activeAttempt);
      }
    });

    // Render recent tests
    this._renderRecentTests();
    this._renderSubjectProgress();
    this._renderWeakChapters();

    // Start active timer display if applicable
    if (activeAttempt && activeAttempt.deadlineAt > Date.now()) {
      this._updateActiveTimer(activeAttempt);
    }
  },

  // Update active test timer display
  _updateActiveTimer(attempt) {
    const timerEl = document.getElementById('activeTimerRemaining');
    if (!timerEl) return;

    const update = () => {
      const remaining = attempt.deadlineAt - Date.now();
      if (remaining <= 0) {
        timerEl.textContent = '00:00';
        return;
      }
      const totalSeconds = Math.ceil(remaining / 1000);
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    };

    update();
    const interval = setInterval(update, 1000);
    setTimeout(() => clearInterval(interval), 300000); // Stop after 5 min
  },

  // Render recent tests
  async _renderRecentTests() {
    const container = document.getElementById('recentTestsContainer');
    if (!container) return;

    const recent = this.state.attempts
      .filter(a => ['submitted', 'timed_out'].includes(a.status))
      .sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0))
      .slice(0, 5);

    if (recent.length === 0) {
      container.innerHTML = UI.renderEmptyState ? '' : '<div class="empty-state"><p>No recent tests</p></div>';
      container.innerHTML = `
        <div class="empty-state" style="padding: var(--space-4);">
          <p style="color: var(--text-muted);">No completed tests yet. Create your first test to see results here.</p>
        </div>
      `;
      return;
    }

    const rows = recent.map(a => {
      const test = this.state.tests.find(t => t.id === a.testId) || {};
      return `
        <tr data-attempt-id="${a.id}">
          <td><a href="#exam" class="nav-text" style="color: var(--text);">${test.name || 'Unknown Test'}</a></td>
          <td>${test.subject || '—'}</td>
          <td>${this.formatDate(a.submittedAt || a.startedAt)}</td>
          <td><span class="test-stat-value">${a.score || 0}/${a.maxPossibleMarks || 0}</span></td>
          <td><span class="test-stat-value ${(a.accuracy || 0) >= 70 ? 'correct' : (a.accuracy || 0) >= 40 ? 'warning' : 'danger'}">${a.accuracy || 0}%</span></td>
          <td>${UI.getStatusBadge(a.status)}</td>
        </tr>
      `;
    }).join('');

    container.innerHTML = `
      <table class="table">
        <thead>
          <tr><th>Test</th><th>Subject</th><th>Date</th><th>Score</th><th>Accuracy</th><th>Status</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    `;

    // Wire up row clicks — resume/review the attempt
    document.querySelectorAll('#recentTestsContainer a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const row = link.closest('tr');
        const attemptId = row?.dataset?.attemptId;
        const attempt = this.state.attempts.find(a => a.id === attemptId);
        if (attempt) {
          this.startExam(attempt.testId, attempt);
        }
      });
    });
  },

  // Render subject progress
  async _renderSubjectProgress() {
    const container = document.getElementById('subjectProgressContainer');
    if (!container) return;

    const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];
    const rows = await Promise.all(subjects.map(async (sub) => {
      const subQuestions = this.state.questions.filter(q => q.subject === sub && q.enabled !== false);
      const subAttempts = this.state.attempts.filter(a => {
        const test = this.state.tests.find(t => t.id === a.testId);
        return test && test.subject === sub && ['submitted', 'timed_out'].includes(a.status);
      });

      let correct = 0, attempted = 0;
      for (const a of subAttempts) {
        correct += a.correctCount || 0;
        attempted += (a.correctCount || 0) + (a.incorrectCount || 0);
      }

      const accuracy = attempted > 0 ? (correct / attempted) * 100 : 0;

      return `
        <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-2) 0; border-bottom: 1px solid var(--border);">
          <div>
            <div style="font-weight: 500;">${sub}</div>
            <div style="font-size: var(--text-xs); color: var(--text-muted);">${subQuestions.length} questions</div>
          </div>
          <div style="text-align: right;">
            <div style="font-weight: 600;">${attempted > 0 ? accuracy.toFixed(1) + '%' : '—'}</div>
            <div style="font-size: var(--text-xs); color: var(--text-muted);">${attempted} attempted</div>
          </div>
        </div>
      `;
    }));

    container.innerHTML = rows.join('') || '<p style="color: var(--text-muted);">No data yet</p>';
  },

  // Render weak chapters
  async _renderWeakChapters() {
    const container = document.getElementById('weakChaptersContainer');
    if (!container) return;

    const weak = await Analytics.getWeakChapters({}, 3);
    if (weak.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted);">No weak chapters identified yet</p>';
      return;
    }

    const rows = weak.map(ch => `
      <div style="display: flex; justify-content: space-between; align-items: center; padding: var(--space-2) 0; border-bottom: 1px solid var(--border);">
        <div>
          <div style="font-weight: 500;">${this._escapeHtml(ch.chapter)}</div>
          <div style="font-size: var(--text-xs); color: var(--text-muted);">${ch.subject}</div>
        </div>
        <div style="text-align: right;">
          <div style="font-weight: 600; color: var(--danger);">${ch.accuracy}%</div>
          <div style="font-size: var(--text-xs); color: var(--text-muted);">${ch.attempted} attempted</div>
        </div>
      </div>
    `).join('');

    container.innerHTML = rows;
  },

  // Render Subjects screen (subject dashboard)
  _renderSubjects() {
    const main = document.getElementById('mainContent');
    const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology'];

    const subjectBlocks = subjects.map(sub => {
      const subQuestions = this.state.questions.filter(q => q.subject === sub && q.enabled !== false);
      const chapterCounts = {};
      for (const q of subQuestions) {
        chapterCounts[q.chapter] = (chapterCounts[q.chapter] || 0) + 1;
      }
      const chapters = Object.entries(chapterCounts).map(([chapter, count]) => ({ chapter, count })).sort((a, b) => b.count - a.count);

      const attempted = 0;
      const accuracy = 0;

      return `
        <div class="subject-dashboard-card" data-subject="${sub}">
          <div class="subject-dashboard-header">
            <div class="subject-dashboard-icon ${sub.toLowerCase()}"></div>
            <div>
              <div class="subject-dashboard-name">${sub}</div>
              <div class="subject-dashboard-meta">${subQuestions.length} questions • ${Object.keys(chapterCounts).length} chapters</div>
            </div>
          </div>
          <div class="subject-dashboard-stats">
            <div class="subject-dashboard-stat">
              <div class="subject-dashboard-stat-value">${subQuestions.length}</div>
              <div class="subject-dashboard-stat-label">Questions</div>
            </div>
            <div class="subject-dashboard-stat">
              <div class="subject-dashboard-stat-value">${attempted}</div>
              <div class="subject-dashboard-stat-label">Attempted</div>
            </div>
            <div class="subject-dashboard-stat">
              <div class="subject-dashboard-stat-value">${accuracy}%</div>
              <div class="subject-dashboard-stat-label">Accuracy</div>
            </div>
          </div>
          <div class="subject-dashboard-chapters">
            <div class="subject-dashboard-chapter-title">Chapters</div>
            <div class="subject-dashboard-chapter-list">
              ${chapters.map(ch => `
                <button class="subject-dashboard-chapter-item" data-subject="${sub}" data-chapter="${this._escapeHtml(ch.chapter)}">
                  <span class="subject-dashboard-chapter-name">${this._escapeHtml(ch.chapter)}</span>
                  <span class="subject-dashboard-chapter-count">${ch.count}</span>
                  <span class="subject-dashboard-chapter-action">Create Test</span>
                </button>
              `).join('')}
            </div>
          </div>
          <div class="subject-dashboard-actions">
            <button class="subject-dashboard-practice" data-subject="${sub}">Practice ${sub}</button>
            <button class="subject-dashboard-test" data-subject="${sub}">Create Subject Test</button>
          </div>
        </div>
      `;
    }).join('');

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Subjects</h1>
        </div>
        <p class="page-subtitle">Practice by subject area — chapter-wise tests</p>
      </div>

      <div class="subject-dashboard-grid">
        ${subjectBlocks}
      </div>
    `;

    // Wire up chapter items
    document.querySelectorAll('.subject-dashboard-chapter-item').forEach(btn => {
      btn.addEventListener('click', () => {
        const subject = btn.dataset.subject;
        const chapter = btn.dataset.chapter;
        TestGenerator.state.sourceType = 'chapter_selection';
        TestGenerator.state.subject = subject;
        TestGenerator.state.selectedChapters = [chapter];
        Router.navigate('#custom-test');
      });
    });

    // Wire up subject actions
    document.querySelectorAll('.subject-dashboard-practice').forEach(btn => {
      btn.addEventListener('click', () => {
        const subject = btn.dataset.subject;
        TestGenerator.state.sourceType = 'chapter_selection';
        TestGenerator.state.subject = subject;
        TestGenerator.state.selectedChapters = [];
        Router.navigate('#custom-test');
      });
    });

    document.querySelectorAll('.subject-dashboard-test').forEach(btn => {
      btn.addEventListener('click', () => {
        const subject = btn.dataset.subject;
        TestGenerator.state.sourceType = 'chapter_selection';
        TestGenerator.state.subject = subject;
        TestGenerator.state.selectedChapters = [];
        Router.navigate('#custom-test');
      });
    });
  },

  // Render subject detail
  async _renderSubjectDetail(subject) {
    const main = document.getElementById('mainContent');
    const subQuestions = this.state.questions.filter(q => q.subject === subject && q.enabled !== false);

    // Get chapters
    const chapterCounts = {};
    for (const q of subQuestions) {
      chapterCounts[q.chapter] = (chapterCounts[q.chapter] || 0) + 1;
    }

    const chapters = Object.entries(chapterCounts).map(([chapter, count]) => ({
      chapter, count, subject
    }));

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">${subject}</h1>
        </div>
        <p class="page-subtitle">${subQuestions.length} questions across ${Object.keys(chapterCounts).length} chapters</p>
      </div>

      <div style="display: grid; gap: var(--space-6);">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-3);">
          <div class="metric-card">
            <div class="metric-label">Total Questions</div>
            <div class="metric-value tabular-nums">${subQuestions.length}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Chapters</div>
            <div class="metric-value tabular-nums">${Object.keys(chapterCounts).length}</div>
          </div>
          <div class="metric-card">
            <div class="metric-label">Topics</div>
            <div class="metric-value tabular-nums">${new Set(subQuestions.map(q => q.topic)).size}</div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h3>Chapters</h3>
            <div style="display: flex; gap: var(--space-3);">
              <button class="btn btn-primary btn-sm" id="createSubjectTest">Create Subject Test</button>
            </div>
          </div>
          <div class="table-wrapper">
            <table class="table">
              <thead>
                <tr><th>Chapter</th><th>Questions</th><th>Actions</th></tr>
              </thead>
              <tbody>
                ${chapters.map(c => `
                  <tr>
                    <td>${this._escapeHtml(c.chapter)}</td>
                    <td>${c.count}</td>
                    <td>
                      <button class="btn btn-secondary btn-sm" data-action="chapter-test" data-chapter="${this._escapeHtml(c.chapter)}">Create Test</button>
                      <button class="btn btn-tertiary btn-sm" data-action="view-chapter" data-chapter="${this._escapeHtml(c.chapter)}">View</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.getElementById('createSubjectTest')?.addEventListener('click', () => {
      TestGenerator.state.sourceType = 'chapter_selection';
      TestGenerator.state.subject = subject;
      TestGenerator.state.selectedChapters = Object.keys(chapterCounts);
      Router.navigate('#custom-test');
    });

    document.querySelectorAll('[data-action="chapter-test"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chapter = btn.dataset.chapter;
        TestGenerator.state.sourceType = 'chapter_selection';
        TestGenerator.state.subject = subject;
        TestGenerator.state.selectedChapters = [chapter];
        Router.navigate('#custom-test');
      });
    });

    document.querySelectorAll('[data-action="view-chapter"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const chapter = btn.dataset.chapter;
        // Show questions from this chapter
        const chapterQuestions = subQuestions.filter(q => q.chapter === chapter);
        this._renderChapterQuestions(subject, chapter, chapterQuestions);
      });
    });
  },

  // Render chapter questions
  _renderChapterQuestions(subject, chapter, questions) {
    const main = document.getElementById('mainContent');
    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">${chapter}</h1>
        </div>
        <p class="page-subtitle">${subject} — ${questions.length} questions</p>
      </div>

      <div class="panel">
        <div class="filters-bar">
          <div class="filter-group flex-1">
            <label class="filter-label">Search</label>
            <input type="text" class="input" id="chapterSearch" placeholder="Search questions...">
          </div>
          <button class="btn btn-primary" id="createChapterTest">Create Chapter Test</button>
        </div>

        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr><th>ID</th><th>Question</th><th>Type</th><th>Difficulty</th><th>Actions</th></tr>
            </thead>
            <tbody id="chapterQuestionRows">
              ${questions.map(q => UI.renderQuestionRow(q)).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('createChapterTest')?.addEventListener('click', () => {
      TestGenerator.state.sourceType = 'chapter_selection';
      TestGenerator.state.subject = subject;
      TestGenerator.state.selectedChapters = [chapter];
      Router.navigate('#custom-test');
    });

    document.getElementById('chapterSearch')?.addEventListener('input', (e) => {
      const search = e.target.value.toLowerCase();
      const rows = document.querySelectorAll('#chapterQuestionRows tr');
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(search) ? '' : 'none';
      });
    });
  },

  // Render Exam Mode (JEE/NEET)
  _renderExamMode(mode) {
    const main = document.getElementById('mainContent');
    const config = Schema.EXAM_MODES[mode];
    const isJEE = mode === 'jee';

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">${config.name}</h1>
        </div>
        <p class="page-subtitle">${config.subjects.join(', ')} — Exam-mode practice</p>
      </div>

      <div class="content-grid content-grid-2">
        ${config.subjects.map(sub => {
          const subQuestions = this.state.questions.filter(q => q.subject === sub && q.enabled !== false);
          return UI.renderSubjectCard(sub, { totalQuestions: subQuestions.length, attempted: 0, accuracy: 0, due: 0 });
        }).join('')}

        <div class="panel" style="grid-column: span 2;">
          <div class="panel-header">
            <h3>Exam Presets</h3>
          </div>
          <div class="table-wrapper">
            <table class="table">
              <thead>
                <tr><th>Preset</th><th>Sections</th><th>Duration</th><th>Questions</th><th>Action</th></tr>
              </thead>
              <tbody>
                ${Object.entries(config.presets || {}).map(([key, preset]) => `
                  <tr>
                    <td>${this._escapeHtml(preset.name)}</td>
                    <td>${preset.sections.map(s => `${s.subject}: ${s.questions}`).join(', ')}</td>
                    <td>${preset.durationMinutes} min</td>
                    <td>${preset.totalQuestions}</td>
                    <td>
                      <button class="btn btn-primary btn-sm" data-action="start-preset" data-preset="${key}">Start Mock</button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('[data-action="start-preset"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const presetKey = btn.dataset.preset;
        const preset = config.presets[presetKey];
        this._startPresetTest(mode, preset);
      });
    });
  },

  // Start preset test
  async _startPresetTest(examMode, preset) {
    // Build question selection from preset sections
    const selectedQuestions = [];
    const selectedChapters = [];

    for (const section of preset.sections) {
      const subQuestions = this.state.questions.filter(q =>
        q.subject === section.subject && q.enabled !== false
      );

      if (subQuestions.length >= section.questions) {
        const picked = Randomizer.pickRandom(subQuestions, section.questions);
        selectedQuestions.push(...picked);
      } else {
        selectedQuestions.push(...subQuestions);
      }
    }

    if (selectedQuestions.length === 0) {
      UI.showToast('No questions available for this preset', 'error');
      return;
    }

    // Create test definition
    const test = {
      id: Schema.generateId('TEST'),
      name: `${preset.name} Mock`,
      sourceType: 'exam_preset',
      subject: 'Mixed',
      examMode,
      selectedChapters,
      questionIds: selectedQuestions.map(q => q.id),
      requestedQuestionCount: selectedQuestions.length,
      actualQuestionCount: selectedQuestions.length,
      durationMinutes: preset.durationMinutes,
      difficulty: 'Mixed',
      actualDifficultyDistribution: {},
      markingProfile: Schema.DEFAULT_SETTINGS.markingProfiles[examMode] || Schema.DEFAULT_SETTINGS.markingProfiles.custom,
      filters: { preset },
      randomizationVersion: 1,
      createdAt: Date.now()
    };

    await Database.putTest(test);
    this.state.tests.push(test);

    // Start exam
    this.startExam(test.id);
  },

  // Render Custom Test Generator
  _renderCustomTest() {
    const main = document.getElementById('mainContent');

    // Get chapters for default subject
    const chapters = TestGenerator.getChaptersForSubject(this.state.questions, TestGenerator.state.subject);
    const chapterCounts = TestGenerator.getChapterQuestionCounts(this.state.questions, TestGenerator.state.subject);

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Custom Test</h1>
        </div>
        <p class="page-subtitle">Build a test from selected chapters, sets or revision pools</p>
      </div>

      <div class="layout-two-column">
        <div class="layout-main">
          <!-- Source Selector -->
          <div class="panel">
            <div class="panel-header">
              <h3>Source</h3>
            </div>
            <div style="display: flex; gap: var(--space-2); flex-wrap: wrap;">
              ${['chapter_selection', 'saved_set', 'wrong_pool', 'due_revision', 'unattempted_pool', 'exam_preset'].map(source => {
                const labels = {
                  chapter_selection: 'Chapter Selection',
                  saved_set: 'Saved Set',
                  wrong_pool: 'Wrong Questions',
                  due_revision: 'Due for Revision',
                  unattempted_pool: 'Unattempted',
                  exam_preset: 'Exam Preset'
                };
                const active = TestGenerator.state.sourceType === source ? 'btn-primary' : 'btn-tertiary';
                return `<button class="btn ${active} btn-sm" data-source="${source}">${labels[source]}</button>`;
              }).join('')}
            </div>
          </div>

          <!-- Subject & Chapter Selector -->
          <div class="panel" id="chapterSelectorPanel" ${TestGenerator.state.sourceType !== 'chapter_selection' ? 'style="display: none;"' : ''}>
            <div class="panel-header">
              <h3>Subject & Chapters</h3>
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-4);">
              <label class="filter-label">Subject</label>
              <select class="input" id="testSubject">
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Biology">Biology</option>
              </select>
            </div>
            <div class="chapter-selector">
              <div class="chapter-search">
                <input type="text" class="input" id="chapterSearch" placeholder="Search chapters...">
              </div>
              <div class="chapter-list" id="chapterList">
                ${chapters.map(ch => `
                  <div class="chapter-item ${TestGenerator.state.selectedChapters.includes(ch) ? 'selected' : ''}" data-chapter="${this._escapeHtml(ch)}">
                    <label class="checkbox-wrapper">
                      <input type="checkbox" class="chapter-checkbox" ${TestGenerator.state.selectedChapters.includes(ch) ? 'checked' : ''}>
                      <div class="checkbox-box"><svg class="checkbox-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg></div>
                    </label>
                    <div class="chapter-info">
                      <div class="chapter-name">${this._escapeHtml(ch)}</div>
                      <div class="chapter-count">${chapterCounts[ch] || 0} questions available</div>
                    </div>
                  </div>
                `).join('')}
              </div>
              <div class="chapter-actions">
                <button class="btn btn-secondary btn-sm" id="selectAllChapters">Select All</button>
                <button class="btn btn-secondary btn-sm" id="clearAllChapters">Clear All</button>
              </div>
            </div>
          </div>

          <!-- Difficulty -->
          <div class="panel">
            <div class="panel-header">
              <h3>Difficulty</h3>
            </div>
            <div style="display: flex; gap: var(--space-2);">
              ${['Easy', 'Medium', 'Hard', 'Mixed'].map(d => {
                const active = TestGenerator.state.difficulty === d ? 'btn-primary' : 'btn-tertiary';
                const dist = d === 'Mixed' ? ' (30/40/30)' : '';
                return `<button class="btn ${active} btn-sm" data-difficulty="${d}">${d}${dist}</button>`;
              }).join('')}
            </div>
            <div style="margin-top: var(--space-3); font-size: var(--text-xs); color: var(--text-muted);">
              Mixed target: Easy 30%, Medium 40%, Hard 30%
            </div>
          </div>

          <!-- Advanced Filters -->
          <div class="panel">
            <div class="panel-header">
              <h3>Advanced Filters</h3>
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-3);">
              <label class="filter-label">Question Type</label>
              <select class="input" id="testQuestionType">
                <option value="All">All</option>
                <option value="single_correct">Single Correct</option>
                <option value="multiple_correct">Multiple Correct</option>
                <option value="numerical">Numerical</option>
              </select>
            </div>
            <label class="checkbox-wrapper" style="margin-bottom: var(--space-2);">
              <input type="checkbox" id="includeAttempted" ${TestGenerator.state.includeAttempted ? 'checked' : ''}>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Include previously attempted</span>
            </label>
            <label class="checkbox-wrapper" style="margin-bottom: var(--space-2);">
              <input type="checkbox" id="includeWrong" ${TestGenerator.state.includeWrong ? 'checked' : ''}>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Include wrong questions</span>
            </label>
            <label class="checkbox-wrapper" style="margin-bottom: var(--space-2);">
              <input type="checkbox" id="excludeMastered" ${TestGenerator.state.excludeMastered ? 'checked' : ''}>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Exclude mastered questions</span>
            </label>
            <label class="checkbox-wrapper" style="margin-bottom: var(--space-2);">
              <input type="checkbox" id="avoidRecent" ${TestGenerator.state.avoidRecent ? 'checked' : ''}>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Avoid questions used in recent tests</span>
            </label>
            <label class="checkbox-wrapper" style="margin-bottom: var(--space-2);">
              <input type="checkbox" id="shuffleQuestions" ${TestGenerator.state.shuffleQuestions !== false ? 'checked' : ''}>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Shuffle question order</span>
            </label>
            <label class="checkbox-wrapper">
              <input type="checkbox" id="shuffleOptions" ${TestGenerator.state.shuffleOptions ? 'checked' : ''}>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Shuffle answer options</span>
            </label>
          </div>
        </div>

        <div class="layout-sidebar">
          <!-- Availability Panel -->
          <div class="availability-panel" id="availabilityPanel">
            <div class="availability-title">Availability</div>
            <div class="availability-grid">
              <div class="availability-item">
                <div class="availability-label">Eligible Questions</div>
                <div class="availability-value" id="eligCount">0</div>
              </div>
              <div class="availability-item">
                <div class="availability-label">Requested Count</div>
                <div class="availability-value" id="reqCount">${TestGenerator.state.questionCount}</div>
              </div>
            </div>
            <div class="availability-breakdown">
              <div class="breakdown-title">By Difficulty</div>
              <div class="breakdown-list" id="diffBreakdown">
                <!-- Will be populated -->
              </div>
            </div>
            <div id="availabilityWarning" style="margin-top: var(--space-3);"></div>
          </div>

          <!-- Count & Duration -->
          <div class="panel">
            <div class="panel-header">
              <h3>Test Configuration</h3>
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-4);">
              <label class="filter-label">Question Count</label>
              <input type="number" class="input" id="testCount" value="${TestGenerator.state.questionCount}" min="1" max="500">
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-4);">
              <label class="filter-label">Duration (minutes)</label>
              <input type="number" class="input" id="testDuration" value="${TestGenerator.state.durationMinutes}" min="0">
            </div>
            <label class="checkbox-wrapper" style="margin-bottom: var(--space-3);">
              <input type="checkbox" id="untimedMode">
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Untimed practice</span>
            </label>
          </div>

          <!-- Generate Button -->
          <button class="btn btn-primary btn-xl generate-btn" id="generateTest">Generate Test</button>
          <div id="generateStatus" style="margin-top: var(--space-3); font-size: var(--text-sm); color: var(--text-muted);"></div>
        </div>
      </div>
    `;

    // Wire up source selector
    document.querySelectorAll('[data-source]').forEach(btn => {
      btn.addEventListener('click', () => {
        const source = btn.dataset.source;
        TestGenerator.setSourceType(source);
        document.querySelectorAll('[data-source]').forEach(b => {
          b.className = b.dataset.source === source ? 'btn btn-primary btn-sm' : 'btn btn-tertiary btn-sm';
        });
        const chapterPanel = document.getElementById('chapterSelectorPanel');
        if (chapterPanel) {
          chapterPanel.style.display = source === 'chapter_selection' ? '' : 'none';
        }
        this._updateAvailability();
      });
    });

    // Subject change
    document.getElementById('testSubject')?.addEventListener('change', (e) => {
      TestGenerator.setSubject(e.target.value);
      this._renderChapterList();
      this._updateAvailability();
    });

    // Chapter toggle
    document.querySelectorAll('.chapter-item').forEach(item => {
      item.addEventListener('click', () => {
        const chapter = item.dataset.chapter;
        TestGenerator.toggleChapter(chapter);
        item.classList.toggle('selected');
        const checkbox = item.querySelector('.chapter-checkbox');
        if (checkbox) checkbox.checked = item.classList.contains('selected');
        this._updateAvailability();
      });
    });

    // Select all / clear all
    document.getElementById('selectAllChapters')?.addEventListener('click', () => {
      TestGenerator.setChapters(chapters);
      document.querySelectorAll('.chapter-item').forEach(item => {
        item.classList.add('selected');
        const cb = item.querySelector('.chapter-checkbox');
        if (cb) cb.checked = true;
      });
      this._updateAvailability();
    });

    document.getElementById('clearAllChapters')?.addEventListener('click', () => {
      TestGenerator.clearChapters();
      document.querySelectorAll('.chapter-item').forEach(item => {
        item.classList.remove('selected');
        const cb = item.querySelector('.chapter-checkbox');
        if (cb) cb.checked = false;
      });
      this._updateAvailability();
    });

    // Difficulty
    document.querySelectorAll('[data-difficulty]').forEach(btn => {
      btn.addEventListener('click', () => {
        TestGenerator.setDifficulty(btn.dataset.difficulty);
        document.querySelectorAll('[data-difficulty]').forEach(b => {
          b.className = b.dataset.difficulty === btn.dataset.difficulty ? 'btn btn-primary btn-sm' : 'btn btn-tertiary btn-sm';
        });
        this._updateAvailability();
      });
    });

    // Count input
    document.getElementById('testCount')?.addEventListener('input', (e) => {
      TestGenerator.setQuestionCount(e.target.value);
      document.getElementById('reqCount').textContent = TestGenerator.state.questionCount;
      this._updateAvailability();
    });

    // Duration input
    document.getElementById('testDuration')?.addEventListener('input', (e) => {
      TestGenerator.setDurationMinutes(e.target.value);
    });

    // Boolean toggles
    document.getElementById('includeAttempted')?.addEventListener('change', (e) => {
      TestGenerator.state.includeAttempted = e.target.checked;
      this._updateAvailability();
    });
    document.getElementById('includeWrong')?.addEventListener('change', (e) => {
      TestGenerator.state.includeWrong = e.target.checked;
      this._updateAvailability();
    });
    document.getElementById('excludeMastered')?.addEventListener('change', (e) => {
      TestGenerator.state.excludeMastered = e.target.checked;
      this._updateAvailability();
    });
    document.getElementById('avoidRecent')?.addEventListener('change', (e) => {
      TestGenerator.state.avoidRecent = e.target.checked;
      this._updateAvailability();
    });
    document.getElementById('shuffleQuestions')?.addEventListener('change', (e) => {
      TestGenerator.state.shuffleQuestions = e.target.checked;
    });
    document.getElementById('shuffleOptions')?.addEventListener('change', (e) => {
      TestGenerator.state.shuffleOptions = e.target.checked;
    });

    // Question type
    document.getElementById('testQuestionType')?.addEventListener('change', (e) => {
      TestGenerator.setQuestionType(e.target.value);
      this._updateAvailability();
    });

    // Generate
    document.getElementById('generateTest')?.addEventListener('click', async () => {
      const validation = TestGenerator.validateConfig();
      if (!validation.valid) {
        UI.showToast(validation.errors.join(', '), 'error');
        return;
      }

      const btn = document.getElementById('generateTest');
      const originalText = btn.textContent;
      btn.textContent = 'Generating...';
      btn.disabled = true;

      try {
        const result = await TestGenerator.generateTest(this.state.questions);
        if (result.success) {
          this.state.currentTest = result.test;
          this._renderPreStartSummary(result.test, result.selectedQuestions, result.distribution, result.warnings);
        } else {
          UI.showToast(result.errors.join(', '), 'error');
          if (result.warnings?.length) {
            UI.showToast(result.warnings.join(', '), 'warning');
          }
        }
      } catch (err) {
        UI.showToast('Generation failed: ' + err.message, 'error');
      } finally {
        btn.textContent = originalText;
        btn.disabled = false;
      }
    });

    // Initial availability
    this._updateAvailability();
  },

  // Render chapter list
  _renderChapterList() {
    const subject = TestGenerator.state.subject;
    const chapters = TestGenerator.getChaptersForSubject(this.state.questions, subject);
    const chapterCounts = TestGenerator.getChapterQuestionCounts(this.state.questions, subject);
    const container = document.getElementById('chapterList');
    if (!container) return;

    container.innerHTML = chapters.map(ch => `
      <div class="chapter-item ${TestGenerator.state.selectedChapters.includes(ch) ? 'selected' : ''}" data-chapter="${this._escapeHtml(ch)}">
        <label class="checkbox-wrapper">
          <input type="checkbox" class="chapter-checkbox" ${TestGenerator.state.selectedChapters.includes(ch) ? 'checked' : ''}>
          <div class="checkbox-box"><svg class="checkbox-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg></div>
        </label>
        <div class="chapter-info">
          <div class="chapter-name">${this._escapeHtml(ch)}</div>
          <div class="chapter-count">${chapterCounts[ch] || 0} questions available</div>
        </div>
      </div>
    `).join('');

    // Re-wire chapter toggles
    document.querySelectorAll('.chapter-item').forEach(item => {
      item.addEventListener('click', () => {
        const chapter = item.dataset.chapter;
        TestGenerator.toggleChapter(chapter);
        item.classList.toggle('selected');
        const checkbox = item.querySelector('.chapter-checkbox');
        if (checkbox) checkbox.checked = item.classList.contains('selected');
        this._updateAvailability();
      });
    });
  },

  // Update availability summary
  async _updateAvailability() {
    const summary = await TestGenerator.checkAvailability(this.state.questions);

    // Update UI
    document.getElementById('eligCount').textContent = summary.totalEligible;
    document.getElementById('reqCount').textContent = TestGenerator.state.questionCount;

    // Difficulty breakdown
    const diffBreakdown = document.getElementById('diffBreakdown');
    if (diffBreakdown) {
      diffBreakdown.innerHTML = Object.entries(summary.difficultyCounts).map(([diff, count]) => `
        <div class="breakdown-row ${count === 0 ? 'zero' : ''} ${summary.totalEligible < TestGenerator.state.questionCount ? 'warning' : ''}">
          <span class="breakdown-name">${diff}</span>
          <span class="breakdown-count">${count}</span>
        </div>
      `).join('');
    }

    // Warning
    const warningEl = document.getElementById('availabilityWarning');
    if (warningEl) {
      if (summary.warnings.length > 0) {
        warningEl.innerHTML = `
          <div class="availability-warning">
            ${summary.warnings.map(w => `<div style="margin-bottom: var(--space-1);">• ${w.message}</div>`).join('')}
          </div>
        `;
      } else {
        warningEl.innerHTML = '';
      }
    }

    // Enable/disable generate
    const generateBtn = document.getElementById('generateTest');
    if (generateBtn) {
      if (!summary.canGenerate) {
        generateBtn.disabled = true;
      } else {
        generateBtn.disabled = false;
      }
    }
  },

  // Render pre-start summary
  _renderPreStartSummary(test, questions, distribution, warnings) {
    const main = document.getElementById('mainContent');
    const marking = test.markingProfile;

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Test Summary</h1>
        </div>
        <p class="page-subtitle">Review your test configuration before starting</p>
      </div>

      <div class="content-grid content-grid-2">
        <div class="panel">
          <div class="panel-header">
            <h3>Test Details</h3>
          </div>
          <div style="display: grid; gap: var(--space-3);">
            <div><strong>Test Name:</strong> ${this._escapeHtml(test.name)}</div>
            <div><strong>Subject:</strong> ${this._escapeHtml(test.subject)}</div>
            <div><strong>Mode:</strong> ${test.examMode}</div>
            <div><strong>Questions:</strong> ${test.actualQuestionCount}</div>
            <div><strong>Duration:</strong> ${test.durationMinutes} minutes</div>
            <div><strong>Difficulty:</strong> ${test.difficulty}</div>
            <div><strong>Shuffle Questions:</strong> ${test.filters.shuffleQuestions ? 'Yes' : 'No'}</div>
            <div><strong>Shuffle Options:</strong> ${test.filters.shuffleOptions ? 'Yes' : 'No'}</div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h3>Marking Scheme</h3>
          </div>
          <div style="display: grid; gap: var(--space-3);">
            <div><strong>Correct:</strong> <span style="color: var(--success);">+${marking.correct}</span></div>
            <div><strong>Incorrect:</strong> <span style="color: var(--danger);">${marking.incorrect}</span></div>
            <div><strong>Unanswered:</strong> <span style="color: var(--text-muted);">${marking.unanswered}</span></div>
            <div><strong>Rule:</strong> ${marking.scoringRule}</div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>Difficulty Distribution</h3>
        </div>
        <div style="display: flex; gap: var(--space-4);">
          ${['Easy', 'Medium', 'Hard'].map(d => `
            <div style="text-align: center; flex: 1;">
              <div style="font-weight: 600; color: var(--text);">${distribution.byDifficulty[d] || 0}</div>
              <div style="font-size: var(--text-xs); color: var(--text-muted);">${d}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>Chapter Distribution</h3>
        </div>
        <div style="display: grid; gap: var(--space-2);">
          ${Object.entries(distribution.byChapter || {}).map(([ch, count]) => `
            <div style="display: flex; justify-content: space-between; padding: var(--space-2); background: var(--surface-2); border-radius: var(--radius-md);">
              <span>${this._escapeHtml(ch)}</span>
              <span class="tabular-nums">${count}</span>
            </div>
          `).join('')}
        </div>
      </div>

      ${warnings && warnings.length > 0 ? `
      <div class="panel">
        <div class="panel-header">
          <h3>Warnings</h3>
        </div>
        <div class="availability-warning">
          ${warnings.map(w => `<div>• ${w}</div>`).join('')}
        </div>
      </div>
      ` : ''}

      <div style="display: flex; gap: var(--space-3); margin-top: var(--space-4);">
        <button class="btn btn-secondary btn-lg" id="backToEdit">Back to Edit</button>
        <button class="btn btn-primary btn-lg" id="startTest">Start Test</button>
      </div>
    `;

    document.getElementById('backToEdit')?.addEventListener('click', () => {
      Router.navigate('#custom-test');
    });

    document.getElementById('startTest')?.addEventListener('click', () => {
      this.startExam(test.id);
    });
  },

  // Start exam
  async startExam(testId, existingAttempt = null) {
    const test = existingAttempt ? this.state.tests.find(t => t.id === testId) || await Database.getTest(testId) : await Database.getTest(testId);
    if (!test) {
      UI.showToast('Test not found', 'error');
      return;
    }

    const questions = await Database.getQuestions(test.questionIds);
    if (questions.length === 0) {
      UI.showToast('No questions in this test', 'error');
      return;
    }

    this.state.currentTest = test;

    // Create or reuse attempt
    let attempt = existingAttempt;
    if (!attempt) {
      attempt = {
        id: Schema.generateId('ATTEMPT'),
        testId: test.id,
        status: 'active',
        startedAt: Date.now(),
        deadlineAt: Date.now() + (test.durationMinutes * 60 * 1000),
        durationMs: test.durationMinutes * 60 * 1000,
        responses: {},
        visitedQuestionIds: [],
        markedForReviewIds: [],
        questionTimeMs: {},
        score: null,
        correctCount: 0,
        incorrectCount: 0,
        unattemptedCount: 0
      };
      await Database.putAttempt(attempt);
      this.state.activeAttempt = attempt;
    } else {
      this.state.activeAttempt = attempt;
    }

    // Start or resume timer
    const tickCallback = (timerState) => {
      // Update timer display
      const timerDisplay = document.getElementById('examTimer');
      if (timerDisplay) {
        timerDisplay.innerHTML = UI.renderTimer(timerState.formatted, timerState.warningLevel);
      }
      const autosave = document.getElementById('examAutosave');
      if (autosave) autosave.innerHTML = UI.renderAutosaveIndicator('saved');
    };
    const expireCallback = () => {
      // Timer expired - auto submit
      this._autoSubmitExam();
    };
    const warningCallback = (level, remaining) => {
      // Warning threshold
      const autosave = document.getElementById('examAutosave');
      if (autosave) {
        if (level === 'fiveMin') autosave.innerHTML = UI.renderAutosaveIndicator('warning');
        else if (level === 'oneMin') autosave.innerHTML = UI.renderAutosaveIndicator('danger');
      }
    };

    if (existingAttempt && attempt.deadlineAt && Date.now() < attempt.deadlineAt) {
      // Resume from saved deadline (existing active attempt)
      Timer.resume(attempt.deadlineAt, attempt.startedAt, tickCallback, expireCallback, warningCallback);
    } else {
      // Start fresh timer
      Timer.start(test.durationMinutes, tickCallback, expireCallback, warningCallback);
    }

    // Save timer state to attempt
    const timerState = Timer.getState();
    attempt.startedAt = timerState.startedAt;
    attempt.deadlineAt = timerState.deadlineAt;
    attempt.durationMs = timerState.durationMs;
    await Database.putAttempt(attempt);

    // Render exam screen
    this._renderExam(test.id, questions, attempt);
  },

  // Render exam screen
  _renderExam(testId, questions, attempt) {
    const main = document.getElementById('mainContent');
    const test = this.state.currentTest || this.state.tests.find(t => t.id === testId);

    const currentQuestionIndex = attempt.navigationState || 0;
    const currentQuestion = questions[currentQuestionIndex];

    // Mark as visited
    if (!attempt.visitedQuestionIds.includes(currentQuestion.id)) {
      attempt.visitedQuestionIds.push(currentQuestion.id);
      Database.putAttempt(attempt);
    }

    // Get response state
    const response = attempt.responses[currentQuestion.id] || {};
    const isMarked = attempt.markedForReviewIds.includes(currentQuestion.id);
    const isAnswered = response.selectedOptionIds && response.selectedOptionIds.length > 0 ||
      (response.numericResponse !== undefined && response.numericResponse !== '');

    // Palette state
    let paletteState;
    if (isAnswered && isMarked) paletteState = 'answered_marked';
    else if (isAnswered) paletteState = 'answered';
    else if (isMarked) paletteState = 'marked';
    else if (attempt.visitedQuestionIds.includes(currentQuestion.id)) paletteState = 'visited_unanswered';
    else paletteState = 'not_visited';

    main.innerHTML = `
      <div class="exam-header">
        <div class="exam-header-left">
          <div class="exam-title">${this._escapeHtml(test.name)}</div>
          <div class="exam-meta">
            <span>${test.subject}</span>
            <span>•</span>
            <span>Question ${currentQuestionIndex + 1} of ${questions.length}</span>
          </div>
        </div>
        <div class="exam-header-right">
          <div id="examTimer">${UI.renderTimer(Timer.getRemainingFormatted(), 'normal')}</div>
          <div id="examAutosave">${UI.renderAutosaveIndicator('saved')}</div>
          <button class="btn btn-danger btn-sm" id="submitTestBtn">Submit Test</button>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: 1fr 340px; gap: var(--space-4); height: calc(100vh - 120px);">
        <div class="layout-main" style="overflow-y: auto; padding-right: var(--space-4);">
          <div class="question-panel">
            <div class="question-header">
              <div class="question-number">Question ${currentQuestionIndex + 1}</div>
              <div class="question-meta-tags">
                ${UI.getDifficultyBadge(currentQuestion.difficulty)}
                ${UI.getTypeBadge(currentQuestion.type)}
                ${(currentQuestion.examTags || []).map(t => `<span class="chip">${this._escapeHtml(t)}</span>`).join('')}
              </div>
            </div>
            <div class="question-text">${this._escapeHtml(currentQuestion.questionText)}</div>
            ${currentQuestion.questionImage ? `
              <img src="${currentQuestion.questionImage.src}" alt="${currentQuestion.questionImage.alt || 'Question image'}" class="question-image" style="max-width: 100%; border-radius: var(--radius-md); border: 1px solid var(--border);">
            ` : ''}
            <div class="options-list" id="optionsList">
              ${currentQuestion.type === 'numerical' ? UI.renderNumericalInput(currentQuestion.numericalAnswer?.unit) : currentQuestion.options.map((opt, i) => UI.renderOption(opt, i, currentQuestion.type, response.selectedOptionIds?.includes(opt.id), isMarked)).join('')}
            </div>
          </div>

          <div class="exam-actions">
            <button class="exam-action-btn" data-action="previous" ${currentQuestionIndex === 0 ? 'disabled' : ''}>
              <svg class="exam-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="15 18 9 12 15 6"/></svg>
              <span>Previous</span>
            </button>
            <button class="exam-action-btn" data-action="clear">
              <svg class="exam-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
              <span>Clear Response</span>
            </button>
            <button class="exam-action-btn" data-action="mark-review" ${isMarked ? 'style="border-color: var(--review); color: var(--review)"' : ''}>
              <svg class="exam-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <span>Mark for Review</span>
            </button>
            <button class="exam-action-btn primary" data-action="save-next">
              <svg class="exam-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              <span>Save & Next</span>
            </button>
            <button class="exam-action-btn" data-action="next" ${currentQuestionIndex === questions.length - 1 ? 'disabled' : ''}>
              <span>Next</span>
              <svg class="exam-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>

        <div class="layout-sidebar">
          <div class="palette">
            ${UI.renderPaletteLegend()}
            <div class="palette-header"><div class="palette-title">Question Palette</div></div>
            <div class="palette-grid" id="paletteGrid">
              ${questions.map((q, i) => {
                const qResponse = attempt.responses[q.id] || {};
                const qIsAnswered = qResponse.selectedOptionIds && qResponse.selectedOptionIds.length > 0 ||
                  (qResponse.numericResponse !== undefined && qResponse.numericResponse !== '');
                const qIsMarked = attempt.markedForReviewIds.includes(q.id);
                let qPaletteState;
                if (qIsAnswered && qIsMarked) qPaletteState = 'answered_marked';
                else if (qIsAnswered) qPaletteState = 'answered';
                else if (qIsMarked) qPaletteState = 'marked';
                else if (attempt.visitedQuestionIds.includes(q.id)) qPaletteState = 'visited_unanswered';
                else qPaletteState = 'not_visited';
                return UI.renderPaletteButton(i + 1, qPaletteState, i === currentQuestionIndex);
              }).join('')}
            </div>
            <div style="margin-top: var(--space-3); padding-top: var(--space-3); border-top: 1px solid var(--border); font-size: var(--text-xs); color: var(--text-muted);">
              Answered: ${attempt.visitedQuestionIds.filter(qid => {
                const r = attempt.responses[qid];
                return r && ((r.selectedOptionIds && r.selectedOptionIds.length > 0) || (r.numericResponse !== undefined && r.numericResponse !== ''));
              }).length} of ${questions.length}
            </div>
          </div>
        </div>
      </div>
    `;

    // Wire up exam actions
    document.querySelectorAll('.exam-action-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        if (action === 'previous' && currentQuestionIndex > 0) {
          this._saveResponse(attempt, currentQuestion.id, currentQuestion.type);
          this._navigateToQuestion(currentQuestionIndex - 1, test, questions, attempt);
        } else if (action === 'next' && currentQuestionIndex < questions.length - 1) {
          this._saveResponse(attempt, currentQuestion.id, currentQuestion.type);
          this._navigateToQuestion(currentQuestionIndex + 1, test, questions, attempt);
        } else if (action === 'save-next') {
          this._saveResponse(attempt, currentQuestion.id, currentQuestion.type);
          if (currentQuestionIndex < questions.length - 1) {
            this._navigateToQuestion(currentQuestionIndex + 1, test, questions, attempt);
          }
        } else if (action === 'clear') {
          this._clearResponse(attempt, currentQuestion.id, currentQuestion.type);
        } else if (action === 'mark-review') {
          this._toggleMarkReview(attempt, currentQuestion.id);
          this._renderExam(testId, questions, attempt);
        }
      });
    });

    // Wire up option selection
    if (currentQuestion.type !== 'numerical') {
      document.querySelectorAll('.option-item').forEach(item => {
        item.addEventListener('click', () => {
          const optionId = item.dataset.optionId;
          const input = item.querySelector('input');
          if (!input) return;

          if (currentQuestion.type === 'single_correct') {
            // Deselect all, select this one
            document.querySelectorAll('.option-item input').forEach(inp => {
              inp.checked = false;
              inp.closest('.option-item').classList.remove('selected');
            });
            input.checked = true;
            item.classList.add('selected');
          } else {
            input.checked = !input.checked;
            item.classList.toggle('selected', input.checked);
          }

          // Auto-save after short debounce
          clearTimeout(this._saveTimeout);
          this._saveTimeout = setTimeout(() => {
            this._saveResponse(attempt, currentQuestion.id, currentQuestion.type);
          }, 500);
        });
      });
    } else {
      const numInput = document.querySelector('.numerical-input');
      if (numInput && response.numericResponse !== undefined) {
        numInput.value = response.numericResponse;
      }
      numInput?.addEventListener('input', (e) => {
        clearTimeout(this._saveTimeout);
        this._saveTimeout = setTimeout(() => {
          attempt.responses[currentQuestion.id] = {
            numericResponse: e.target.value
          };
          Database.putAttempt(attempt);
          document.getElementById('examAutosave').innerHTML = UI.renderAutosaveIndicator('saved');
        }, 1000);
      });
    }

    // Submit button
    document.getElementById('submitTestBtn')?.addEventListener('click', () => {
      this._showSubmitConfirmation(attempt, questions);
    });

    // Palette navigation
    document.querySelectorAll('.palette-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.questionIndex);
        if (!isNaN(idx) && idx !== currentQuestionIndex) {
          this._saveResponse(attempt, currentQuestion.id, currentQuestion.type);
          this._navigateToQuestion(idx, test, questions, attempt);
        }
      });
    });

    // Start timer only if not already running (prevents reset on navigation)
    if (!Timer.state.isRunning) {
      Timer.start(test.durationMinutes, null, () => this._autoSubmitExam());
    }
  },

  // Navigate to a question
  _navigateToQuestion(index, test, questions, attempt) {
    attempt.navigationState = index;
    Database.putAttempt(attempt);
    this._renderExam(test.id, questions, attempt);
  },

  // Save response
  _saveResponse(attempt, questionId, type) {
    if (type === 'numerical') {
      const input = document.querySelector('.numerical-input');
      if (input) {
        attempt.responses[questionId] = { numericResponse: input.value };
      }
    } else {
      const selected = [];
      document.querySelectorAll('.option-item input:checked').forEach(input => {
        selected.push(input.value);
      });
      attempt.responses[questionId] = { selectedOptionIds: selected };
    }

    Database.putAttempt(attempt).then(() => {
      const autosave = document.getElementById('examAutosave');
      if (autosave) autosave.innerHTML = UI.renderAutosaveIndicator('saved');
      setTimeout(() => {
        if (autosave) autosave.innerHTML = UI.renderAutosaveIndicator('saved');
      }, 1000);
    }).catch(() => {
      const autosave = document.getElementById('examAutosave');
      if (autosave) autosave.innerHTML = UI.renderAutosaveIndicator('error');
    });
  },

  // Clear response
  _clearResponse(attempt, questionId, type) {
    if (type !== 'numerical') {
      // Show confirmation only if response exists
      const response = attempt.responses[questionId];
      const hasResponse = response && ((response.selectedOptionIds && response.selectedOptionIds.length > 0) || (response.numericResponse !== undefined && response.numericResponse !== ''));
      if (hasResponse) {
        UI.confirm('Clear Response', 'Clear your answer for this question?', () => {
          delete attempt.responses[questionId];
          Database.putAttempt(attempt).then(() => {
            UI.showToast('Response cleared', 'success');
            this._renderExam(this.state.currentTest.id, this.state.questions.filter(q => this.state.currentTest.questionIds.includes(q.id)), attempt);
          });
        });
      } else {
        delete attempt.responses[questionId];
        Database.putAttempt(attempt);
      }
    } else {
      delete attempt.responses[questionId];
      Database.putAttempt(attempt);
    }
  },

  // Toggle mark for review
  _toggleMarkReview(attempt, questionId) {
    const idx = attempt.markedForReviewIds.indexOf(questionId);
    if (idx >= 0) {
      attempt.markedForReviewIds.splice(idx, 1);
    } else {
      attempt.markedForReviewIds.push(questionId);
    }
    Database.putAttempt(attempt);
  },

  // Show submit confirmation
  _showSubmitConfirmation(attempt, questions) {
    const answered = Object.keys(attempt.responses).filter(qid => {
      const r = attempt.responses[qid];
      return r && ((r.selectedOptionIds && r.selectedOptionIds.length > 0) || (r.numericResponse !== undefined && r.numericResponse !== ''));
    }).length;

    const visited = attempt.visitedQuestionIds.length;
    const notVisited = questions.length - visited;
    const marked = attempt.markedForReviewIds.length;

    UI.confirm('Submit Test', `
      <div style="text-align: left; margin: var(--space-3) 0;">
        <div style="margin-bottom: var(--space-2);"><strong>Total Questions:</strong> ${questions.length}</div>
        <div style="margin-bottom: var(--space-2);"><strong>Answered:</strong> <span style="color: var(--success);">${answered}</span></div>
        <div style="margin-bottom: var(--space-2);"><strong>Visited, Unanswered:</strong> <span style="color: var(--warning);">${visited - answered}</span></div>
        <div style="margin-bottom: var(--space-2);"><strong>Not Visited:</strong> <span style="color: var(--text-muted);">${notVisited}</span></div>
        <div style="margin-bottom: var(--space-2);"><strong>Marked for Review:</strong> <span style="color: var(--review);">${marked}</span></div>
        <div><strong>Time Remaining:</strong> ${Timer.getRemainingFormatted()}</div>
      </div>
      <p style="color: var(--text-muted); font-size: var(--text-sm);">Unanswered questions will be scored as unattempted.</p>
    `, () => {
      this._submitExam(attempt, questions);
    });
  },

  // Submit exam
  _submitExam(attempt, questions) {
    Timer.stop();
    // Save any pending response for the currently displayed question
    const currentIndex = attempt.navigationState || 0;
    const currentQuestion = questions[currentIndex];
    if (currentQuestion) {
      this._saveResponse(attempt, currentQuestion.id, currentQuestion.type);
    }

    // Evaluate
    const test = this.state.currentTest;
    const responses = attempt.responses;
    const markingProfile = test.markingProfile || Schema.DEFAULT_SETTINGS.markingProfiles.custom;

    const evaluation = Evaluator.evaluateAttempt(test, questions, responses, markingProfile);

    // Update attempt
    attempt.status = 'submitted';
    attempt.submittedAt = Date.now();
    attempt.score = evaluation.summary.score;
    attempt.correctCount = evaluation.summary.correctCount;
    attempt.incorrectCount = evaluation.summary.incorrectCount;
    attempt.unattemptedCount = evaluation.summary.unattemptedCount;
    attempt.accuracy = evaluation.summary.accuracy;
    attempt.maxPossibleMarks = evaluation.summary.maxPossibleMarks;

    // Save attempt
    Database.putAttempt(attempt).then(() => {
      // Save history
      const historyEntries = Evaluator.generateHistoryEntries(
        attempt.id, evaluation, test, questions, responses,
        attempt.visitedQuestionIds || [], attempt.markedForReviewIds || [], attempt.questionTimeMs || {}
      );
      return Promise.all(historyEntries.map(h => Database.putQuestionHistory(h)));
    }).then(() => {
      // Process revision
      return Revision.processAttempt(attempt.id, evaluation, questions);
    }).then(() => {
      this.state.activeAttempt = null;
      Timer.stop();

      // Render results
      this._renderResults(attempt, evaluation, test, questions);
    }).catch(err => {
      UI.showToast('Failed to submit: ' + err.message, 'error');
    });
  },

  // Auto submit on timeout
  async _autoSubmitExam() {
    if (!this.state.activeAttempt) return;

    const attempt = this.state.activeAttempt;
    const test = this.state.currentTest;
    const questions = await Database.getQuestions(test.questionIds);

    this._submitExam(attempt, questions);
    UI.showToast('Test auto-submitted — time expired', 'warning', 8000);
  },

  // Render results
  async _renderResults(attempt, evaluation, test, questions) {
    const main = document.getElementById('mainContent');

    // Chapter performance
    const chapterPerf = Evaluator.calculateChapterPerformance(evaluation, questions);
    const diffPerf = Evaluator.calculateDifficultyPerformance(evaluation, questions);
    const typePerf = Evaluator.calculateTypePerformance(evaluation, questions);

    const summary = evaluation.summary;

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Test Results</h1>
        </div>
        <p class="page-subtitle">${this.formatDate(attempt.submittedAt)}</p>
      </div>

      <div class="results-header">
        <div class="results-title-row">
          <h2>${this._escapeHtml(test.name)}</h2>
          <span class="badge ${summary.correctCount > summary.incorrectCount ? 'badge-success' : 'badge-warning'}">
            ${attempt.status}
          </span>
        </div>
        <div class="results-score">
          <div class="score-value tabular-nums">${summary.score}</div>
          <div class="score-max">/ ${summary.maxPossibleMarks}</div>
        </div>
      </div>

      <div class="results-metrics">
        <div class="metric-item">
          <div class="metric-item-label">Correct</div>
          <div class="metric-item-value correct tabular-nums">${summary.correctCount}</div>
        </div>
        <div class="metric-item">
          <div class="metric-item-label">Incorrect</div>
          <div class="metric-item-value incorrect tabular-nums">${summary.incorrectCount}</div>
        </div>
        <div class="metric-item">
          <div class="metric-item-label">Unattempted</div>
          <div class="metric-item-value unattempted tabular-nums">${summary.unattemptedCount}</div>
        </div>
        <div class="metric-item">
          <div class="metric-item-label">Accuracy</div>
          <div class="metric-item-value tabular-nums">${summary.accuracy}%</div>
        </div>
        <div class="metric-item">
          <div class="metric-item-label">Completion</div>
          <div class="metric-item-value tabular-nums">${summary.completion}%</div>
        </div>
        <div class="metric-item">
          <div class="metric-item-label">Time Taken</div>
          <div class="metric-item-value tabular-nums">${Math.round((attempt.durationMs || 0) / 60000)} min</div>
        </div>
      </div>

      <div class="content-grid content-grid-2">
        <div class="panel">
          <div class="panel-header">
            <h3>Chapter-wise Performance</h3>
          </div>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            ${chapterPerf.map(ch => `
              <div style="padding: var(--space-3); background: var(--surface-2); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-2);">
                  <span style="font-weight: 500;">${this._escapeHtml(ch.chapter)}</span>
                  <span class="tabular-nums">${ch.correct}/${ch.attempted}</span>
                </div>
                ${UI.renderProgressBar(ch.accuracy, ch.accuracy >= 70 ? 'success' : ch.accuracy >= 40 ? 'warning' : 'danger')}
                <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-1);">
                  Accuracy: ${ch.accuracy}% • Completion: ${ch.completion}%
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h3>Difficulty-wise Performance</h3>
          </div>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            ${diffPerf.map(d => `
              <div style="padding: var(--space-3); background: var(--surface-2); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-2);">
                  <span>${UI.getDifficultyBadge(d.difficulty)}</span>
                  <span class="tabular-nums">${d.correct}/${d.total}</span>
                </div>
                ${UI.renderProgressBar(d.accuracy, d.accuracy >= 70 ? 'success' : d.accuracy >= 40 ? 'warning' : 'danger')}
                <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-1);">
                  Accuracy: ${d.accuracy}% • Completion: ${d.completion}%
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>Question Review</h3>
          ${UI.renderReviewFilters('all')}
        </div>
        <div id="reviewContainer" style="margin-top: var(--space-4);">
          <!-- Review questions will be rendered here -->
        </div>
      </div>

      <div style="display: flex; gap: var(--space-3); margin-top: var(--space-4);">
        <button class="btn btn-primary btn-lg" id="retryWrong">Retry Wrong Questions</button>
        <button class="btn btn-secondary btn-lg" id="reviewAll">Review All Questions</button>
        <button class="btn btn-secondary btn-lg" id="backToDashboard">Back to Dashboard</button>
      </div>
    `;

    // Render review questions
    this._renderReviewQuestions(evaluation.results, questions, 'all');

    // Wire up review filters
    document.querySelectorAll('.review-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.review-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._renderReviewQuestions(evaluation.results, questions, btn.dataset.filter);
      });
    });

    // Actions
    document.getElementById('retryWrong')?.addEventListener('click', () => {
      const wrongIds = evaluation.results.filter(r => !r.isCorrect && r.isAttempted).map(r => r.questionId);
      if (wrongIds.length === 0) {
        UI.showToast('No wrong questions to retry', 'warning');
        return;
      }
      TestGenerator.state.sourceType = 'wrong_pool';
      Router.navigate('#custom-test');
    });
    document.getElementById('reviewAll')?.addEventListener('click', () => {
      document.querySelector('.review-filter.all')?.click();
    });
    document.getElementById('backToDashboard')?.addEventListener('click', () => {
      Router.navigate('#dashboard');
    });
  },

  // Render review questions
  _renderReviewQuestions(results, questions, filter) {
    const container = document.getElementById('reviewContainer');
    if (!container) return;

    const qMap = new Map(questions.map(q => [q.id, q]));

    let filtered = results;
    if (filter === 'incorrect') filtered = results.filter(r => !r.isCorrect && r.isAttempted);
    else if (filter === 'correct') filtered = results.filter(r => r.isCorrect);
    else if (filter === 'unattempted') filtered = results.filter(r => !r.isAttempted);
    else if (filter === 'marked') filtered = results.filter(r => r.wasMarkedForReview);

    if (filtered.length === 0) {
      container.innerHTML = '<p style="color: var(--text-muted); text-align: center; padding: var(--space-4);">No questions match this filter.</p>';
      return;
    }

    container.innerHTML = filtered.map((result, i) => {
      const question = qMap.get(result.questionId);
      const status = Evaluator.getStatusLabel(result);
      return `
        <div class="review-card" data-review-index="${i}">
          <div class="review-card-header">
            <span class="review-question-number">Question ${i + 1}</span>
            <div class="review-status">
              <span class="badge badge-${status.class}">${status.label}</span>
            </div>
          </div>
          <div class="review-question-text">${this._escapeHtml(question?.questionText || 'Question not found')}</div>
          ${question?.type === 'numerical' ? `
            <div class="review-options">
              <div class="review-option ${result.isCorrect ? 'correct' : ''}">
                <span>Your answer:</span>
                <span style="font-weight: 600;">${result.numericResponse || '—'}</span>
              </div>
              <div class="review-option correct">
                <span>Correct answer:</span>
                <span style="font-weight: 600; color: var(--success);">${question.numericalAnswer?.value}</span>
              </div>
            </div>
          ` : question?.options ? `
            <div class="review-options">
              ${question.options.map(opt => {
                const isCorrect = question.correctOptionIds?.includes(opt.id);
                const isUserAnswer = result.selectedOptionIds?.includes(opt.id);
                let optionClass = 'review-option';
                if (isCorrect) optionClass += ' correct';
                if (isUserAnswer && !isCorrect) optionClass += ' user-answer incorrect';
                if (isUserAnswer && isCorrect) optionClass += ' user-answer correct';
                return `
                  <div class="${optionClass}">
                    <span>${opt.id})</span>
                    <span>${this._escapeHtml(opt.text)}</span>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
          ${question?.solutionText ? `
            <div class="review-solution">
              <div class="review-solution-title">Solution</div>
              <div>${this._escapeHtml(question.solutionText)}</div>
            </div>
          ` : ''}
        </div>
      `;
    }).join('');
  },

  // Render Question Bank
  _renderQuestionBank() {
    const main = document.getElementById('mainContent');

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Question Bank</h1>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" id="exportBank">Export Questions</button>
          <button class="btn btn-primary" id="importBank">Import Questions</button>
        </div>
      </div>

      <div class="panel">
        <div class="filters-bar">
          <div class="filter-group flex-1">
            <label class="filter-label">Search</label>
            <input type="text" class="input" id="bankSearch" placeholder="Search questions...">
          </div>
          <div class="filter-group">
            <label class="filter-label">Subject</label>
            <select class="input" id="bankSubject">
              <option value="">All Subjects</option>
              <option value="Physics">Physics</option>
              <option value="Chemistry">Chemistry</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Biology">Biology</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="filter-label">Difficulty</label>
            <select class="input" id="bankDifficulty">
              <option value="">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div class="filter-group">
            <label class="filter-label">Type</label>
            <select class="input" id="bankType">
              <option value="">All Types</option>
              <option value="single_correct">Single Correct</option>
              <option value="multiple_correct">Multiple Correct</option>
              <option value="numerical">Numerical</option>
            </select>
          </div>
          <button class="btn btn-secondary" id="clearFilters">Clear Filters</button>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-3);">
          <span id="bankCount">${this.state.questions.length}</span> questions
        </div>

        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr><th>ID</th><th>Question</th><th>Subject / Chapter</th><th>Difficulty</th><th>Type</th><th>Actions</th></tr>
            </thead>
            <tbody id="bankQuestionRows">
              ${this.state.questions.map(q => UI.renderQuestionRow(q)).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;

    // Wire up filters
    const filters = {
      subject: '',
      difficulty: '',
      type: '',
      search: ''
    };

    const applyFilters = () => {
      const rows = document.querySelectorAll('#bankQuestionRows tr');
      let count = 0;
      rows.forEach(row => {
        const id = row.dataset.questionId;
        const q = this.state.questions.find(q => q.id === id);
        if (!q) { row.style.display = 'none'; return; }

        let show = true;
        if (filters.subject && q.subject !== filters.subject) show = false;
        if (filters.difficulty && q.difficulty !== filters.difficulty) show = false;
        if (filters.type && q.type !== filters.type) show = false;
        if (filters.search) {
          const s = filters.search.toLowerCase();
          const haystack = [q.id, q.questionText, q.chapter, q.subject].join(' ').toLowerCase();
          if (!haystack.includes(s)) show = false;
        }

        row.style.display = show ? '' : 'none';
        if (show) count++;
      });
      document.getElementById('bankCount').textContent = count;
    };

    document.getElementById('bankSearch')?.addEventListener('input', (e) => {
      filters.search = e.target.value;
      applyFilters();
    });
    document.getElementById('bankSubject')?.addEventListener('change', (e) => {
      filters.subject = e.target.value;
      applyFilters();
    });
    document.getElementById('bankDifficulty')?.addEventListener('change', (e) => {
      filters.difficulty = e.target.value;
      applyFilters();
    });
    document.getElementById('bankType')?.addEventListener('change', (e) => {
      filters.type = e.target.value;
      applyFilters();
    });
    document.getElementById('clearFilters')?.addEventListener('click', () => {
      filters.subject = ''; filters.difficulty = ''; filters.type = ''; filters.search = '';
      document.getElementById('bankSearch').value = '';
      document.getElementById('bankSubject').value = '';
      document.getElementById('bankDifficulty').value = '';
      document.getElementById('bankType').value = '';
      applyFilters();
    });

    // Import/Export
    document.getElementById('importBank')?.addEventListener('click', () => this._showImportDialog());
    document.getElementById('exportBank')?.addEventListener('click', async () => {
      const envelope = await ImportExport.exportQuestionBank();
      ImportExport.downloadJSON(envelope, `jee-question-bank-${new Date().toISOString().slice(0,10)}.json`);
      UI.showToast('Question bank exported', 'success');
    });

    // Question row actions
    document.querySelectorAll('#bankQuestionRows [data-action="view"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.closest('tr').dataset.questionId;
        this._viewQuestion(qid);
      });
    });
    document.querySelectorAll('#bankQuestionRows [data-action="add-set"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.closest('tr').dataset.questionId;
        UI.showToast('Add to set — open My Sets to create a set, then add questions', 'info');
      });
    });
    document.querySelectorAll('#bankQuestionRows [data-action="edit"]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const qid = btn.closest('tr').dataset.questionId;
        const q = this.state.questions.find(q => q.id === qid);
        if (q) UI.showToast(`Edit for ${q.id} is not yet implemented`, 'info');
      });
    });
  },

  // Render My Sets
  _renderMySets() {
    const main = document.getElementById('mainContent');

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">My Sets</h1>
        </div>
        <button class="btn btn-primary" id="newSetBtn">New Set</button>
      </div>

      <div class="panel">
        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr><th>Set Name</th><th>Subject</th><th>Questions</th><th>Updated</th><th>Actions</th></tr>
            </thead>
            <tbody id="setsList">
              ${this.state.sets.map(set => `
                <tr>
                  <td>${this._escapeHtml(set.name)}</td>
                  <td>${this._escapeHtml(set.subject)}</td>
                  <td>${set.questionIds?.length || 0}</td>
                  <td>${this.formatDate(set.updatedAt || set.createdAt)}</td>
                  <td>
                    <button class="btn btn-secondary btn-sm" data-action="start" data-set-id="${set.id}">Start Test</button>
                    <button class="btn btn-tertiary btn-sm" data-action="edit" data-set-id="${set.id}">Edit</button>
                    <button class="btn btn-tertiary btn-sm" data-action="duplicate" data-set-id="${set.id}">Duplicate</button>
                    <button class="btn btn-tertiary btn-sm" data-action="export" data-set-id="${set.id}">Export</button>
                    <button class="btn btn-danger btn-sm" data-action="delete" data-set-id="${set.id}">Delete</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      ${this.state.sets.length === 0 ? `
      <div class="empty-state">
        <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
        <h3 class="empty-state-title">No sets yet</h3>
        <p class="empty-state-text">Create your first set of questions for quick test generation.</p>
        <button class="btn btn-primary" id="newSetBtn">New Set</button>
      </div>
      ` : ''}
    `;

    document.getElementById('newSetBtn')?.addEventListener('click', () => this._showSetBuilder());

    document.querySelectorAll('[data-action="start"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const setId = btn.dataset.setId;
        TestGenerator.state.sourceType = 'saved_set';
        // Store set ID for test generation
        TestGenerator.state.selectedSetId = setId;
        Router.navigate('#custom-test');
      });
    });

    document.querySelectorAll('[data-action="delete"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const setId = btn.dataset.setId;
        UI.confirm('Delete Set', 'Are you sure you want to delete this set? Questions and test history will not be affected.', () => {
          Database.deleteSet(setId).then(() => {
            UI.showToast('Set deleted', 'success');
            this._refreshData();
            Router.navigate('#my-sets');
          });
        });
      });
    });
  },

  // Show set builder
  _showSetBuilder() {
    const main = document.getElementById('mainContent');

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">New Set</h1>
        </div>
        <button class="btn btn-secondary" id="backToSets">Back to Sets</button>
      </div>

      <div class="layout-two-column">
        <div class="layout-main">
          <div class="panel">
            <div class="panel-header">
              <h3>Set Details</h3>
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-3);">
              <label class="filter-label">Set Name</label>
              <input type="text" class="input" id="setName" placeholder="Enter set name">
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-3);">
              <label class="filter-label">Description</label>
              <textarea class="input" id="setDescription" rows="3" placeholder="Optional description"></textarea>
            </div>
            <div class="filter-group" style="margin-bottom: var(--space-3);">
              <label class="filter-label">Subject</label>
              <select class="input" id="setSubject">
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Biology">Biology</option>
              </select>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <h3>Select Questions</h3>
            </div>
            <div class="filters-bar" style="margin-bottom: var(--space-3);">
              <div class="filter-group flex-1">
                <label class="filter-label">Search</label>
                <input type="text" class="input" id="setSearch" placeholder="Search questions...">
              </div>
              <button class="btn btn-secondary btn-sm" id="setSelectAll">Select All Filtered</button>
            </div>
            <div class="table-wrapper" style="max-height: 400px; overflow-y: auto;">
              <table class="table">
                <thead>
                  <tr><th>Select</th><th>ID</th><th>Question</th><th>Chapter</th><th>Difficulty</th></tr>
                </thead>
                <tbody id="setQuestionRows">
                  ${this.state.questions.filter(q => q.subject === 'Physics' && q.enabled !== false).map(q => `
                    <tr>
                      <td><input type="checkbox" class="set-q-checkbox" data-qid="${q.id}"></td>
                      <td>${this._escapeHtml(q.id)}</td>
                      <td>${this._escapeHtml(q.questionText.substring(0, 60))}${q.questionText.length > 60 ? '…' : ''}</td>
                      <td>${this._escapeHtml(q.chapter)}</td>
                      <td>${UI.getDifficultyBadge(q.difficulty)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="layout-sidebar">
          <div class="panel">
            <div class="panel-header">
              <h3>Selected</h3>
            </div>
            <div id="setSelectedCount" style="font-size: var(--text-lg); font-weight: 600; text-align: center; margin-bottom: var(--space-4);">0</div>
            <button class="btn btn-primary btn-lg" id="saveSetBtn" disabled>Save Set</button>
          </div>
        </div>
      </div>
    `;

    let selectedQids = new Set();

    const updateSelection = () => {
      document.getElementById('setSelectedCount').textContent = selectedQids.size;
      document.getElementById('saveSetBtn').disabled = selectedQids.size === 0;
    };

    // Search
    document.getElementById('setSearch')?.addEventListener('input', (e) => {
      const search = e.target.value.toLowerCase();
      const rows = document.querySelectorAll('#setQuestionRows tr');
      rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(search) ? '' : 'none';
      });
    });

    // Select all filtered
    document.getElementById('setSelectAll')?.addEventListener('click', () => {
      document.querySelectorAll('.set-q-checkbox:not(:disabled)').forEach(cb => {
        cb.checked = true;
        selectedQids.add(cb.dataset.qid);
      });
      updateSelection();
    });

    // Individual checkboxes
    document.querySelectorAll('.set-q-checkbox').forEach(cb => {
      cb.addEventListener('change', () => {
        if (cb.checked) selectedQids.add(cb.dataset.qid);
        else selectedQids.delete(cb.dataset.qid);
        updateSelection();
      });
    });

    // Subject change (re-render questions)
    document.getElementById('setSubject')?.addEventListener('change', (e) => {
      const rows = document.getElementById('setQuestionRows');
      const subQuestions = this.state.questions.filter(q => q.subject === e.target.value && q.enabled !== false);
      rows.innerHTML = subQuestions.map(q => `
        <tr>
          <td><input type="checkbox" class="set-q-checkbox" data-qid="${q.id}"></td>
          <td>${this._escapeHtml(q.id)}</td>
          <td>${this._escapeHtml(q.questionText.substring(0, 60))}${q.questionText.length > 60 ? '…' : ''}</td>
          <td>${this._escapeHtml(q.chapter)}</td>
          <td>${UI.getDifficultyBadge(q.difficulty)}</td>
        </tr>
      `).join('');

      // Re-wire checkboxes
      document.querySelectorAll('.set-q-checkbox').forEach(cb => {
        cb.addEventListener('change', () => {
          if (cb.checked) selectedQids.add(cb.dataset.qid);
          else selectedQids.delete(cb.dataset.qid);
          updateSelection();
        });
      });
    });

    // Save set
    document.getElementById('saveSetBtn')?.addEventListener('click', async () => {
      const name = document.getElementById('setName').value.trim();
      const description = document.getElementById('setDescription').value.trim();
      const subject = document.getElementById('setSubject').value;

      if (!name) {
        UI.showToast('Set name is required', 'error');
        return;
      }

      const set = {
        id: Schema.generateId('SET'),
        name,
        description,
        subject,
        examMode: 'custom',
        questionIds: Array.from(selectedQids),
        defaultConfig: {
          durationMinutes: 60,
          difficulty: 'Mixed',
          shuffleQuestions: true
        },
        createdAt: Date.now(),
        updatedAt: Date.now()
      };

      try {
        await Database.putSet(set);
        UI.showToast('Set saved', 'success');
        this._refreshData();
        Router.navigate('#my-sets');
      } catch (err) {
        UI.showToast('Failed to save set: ' + err.message, 'error');
      }
    });

    document.getElementById('backToSets')?.addEventListener('click', () => Router.navigate('#my-sets'));
  },

  // Render Revision
  async _renderRevision() {
    const main = document.getElementById('mainContent');

    const queues = await Revision.getAllRevisionQueues();

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Revision</h1>
        </div>
        <p class="page-subtitle">Smart revision based on your attempt history</p>
      </div>

      <div class="content-grid content-grid-4">
        ${Object.entries(queues).map(([pool, data]) => UI.renderMetricCard(
          data.name,
          data.count,
          'Questions',
          pool === 'wrong' || pool === 'due' ? 'alert' : ''
        )).join('')}
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>Revision Categories</h3>
        </div>
        ${UI.renderReviewFilters('wrong')}
        <div id="revisionContainer" style="margin-top: var(--space-4);">
          <!-- Revision items will be rendered here -->
        </div>
      </div>
    `;

    // Default to wrong questions
    this._renderRevisionPool('wrong');

    document.querySelectorAll('.review-filter').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.review-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._renderRevisionPool(btn.dataset.filter);
      });
    });
  },

  // Render revision pool
  async _renderRevisionPool(pool) {
    const container = document.getElementById('revisionContainer');
    if (!container) return;

    let questions = [];
    if (pool === 'due') {
      questions = await Database.getDueRevisionQuestions();
    } else if (pool === 'unattempted') {
      questions = await Revision.getPoolQuestions('unattempted');
    } else {
      questions = await Revision.getPoolQuestions(pool);
    }

    if (questions.length === 0) {
      container.innerHTML = `
        <div class="empty-state" style="padding: var(--space-4);">
          <p style="color: var(--text-muted);">No questions in this pool yet.</p>
        </div>
      `;
      return;
    }

    const items = questions.map(q => `
      <div class="chapter-row" data-question-id="${q.id}">
        <div class="chapter-row-info">
          <div class="chapter-row-name">${this._escapeHtml(q.questionText.substring(0, 80))}${q.questionText.length > 80 ? '…' : ''}</div>
          <div class="chapter-row-meta">
            <span>${q.subject}</span>
            <span>${q.chapter}</span>
            <span>${UI.getDifficultyBadge(q.difficulty)}</span>
          </div>
        </div>
        <div class="chapter-row-actions">
          <button class="btn btn-primary btn-sm" data-action="practice-q" data-qid="${q.id}">Practice</button>
          <button class="btn btn-secondary btn-sm" data-action="view-q" data-qid="${q.id}">View</button>
        </div>
      </div>
    `).join('');

    container.innerHTML = items;

    document.querySelectorAll('[data-action="practice-q"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        // Create a single-question test
        TestGenerator.state.sourceType = 'chapter_selection';
        TestGenerator.state.subject = questions.find(q => q.id === qid).subject;
        TestGenerator.state.selectedChapters = [questions.find(q => q.id === qid).chapter];
        TestGenerator.state.questionCount = 1;
        Router.navigate('#custom-test');
      });
    });

    document.querySelectorAll('[data-action="view-q"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        this._viewQuestion(qid);
      });
    });
  },

  // View single question
  _viewQuestion(qid) {
    const question = this.state.questions.find(q => q.id === qid);
    if (!question) return;

    UI.createDialog('Question Details', `
      <div style="font-size: var(--text-md); line-height: var(--leading-relaxed); margin-bottom: var(--space-4);">
        ${this._escapeHtml(question.questionText)}
      </div>
      <div style="margin-bottom: var(--space-4);">
        <strong>ID:</strong> ${this._escapeHtml(question.id)}<br>
        <strong>Subject:</strong> ${question.subject}<br>
        <strong>Chapter:</strong> ${question.chapter}<br>
        <strong>Topic:</strong> ${question.topic}<br>
        <strong>Type:</strong> ${question.type}<br>
        <strong>Difficulty:</strong> ${UI.getDifficultyBadge(question.difficulty)}<br>
        <strong>Marks:</strong> +${question.marks?.correct} / ${question.marks?.incorrect}
      </div>
      <div style="margin-bottom: var(--space-4);">
        <strong>Correct Answer:</strong><br>
        ${question.type === 'single_correct' || question.type === 'multiple_correct'
          ? (question.correctOptionIds || []).map(id => {
              const opt = question.options?.find(o => o.id === id);
              return `<span class="badge badge-success">${id}: ${opt?.text}</span>`;
            }).join(' ')
          : question.numericalAnswer?.value}
      </div>
      ${question.solutionText ? `
      <div>
        <strong>Solution:</strong><br>
        <div style="background: var(--surface-2); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--border);">
          ${this._escapeHtml(question.solutionText)}
        </div>
      </div>
      ` : ''}
    `, [
      { label: 'Close', action: 'close', class: 'btn-secondary' }
    ]);
  },

  // Render Analytics
  async _renderAnalytics() {
    const main = document.getElementById('mainContent');

    const overview = await Analytics.calculateOverviewMetrics();
    const subjects = await Analytics.calculateSubjectPerformance();
    const difficulties = await Analytics.calculateDifficultyPerformance();

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <h1 class="page-title">Analytics</h1>
        </div>
        <p class="page-subtitle">Your practice performance</p>
      </div>

      <div class="content-grid content-grid-4">
        ${UI.renderMetricCard('Tests Attempted', overview.totalTests)}
        ${UI.renderMetricCard('Questions Attempted', overview.totalQuestions)}
        ${UI.renderMetricCard('Overall Accuracy', overview.overallAccuracy + '%')}
        ${UI.renderMetricCard('Avg Time/Question', overview.avgTimePerQuestion ? Math.round(overview.avgTimePerQuestion / 1000) + 's' : '—')}
      </div>

      <div class="content-grid">
        <div class="panel" style="grid-column: span 2;">
          <div class="panel-header">
            <h3>Performance by Subject</h3>
          </div>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            ${subjects.map(s => `
              <div style="padding: var(--space-3); background: var(--surface-2); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-2);">
                  <span style="font-weight: 500;">${s.subject}</span>
                  <span class="tabular-nums">${s.accuracy}%</span>
                </div>
                ${UI.renderProgressBar(s.accuracy, s.accuracy >= 70 ? 'success' : s.accuracy >= 40 ? 'warning' : 'danger')}
                <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-1);">
                  ${s.correct} correct • ${s.incorrect} incorrect • ${s.tests} tests
                </div>
              </div>
            `).join('')}
            ${subjects.length === 0 ? '<p style="color: var(--text-muted); text-align: center; padding: var(--space-4);">No data yet</p>' : ''}
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h3>Difficulty Analysis</h3>
          </div>
          <div style="display: flex; flex-direction: column; gap: var(--space-3);">
            ${difficulties.map(d => `
              <div style="padding: var(--space-3); background: var(--surface-2); border-radius: var(--radius-md);">
                <div style="display: flex; justify-content: space-between; margin-bottom: var(--space-2);">
                  <span>${UI.getDifficultyBadge(d.difficulty)}</span>
                  <span class="tabular-nums">${d.accuracy}%</span>
                </div>
                ${UI.renderProgressBar(d.accuracy, d.accuracy >= 70 ? 'success' : d.accuracy >= 40 ? 'warning' : 'danger')}
                <div style="font-size: var(--text-xs); color: var(--text-muted); margin-top: var(--space-1);">
                  ${d.correct} / ${d.total} correct
                </div>
              </div>
            `).join('')}
            ${difficulties.length === 0 ? '<p style="color: var(--text-muted); text-align: center; padding: var(--space-4);">No data yet</p>' : ''}
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>Recent Test History</h3>
        </div>
        <div class="table-wrapper">
          <table class="table">
            <thead>
              <tr><th>Test</th><th>Subject</th><th>Date</th><th>Score</th><th>Accuracy</th><th>Status</th></tr>
            </thead>
            <tbody>
              ${this.state.attempts
                .filter(a => ['submitted', 'timed_out'].includes(a.status))
                .sort((a, b) => (b.submittedAt || 0) - (a.submittedAt || 0))
                .slice(0, 10)
                .map(a => {
                  const test = this.state.tests.find(t => t.id === a.testId) || {};
                  return `
                    <tr>
                      <td>${this._escapeHtml(test.name || 'Unknown')}</td>
                      <td>${test.subject || '—'}</td>
                      <td>${this.formatDate(a.submittedAt || a.startedAt)}</td>
                      <td>${a.score || 0}/${a.maxPossibleMarks || 0}</td>
                      <td>${a.accuracy || 0}%</td>
                      <td>${UI.getStatusBadge(a.status)}</td>
                    </tr>
                  `;
                }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  },

  // Render Settings
  _renderSettings() {
    const main = document.getElementById('mainContent');
    const s = this.state.settings;

    const settingsSections = [
      { id: 'appearance', title: 'Appearance', icon: '' },
      { id: 'defaults', title: 'Test Defaults', icon: '' },
      { id: 'marking', title: 'Marking Profiles', icon: '' },
      { id: 'revision', title: 'Revision Schedule', icon: '' },
      { id: 'data', title: 'Data Management', icon: '' },
      { id: 'danger', title: 'Danger Zone', icon: '' }
    ];

    main.innerHTML = `
      <div class="page-header">
        <div class="page-title-row">
          <button class="btn btn-secondary btn-sm" id="settingsBackBtn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
            <span>Back</span>
          </button>
          <h1 class="page-title">Settings & Backup</h1>
        </div>
        <p class="page-subtitle">Preferences, marking profiles, and data management</p>
      </div>

      <div class="settings-panel">
        <nav class="settings-side-nav">
          <div class="settings-side-title">Sections</div>
          <div class="settings-side-list">
            ${settingsSections.map(sec => `
              <button class="settings-side-item ${sec.id === 'appearance' ? 'active' : ''}" data-section="${sec.id}">
                ${this._escapeHtml(sec.title)}
              </button>
            `).join('')}
          </div>
        </nav>

        <div class="settings-content">
          <div id="settingsContentAppearance" class="settings-section">
            <div class="settings-section-title">Appearance</div>
            <div class="settings-grid">
              <div class="setting-item">
                <div class="setting-label">Theme</div>
                <div class="setting-hint">Dark theme is the default. Light theme not yet implemented.</div>
                <select class="input" id="settingTheme">
                  <option value="dark" ${s.theme === 'dark' ? 'selected' : ''}>Dark</option>
                </select>
              </div>
            </div>
          </div>

          <div id="settingsContentDefaults" class="settings-section hidden">
            <div class="settings-section-title">Test Defaults</div>
            <div class="settings-grid">
              <div class="setting-item">
                <div class="setting-label">Default Question Count</div>
                <input type="number" class="input" id="settingDefaultCount" value="${s.defaultQuestionCount}" min="1">
              </div>
              <div class="setting-item">
                <div class="setting-label">Default Duration (minutes)</div>
                <input type="number" class="input" id="settingDefaultDuration" value="${s.defaultDurationMinutes}" min="0">
              </div>
              <div class="setting-item">
                <div class="setting-label">Default Difficulty</div>
                <select class="input" id="settingDefaultDifficulty">
                  <option value="Mixed" ${s.defaultDifficulty === 'Mixed' ? 'selected' : ''}>Mixed</option>
                  <option value="Easy" ${s.defaultDifficulty === 'Easy' ? 'selected' : ''}>Easy</option>
                  <option value="Medium" ${s.defaultDifficulty === 'Medium' ? 'selected' : ''}>Medium</option>
                  <option value="Hard" ${s.defaultDifficulty === 'Hard' ? 'selected' : ''}>Hard</option>
                </select>
              </div>
              <div class="setting-item">
                <div class="setting-label">Shuffle Questions by Default</div>
                <label class="checkbox-wrapper">
                  <input type="checkbox" id="settingShuffleQ" ${s.shuffleQuestions !== false ? 'checked' : ''}>
                  <div class="checkbox-box"></div>
                </label>
              </div>
              <div class="setting-item">
                <div class="setting-label">Shuffle Options by Default</div>
                <label class="checkbox-wrapper">
                  <input type="checkbox" id="settingShuffleOpts" ${s.shuffleOptions === true ? 'checked' : ''}>
                  <div class="checkbox-box"></div>
                </label>
              </div>
              <div class="setting-item">
                <div class="setting-label">Avoid Recently Used Questions</div>
                <label class="checkbox-wrapper">
                  <input type="checkbox" id="settingAvoidRecent" ${s.avoidRecent !== false ? 'checked' : ''}>
                  <div class="checkbox-box"></div>
                </label>
              </div>
            </div>
          </div>

          <div id="settingsContentMarking" class="settings-section hidden">
            <div class="settings-section-title">Marking Profiles</div>
            <div class="settings-grid">
              <div class="setting-item">
                <div class="setting-label">Custom Mode</div>
                <div style="display: flex; gap: var(--space-3);">
                  <input type="number" class="input" style="width: 80px;" id="markCustomCorrect" value="${s.markingProfiles.custom.correct}" placeholder="+">
                  <input type="number" class="input" style="width: 80px;" id="markCustomIncorrect" value="${s.markingProfiles.custom.incorrect}" placeholder="-">
                  <input type="number" class="input" style="width: 80px;" id="markCustomUnanswered" value="${s.markingProfiles.custom.unanswered}" placeholder="0">
                </div>
                <div class="setting-hint">Correct / Incorrect / Unanswered marks</div>
              </div>
              <div class="setting-item">
                <div class="setting-label">JEE Mode</div>
                <div style="display: flex; gap: var(--space-3);">
                  <input type="number" class="input" style="width: 80px;" id="markJEECorrect" value="${s.markingProfiles.jee.correct}" placeholder="+">
                  <input type="number" class="input" style="width: 80px;" id="markJEEIncorrect" value="${s.markingProfiles.jee.incorrect}" placeholder="-">
                  <input type="number" class="input" style="width: 80px;" id="markJEEUnanswered" value="${s.markingProfiles.jee.unanswered}" placeholder="0">
                </div>
                <div class="setting-hint">Correct / Incorrect / Unanswered marks</div>
              </div>
              <div class="setting-item">
                <div class="setting-label">NEET Mode</div>
                <div style="display: flex; gap: var(--space-3);">
                  <input type="number" class="input" style="width: 80px;" id="markNEETCorrect" value="${s.markingProfiles.neet.correct}" placeholder="+">
                  <input type="number" class="input" style="width: 80px;" id="markNEETIncorrect" value="${s.markingProfiles.neet.incorrect}" placeholder="-">
                  <input type="number" class="input" style="width: 80px;" id="markNEETUnanswered" value="${s.markingProfiles.neet.unanswered}" placeholder="0">
                </div>
                <div class="setting-hint">Correct / Incorrect / Unanswered marks</div>
              </div>
            </div>
          </div>

          <div id="settingsContentRevision" class="settings-section hidden">
            <div class="settings-section-title">Revision Schedule</div>
            <div class="settings-grid">
              <div class="setting-item">
                <div class="setting-label">First Correct Review (days)</div>
                <input type="number" class="input" id="revFirst" value="${s.revisionIntervals.first}" min="1">
              </div>
              <div class="setting-item">
                <div class="setting-label">Second Correct Review (days)</div>
                <input type="number" class="input" id="revSecond" value="${s.revisionIntervals.second}" min="1">
              </div>
              <div class="setting-item">
                <div class="setting-label">Third Correct Review (days)</div>
                <input type="number" class="input" id="revThird" value="${s.revisionIntervals.third}" min="1">
              </div>
              <div class="setting-item">
                <div class="setting-label">Mastery Threshold (consecutive correct)</div>
                <input type="number" class="input" id="revMastery" value="${s.revisionIntervals.masteryThreshold}" min="1">
              </div>
            </div>
          </div>

          <div id="settingsContentData" class="settings-section hidden">
            <div class="settings-section-title">Data Management</div>
            <div class="settings-grid">
              <div class="setting-item">
                <div class="setting-label">Export Full Backup</div>
                <button class="btn btn-secondary" id="backupExport">Export Backup</button>
                <div class="setting-hint">Download all questions, sets, attempts, and settings as JSON</div>
              </div>
              <div class="setting-item">
                <div class="setting-label">Import Backup</div>
                <button class="btn btn-secondary" id="backupImport">Import Backup</button>
                <div class="setting-hint">Restore from a previously exported backup</div>
              </div>
              <div class="setting-item">
                <div class="setting-label">Export Question Bank</div>
                <button class="btn btn-secondary" id="qbankExport">Export Questions</button>
                <div class="setting-hint">Download all questions as JSON</div>
              </div>
            </div>
          </div>

          <div id="settingsContentDanger" class="settings-section hidden setting-danger-zone">
            <div class="setting-danger-title">Danger Zone</div>
            <button class="btn btn-danger" id="clearAllData">Clear All Data</button>
            <div class="setting-hint" style="margin-top: var(--space-2);">This deletes all questions, sets, tests, attempts, and revision history. Export a backup first.</div>
          </div>
        </div>
      </div>
    `;

    // Wire up back button
    document.getElementById('settingsBackBtn')?.addEventListener('click', () => {
      Router.navigate('#dashboard');
    });

    // Wire up side nav section switching
    const sectionMap = {
      appearance: 'settingsContentAppearance',
      defaults: 'settingsContentDefaults',
      marking: 'settingsContentMarking',
      revision: 'settingsContentRevision',
      data: 'settingsContentData',
      danger: 'settingsContentDanger'
    };

    const navItems = document.querySelectorAll('.settings-side-item');
    navItems.forEach(item => {
      item.addEventListener('click', () => {
        const section = item.dataset.section;
        // Update active nav
        navItems.forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        // Show/hide content sections
        Object.values(sectionMap).forEach(id => {
          document.getElementById(id)?.classList.add('hidden');
        });
        document.getElementById(sectionMap[section])?.classList.remove('hidden');
      });
    });

    // Save settings on change
    const saveSetting = (key, getter) => {
      const el = document.getElementById(key);
      if (el) {
        el.addEventListener('change', async () => {
          const value = getter(el);
          this.state.settings[key] = value;
          await Database.putSetting(key, value);
          UI.showToast('Setting saved', 'success');
        });
      }
    };

    saveSetting('settingTheme', el => el.value);
    saveSetting('settingDefaultCount', el => parseInt(el.value) || 30);
    saveSetting('settingDefaultDuration', el => parseInt(el.value) || 60);
    saveSetting('settingDefaultDifficulty', el => el.value);
    saveSetting('settingShuffleQ', el => el.checked);
    saveSetting('settingShuffleOpts', el => el.checked);
    saveSetting('settingAvoidRecent', el => el.checked);

    // Marking profiles
    const saveMarking = (prefix, profile) => {
      const correct = document.getElementById(`mark${prefix}Correct`);
      const incorrect = document.getElementById(`mark${prefix}Incorrect`);
      const unanswered = document.getElementById(`mark${prefix}Unanswered`);
      [correct, incorrect, unanswered].forEach(el => {
        el?.addEventListener('change', async () => {
          this.state.settings.markingProfiles[profile] = {
            correct: parseInt(correct.value) || 0,
            incorrect: parseInt(incorrect.value) || 0,
            unanswered: parseInt(unanswered.value) || 0,
            scoringRule: 'all_or_nothing'
          };
          await Database.putSetting('markingProfiles', this.state.settings.markingProfiles);
          UI.showToast('Marking profile saved', 'success');
        });
      });
    };
    saveMarking('Custom', 'custom');
    saveMarking('JEE', 'jee');
    saveMarking('NEET', 'neet');

    // Revision intervals
    ['revFirst', 'revSecond', 'revThird', 'revMastery'].forEach(id => {
      document.getElementById(id)?.addEventListener('change', async () => {
        this.state.settings.revisionIntervals = {
          first: parseInt(document.getElementById('revFirst').value) || 1,
          second: parseInt(document.getElementById('revSecond').value) || 3,
          third: parseInt(document.getElementById('revThird').value) || 7,
          masteryThreshold: parseInt(document.getElementById('revMastery').value) || 3
        };
        await Database.putSetting('revisionIntervals', this.state.settings.revisionIntervals);
        Revision.updateIntervals(this.state.settings.revisionIntervals);
        UI.showToast('Revision schedule saved', 'success');
      });
    });

    // Backup/export
    document.getElementById('backupExport')?.addEventListener('click', async () => {
      const envelope = await ImportExport.exportFullBackup();
      ImportExport.downloadJSON(envelope, `jee-full-backup-${new Date().toISOString().slice(0,10)}.json`);
      UI.showToast('Full backup exported', 'success');
    });

    document.getElementById('backupImport')?.addEventListener('click', () => this._showImportDialog('backup'));

    document.getElementById('qbankExport')?.addEventListener('click', async () => {
      const envelope = await ImportExport.exportQuestionBank();
      ImportExport.downloadJSON(envelope, `jee-question-bank-${new Date().toISOString().slice(0,10)}.json`);
      UI.showToast('Question bank exported', 'success');
    });

    // Clear all data
    document.getElementById('clearAllData')?.addEventListener('click', () => {
      UI.confirm('Clear All Data', 'This will permanently delete ALL data: questions, sets, tests, attempts, and revision history. This cannot be undone. Export a backup first.', async () => {
        for (const store of Object.values(Schema.STORES)) {
          await Database.clearStore(store);
        }
        UI.showToast('All data cleared', 'warning');
        Router.navigate('#dashboard');
      }, () => {});
    });
  },

  // Show import dialog
  _showImportDialog(type = 'question-bank') {
    const dialog = document.createElement('div');
    dialog.className = 'dialog-overlay';
    dialog.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="importTitle">
        <div class="dialog-header">
          <h3 id="importTitle">Import Questions</h3>
          <button class="dialog-close" aria-label="Close">&times;</button>
        </div>
        <div class="dialog-body">
          <p style="margin-bottom: var(--space-3);">Select a JSON question file to import.</p>
          <p style="font-size: var(--text-sm); color: var(--text-muted); margin-bottom: var(--space-3);">
            <strong>Note:</strong> PDF files are not imported here. Convert PDF questions to the app's JSON format separately, then import the JSON file.
          </p>
          <input type="file" id="importFile" accept=".json" style="width: 100%; padding: var(--space-3); background: var(--surface-2); border: 1px solid var(--border); border-radius: var(--radius-md);">
          <button class="btn btn-primary" id="importPreviewBtn" style="margin-top: var(--space-3); width: 100%;" disabled>Preview Import</button>
          <div id="importPreview" style="margin-top: var(--space-3);"></div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-secondary" id="importCancel">Cancel</button>
          <button class="btn btn-primary" id="importDownloadSchema" style="margin-right: auto;">Download Schema Example</button>
        </div>
      </div>
    `;

    const fileInput = dialog.querySelector('#importFile');
    const previewBtn = dialog.querySelector('#importPreviewBtn');
    const previewContainer = dialog.querySelector('#importPreview');

    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      ImportExport.setPreviewFile(file);
      previewBtn.disabled = false;

      try {
        if (type === 'question-bank') {
          const result = await ImportExport.previewQuestionBankImport(file);
          if (result.valid) {
            const p = result.preview;
            previewContainer.innerHTML = `
              <div style="padding: var(--space-3); background: var(--surface-2); border-radius: var(--radius-md); border: 1px solid var(--border);">
                <div style="font-weight: 600; margin-bottom: var(--space-2);">${p.fileName}</div>
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: var(--space-2); font-size: var(--text-sm); margin-bottom: var(--space-3);">
                  <div>Total: ${p.totalRecords}</div>
                  <div>Valid: ${p.validRecords}</div>
                  <div>Invalid: ${p.invalidRecords}</div>
                  <div>Duplicates: ${p.duplicates}</div>
                  <div>Conflicts: ${p.conflicts}</div>
                </div>
                ${p.conflicts > 0 ? `<div style="color: var(--warning); font-size: var(--text-xs);">⚠ ${p.conflicts} ID conflicts detected - you'll be asked to resolve them</div>` : ''}
                ${p.invalidRecords > 0 ? `<div style="color: var(--danger); font-size: var(--text-xs);">⚠ ${p.invalidRecords} invalid records</div>` : ''}
              </div>
            `;
          } else {
            previewContainer.innerHTML = `<div style="color: var(--danger); padding: var(--space-3);">${result.errors.join('<br>')}</div>`;
          }
        }
      } catch (err) {
        previewContainer.innerHTML = `<div style="color: var(--danger); padding: var(--space-3);">${err.message}</div>`;
      }
    });

    previewBtn.addEventListener('click', async () => {
      const file = fileInput.files[0];
      if (!file) return;

      try {
        if (type === 'question-bank') {
          const result = await ImportExport.previewQuestionBankImport(file);
          if (!result.valid) {
            UI.showToast('Import validation failed', 'error');
            return;
          }

          // Show conflict resolution dialog if needed
          if (result.preview.conflicts > 0) {
            this._showConflictResolution(result.preview, file);
          } else {
            await ImportExport.executeQuestionBankImport({ conflictResolution: 'skip' });
            UI.showToast('Import completed', 'success');
            this._refreshData();
            dialog.remove();
            Router.navigate('#question-bank');
          }
        }
      } catch (err) {
        UI.showToast('Import failed: ' + err.message, 'error');
      }
    });

    dialog.querySelector('#importDownloadSchema')?.addEventListener('click', () => {
      ImportExport.downloadSchemaExample();
    });

    dialog.querySelector('#importCancel')?.addEventListener('click', () => dialog.remove());
    dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.remove());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.remove(); });

    document.body.appendChild(dialog);
  },

  // Show conflict resolution
  _showConflictResolution(preview, file) {
    const dialog = document.createElement('div');
    dialog.className = 'dialog-overlay';
    dialog.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="conflictTitle">
        <div class="dialog-header">
          <h3 id="conflictTitle">Resolve ID Conflicts</h3>
          <button class="dialog-close" aria-label="Close">&times;</button>
        </div>
        <div class="dialog-body">
          <p>${preview.conflicts} questions have IDs that already exist in the bank with different content.</p>
          <div style="max-height: 300px; overflow-y: auto; margin-bottom: var(--space-4);">
            ${preview.conflictDetails.slice(0, 10).map(c => `
              <div style="padding: var(--space-2); background: var(--surface-2); border-radius: var(--radius-md); margin-bottom: var(--space-2); font-size: var(--text-sm);">
                <strong>${this._escapeHtml(c.id)}</strong><br>
                <span style="color: var(--text-muted);">Existing: ${c.existing.questionText?.substring(0, 50) || '—'}</span><br>
                <span style="color: var(--text-secondary);">Incoming: ${c.incoming.questionText?.substring(0, 50) || '—'}</span>
              </div>
            `).join('')}
            ${preview.conflicts > 10 ? `<p style="font-size: var(--text-xs); color: var(--text-muted);">... and ${preview.conflicts - 10} more</p>` : ''}
          </div>
          <div style="margin-bottom: var(--space-3);">
            <label style="font-weight: 500;">How to handle conflicts?</label><br>
            <label class="checkbox-wrapper" style="display: block; margin-bottom: var(--space-1);">
              <input type="radio" name="conflictResolution" value="skip" checked>
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Skip existing records (default)</span>
            </label>
            <label class="checkbox-wrapper" style="display: block; margin-bottom: var(--space-1);">
              <input type="radio" name="conflictResolution" value="replace">
              <div class="checkbox-box"></div>
              <span class="checkbox-label">Replace existing records with imported content</span>
            </label>
          </div>
        </div>
        <div class="dialog-footer">
          <button class="btn btn-secondary" id="conflictCancel">Cancel</button>
          <button class="btn btn-primary" id="conflictConfirm">Import</button>
        </div>
      </div>
    `;

    dialog.querySelector('#conflictConfirm')?.addEventListener('click', async () => {
      const resolution = dialog.querySelector('input[name="conflictResolution"]:checked').value;
      try {
        await ImportExport.executeQuestionBankImport({ conflictResolution: resolution });
        UI.showToast('Import completed', 'success');
        this._refreshData();
        dialog.remove();
        Router.navigate('#question-bank');
      } catch (err) {
        UI.showToast('Import failed: ' + err.message, 'error');
      }
    });

    dialog.querySelector('#conflictCancel')?.addEventListener('click', () => dialog.remove());
    dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.remove());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.remove(); });

    document.body.appendChild(dialog);
  },

  // Escape HTML helper
  _escapeHtml(text) {
    if (text == null) return '';
    const div = document.createElement('div');
    div.textContent = String(text);
    return div.innerHTML;
  }
};

// Start application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});

// Export for global access
window.App = App;