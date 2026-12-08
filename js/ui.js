/**
 * JEE Practice Lab — UI Module
 * Rendering functions for all screens and components
 */

const UI = {
  // State
  currentRoute: 'dashboard',
  currentSubject: null,
  allQuestions: [],
  allSets: [],
  allTests: [],
  toastContainer: null,

  // Initialize UI
  init() {
    this.toastContainer = document.getElementById('toastContainer');
    this._setupEventListeners();
    this._renderSidebar();
  },

  // Setup global event listeners
  _setupEventListeners() {
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');

    sidebarToggle?.addEventListener('click', () => {
      sidebar.classList.toggle('collapsed');
      localStorage.setItem('sidebarCollapsed', sidebar.classList.contains('collapsed'));
    });

    sidebarOverlay?.addEventListener('click', () => {
      sidebar.classList.remove('open');
      sidebarOverlay.classList.remove('visible');
    });

    mobileMenuBtn?.addEventListener('click', () => {
      sidebar.classList.add('open');
      sidebarOverlay.classList.add('visible');
    });

    // Close sidebar on nav click (mobile)
    document.addEventListener('click', (e) => {
      const navItem = e.target.closest('.nav-item');
      if (navItem && window.innerWidth < 768) {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('visible');
      }
    });

    // Subjects submenu toggle
    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-route="subjects"]');
      if (trigger && trigger.tagName === 'BUTTON') {
        const submenu = document.getElementById('subjectsSubmenu');
        const expanded = trigger.getAttribute('aria-expanded') === 'true';
        trigger.setAttribute('aria-expanded', !expanded);
        submenu.style.display = expanded ? 'none' : 'block';
      }
    });

    // Keyboard navigation for sidebar
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('visible');
      }
    });
  },

  // Render sidebar navigation
  _renderSidebar() {
    const savedCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    const sidebar = document.getElementById('sidebar');
    if (savedCollapsed) sidebar.classList.add('collapsed');
  },

  // Show toast notification
  showToast(message, type = 'success', duration = 4000) {
    if (!this.toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        ${type === 'success' ? '<polyline points="20 6 9 17 4 12"/>' : ''}
        ${type === 'error' ? '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>' : ''}
        ${type === 'warning' ? '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>' : ''}
      </svg>
      <span>${this._escapeHtml(message)}</span>
    `;

    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'slideInRight 0.3s ease reverse';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // Escape HTML
  _escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  },

  // Create dialog
  createDialog(title, body, actions = []) {
    const dialog = document.createElement('div');
    dialog.className = 'dialog-overlay visible';
    dialog.innerHTML = `
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <div class="dialog-header">
          <h3 id="dialog-title">${this._escapeHtml(title)}</h3>
          <button class="dialog-close" aria-label="Close">&times;</button>
        </div>
        <div class="dialog-body">${body}</div>
        <div class="dialog-footer">
          ${actions.map(a => `<button class="btn ${a.class || 'btn-secondary'}" data-action="${a.action}">${this._escapeHtml(a.label)}</button>`).join('')}
        </div>
      </div>
    `;

    const closeBtn = dialog.querySelector('.dialog-close');
    const actionBtns = dialog.querySelectorAll('[data-action]');

    const close = () => {
      dialog.style.animation = 'fadeIn 0.2s ease reverse';
      setTimeout(() => dialog.remove(), 200);
    };

    closeBtn?.addEventListener('click', close);
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) close();
    });

    actionBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        const handler = actions.find(a => a.action === action)?.handler;
        if (handler) handler(dialog);
        close();
      });
    });

    // Focus management
    const focusable = dialog.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
    setTimeout(() => focusable?.focus(), 100);

    document.body.appendChild(dialog);
    return dialog;
  },

  // Create confirm dialog
  confirm(title, message, onConfirm, onCancel = null) {
    this.createDialog(title, `<p>${this._escapeHtml(message)}</p>`, [
      { label: 'Cancel', action: 'cancel', class: 'btn-secondary', handler: () => onCancel?.() },
      { label: 'Confirm', action: 'confirm', class: 'btn-primary', handler: onConfirm }
    ]);
  },

  // Render empty state
  renderEmptyState(container, config) {
    const { icon, title, text, actionLabel, actionHandler } = config;
    container.innerHTML = `
      <div class="empty-state">
        ${icon ? `<svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${icon}</svg>` : ''}
        <h3 class="empty-state-title">${this._escapeHtml(title)}</h3>
        <p class="empty-state-text">${this._escapeHtml(text)}</p>
        ${actionLabel ? `<button class="btn btn-primary empty-state-action" id="emptyAction">${this._escapeHtml(actionLabel)}</button>` : ''}
      </div>
    `;
    if (actionHandler) {
      document.getElementById('emptyAction')?.addEventListener('click', actionHandler);
    }
  },

  // Render loading state
  renderLoadingState(container, text = 'Loading...') {
    container.innerHTML = `
      <div class="loading-state">
        <div class="spinner"></div>
        <p class="loading-text">${this._escapeHtml(text)}</p>
      </div>
    `;
  },

  // Render error state
  renderErrorState(container, message, actionLabel = null, actionHandler = null) {
    container.innerHTML = `
      <div class="empty-state">
        <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <h3 class="empty-state-title">Error</h3>
        <p class="empty-state-text">${this._escapeHtml(message)}</p>
        ${actionLabel ? `<button class="btn btn-primary" id="errorAction">${this._escapeHtml(actionLabel)}</button>` : ''}
      </div>
    `;
    if (actionHandler) {
      document.getElementById('errorAction')?.addEventListener('click', actionHandler);
    }
  },

  // Format number with commas
  formatNumber(num) {
    return new Intl.NumberFormat().format(num);
  },

  // Format date
  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },

  // Format date time
  formatDateTime(timestamp) {
    return new Date(timestamp).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  },

  // Get difficulty badge class
  getDifficultyBadge(difficulty) {
    return `<span class="badge badge-${difficulty.toLowerCase()}">${this._escapeHtml(difficulty)}</span>`;
  },

  // Get type badge
  getTypeBadge(type) {
    const labels = {
      single_correct: 'Single Correct',
      multiple_correct: 'Multiple Correct',
      numerical: 'Numerical'
    };
    return `<span class="chip">${this._escapeHtml(labels[type] || type)}</span>`;
  },

  // Get status badge
  getStatusBadge(status) {
    const config = {
      active: { class: 'badge', label: 'Active' },
      submitted: { class: 'badge', label: 'Submitted' },
      timed_out: { class: 'badge badge-warning', label: 'Timed Out' },
      abandoned: { class: 'badge badge-danger', label: 'Abandoned' }
    };
    const c = config[status] || config.submitted;
    return `<span class="${c.class}">${this._escapeHtml(c.label)}</span>`;
  },

  // Render metric card
  renderMetricCard(label, value, sublabel = null, className = '') {
    return `
      <div class="metric-card ${className}">
        <div class="metric-label">${this._escapeHtml(label)}</div>
        <div class="metric-value tabular-nums">${this._escapeHtml(String(value))}</div>
        ${sublabel ? `<div class="metric-sublabel">${this._escapeHtml(sublabel)}</div>` : ''}
      </div>
    `;
  },

  // Render chip
  renderChip(text, options = {}) {
    const { removable = false, onRemove = null, className = '', icon = null } = options;
    const id = `chip-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    return `
      <span class="chip ${className} ${removable ? 'chip-removable' : ''}" data-chip-id="${id}">
        ${icon ? `<span>${icon}</span>` : ''}
        <span>${this._escapeHtml(text)}</span>
        ${removable ? `<button class="chip-remove" data-chip-id="${id}" aria-label="Remove">×</button>` : ''}
      </span>
    `;
  },

  // Render badge
  renderBadge(text, variant = 'default') {
    const classes = {
      default: '',
      easy: 'badge-easy',
      medium: 'badge-medium',
      hard: 'badge-hard',
      mixed: 'badge-mixed',
      success: 'badge-success',
      danger: 'badge-danger',
      warning: 'badge-warning',
      review: 'badge-review'
    };
    return `<span class="badge ${classes[variant] || ''}">${this._escapeHtml(text)}</span>`;
  },

  // Render palette button
  renderPaletteButton(number, state, isCurrent = false) {
    const stateClasses = {
      not_visited: 'not-visited',
      visited_unanswered: 'visited-unanswered',
      answered: 'answered',
      marked: 'marked',
      answered_marked: 'answered-marked'
    };
    const className = stateClasses[state] || 'not-visited';
    return `
      <button class="palette-btn ${className} ${isCurrent ? 'palette-current' : ''}"
              data-question-index="${number - 1}"
              aria-label="Question ${number}: ${state.replace('_', ' ')}">
        ${number}
      </button>
    `;
  },

  // Render palette legend
  renderPaletteLegend() {
    return `
      <div class="palette-legend">
        <span class="legend-item"><span class="legend-dot not-visited"></span>Not Visited</span>
        <span class="legend-item"><span class="legend-dot visited-unanswered"></span>Visited</span>
        <span class="legend-item"><span class="legend-dot answered"></span>Answered</span>
        <span class="legend-item"><span class="legend-dot marked"></span>Marked</span>
        <span class="legend-item"><span class="legend-dot answered-marked"></span>Answered & Marked</span>
      </div>
    `;
  },

  // Render timer display
  renderTimer(formatted, warningLevel = 'normal') {
    return `
      <div class="exam-timer ${warningLevel}">
        <span class="timer-value tabular-nums">${this._escapeHtml(formatted)}</span>
        <span class="timer-label">REMAINING</span>
      </div>
    `;
  },

  // Render autosave indicator
  renderAutosaveIndicator(state) {
    const states = {
      saved: { text: 'Saved', class: 'saved' },
      saving: { text: 'Saving…', class: 'saving' },
      error: { text: 'Save failed', class: 'error' }
    };
    const s = states[state] || states.saved;
    return `
      <div class="autosave-indicator ${s.class}">
        <span class="autosave-dot"></span>
        <span>${this._escapeHtml(s.text)}</span>
      </div>
    `;
  },

  // Render question option
  renderOption(option, index, type, selected = false, marked = false) {
    const inputType = type === 'multiple_correct' ? 'checkbox' : 'radio';
    const name = `option-${index}`; // Will be overridden by question context
    return `
      <label class="option-item ${selected ? 'selected' : ''} ${marked ? 'marked' : ''}" data-option-id="${this._escapeHtml(option.id)}">
        <input type="${inputType}" name="${name}" value="${this._escapeHtml(option.id)}" class="option-${inputType}" ${selected ? 'checked' : ''} ${marked ? 'disabled' : ''}>
        <span class="option-text">${this._escapeHtml(option.text)}</span>
      </label>
    `;
  },

  // Render numerical input
  renderNumericalInput(unit = null) {
    return `
      <div class="numerical-input-wrapper">
        <input type="text" class="input numerical-input" placeholder="Enter numeric answer" inputmode="decimal">
        ${unit ? `<span class="numerical-input-unit">Unit: ${this._escapeHtml(unit)}</span>` : ''}
      </div>
    `;
  },

  // Render exam action button
  renderExamAction(label, action, options = {}) {
    const { primary = false, danger = false, disabled = false, icon = null } = options;
    const classes = ['exam-action-btn'];
    if (primary) classes.push('primary');
    if (danger) classes.push('danger');
    return `
      <button class="${classes.join(' ')}" data-action="${action}" ${disabled ? 'disabled' : ''}>
        ${icon ? `<svg class="exam-action-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${icon}</svg>` : ''}
        <span>${this._escapeHtml(label)}</span>
      </button>
    `;
  },

  // Render review filter tabs
  renderReviewFilters(activeFilter = 'all') {
    const filters = [
      { id: 'all', label: 'All' },
      { id: 'incorrect', label: 'Incorrect' },
      { id: 'correct', label: 'Correct' },
      { id: 'unattempted', label: 'Unattempted' },
      { id: 'marked', label: 'Marked' }
    ];
    return `
      <div class="review-filters">
        ${filters.map(f => `
          <button class="review-filter ${f.id} ${activeFilter === f.id ? 'active' : ''}" data-filter="${f.id}">
            ${this._escapeHtml(f.label)}
          </button>
        `).join('')}
      </div>
    `;
  },

  // Render progress bar
  renderProgressBar(percent, variant = '') {
    return `
      <div class="progress-bar">
        <div class="progress-fill ${variant}" style="width: ${Math.max(0, Math.min(100, percent))}%"></div>
      </div>
    `;
  },

  // Render analytics bar
  renderAnalyticsBar(label, percent, value, variant = 'correct') {
    return `
      <div class="analytics-bar">
        <div class="analytics-bar-label">${this._escapeHtml(label)}</div>
        <div class="analytics-bar-track">
          <div class="analytics-bar-fill ${variant}" style="width: ${Math.max(0, Math.min(100, percent))}%"></div>
        </div>
        <div class="analytics-bar-value tabular-nums">${this._escapeHtml(String(value))}%</div>
      </div>
    `;
  },

  // Render subject card
  renderSubjectCard(subject, stats) {
    const icons = {
      Physics: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
      Chemistry: '<path d="M12 2a2 2 0 0 0-2 2v16a2 2 0 0 0 4 0V4a2 2 0 0 0-4 0z"/><path d="M2 10h20"/><path d="M2 14h20"/>',
      Mathematics: '<path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/>',
      Biology: '<path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 6v6l4 2"/>'
    };

    return `
      <div class="subject-card" data-subject="${subject}">
        <div class="subject-header">
          <div>
            <svg class="subject-icon ${subject.toLowerCase()}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
              ${icons[subject]}
            </svg>
            <h3 class="subject-title">${subject}</h3>
          </div>
        </div>
        <div class="subject-stats">
          <div class="subject-stat">
            <div class="subject-stat-label">Questions</div>
            <div class="subject-stat-value tabular-nums">${stats.totalQuestions || 0}</div>
          </div>
          <div class="subject-stat">
            <div class="subject-stat-label">Attempted</div>
            <div class="subject-stat-value tabular-nums">${stats.attempted || 0}</div>
          </div>
          <div class="subject-stat">
            <div class="subject-stat-label">Accuracy</div>
            <div class="subject-stat-value tabular-nums">${stats.accuracy || 0}%</div>
          </div>
          <div class="subject-stat">
            <div class="subject-stat-label">Due</div>
            <div class="subject-stat-value tabular-nums">${stats.due || 0}</div>
          </div>
        </div>
        <div class="subject-actions">
          <button class="btn btn-secondary btn-sm" data-action="practice">Practice</button>
          <button class="btn btn-primary btn-sm" data-action="create-test">Create Test</button>
          <button class="btn btn-tertiary btn-sm" data-action="view-chapters">Chapters</button>
        </div>
      </div>
    `;
  },

  // Render chapter row
  renderChapterRow(chapter, stats) {
    return `
      <div class="chapter-row" data-chapter="${this._escapeHtml(chapter)}">
        <div class="chapter-row-info">
          <div class="chapter-row-name">${this._escapeHtml(chapter)}</div>
          <div class="chapter-row-meta">
            <span>${stats.totalQuestions || 0} questions</span>
            <span>${stats.attempted || 0} attempted</span>
            <span>${stats.accuracy !== undefined ? stats.accuracy + '% accuracy' : '—'}</span>
            <span>${stats.due || 0} due</span>
          </div>
        </div>
        <div class="chapter-row-actions">
          <button class="btn btn-tertiary btn-sm" data-action="practice">Practice</button>
          <button class="btn btn-secondary btn-sm" data-action="create-test">Create Test</button>
          <button class="btn btn-tertiary btn-sm" data-action="view">View</button>
        </div>
      </div>
    `;
  },

  // Render test card
  renderTestCard(test, isActive = false) {
    const statusConfig = {
      active: { class: 'badge', label: 'In Progress' },
      submitted: { class: 'badge', label: 'Completed' },
      timed_out: { class: 'badge badge-warning', label: 'Timed Out' }
    };
    const status = test.attemptStatus || 'submitted';
    const s = statusConfig[status] || statusConfig.submitted;

    return `
      <div class="test-card ${isActive ? 'active' : ''}" data-test-id="${test.id}">
        <div class="test-card-header">
          <h4 class="test-card-title">${this._escapeHtml(test.name)}</h4>
          <span class="test-card-status"><span class="${s.class}">${this._escapeHtml(s.label)}</span></span>
        </div>
        <div class="test-card-meta">
          <span class="test-card-meta-item">${this._escapeHtml(test.subject)}</span>
          <span class="test-card-meta-item">${test.questionIds?.length || 0} Q</span>
          <span class="test-card-meta-item">${test.durationMinutes} min</span>
          <span class="test-card-meta-item">${this.formatDate(test.createdAt)}</span>
        </div>
        ${test.score !== undefined ? `
        <div class="test-card-stats">
          <div class="test-stat">
            <div class="test-stat-label">Score</div>
            <div class="test-stat-value tabular-nums">${test.score}/${test.maxPossibleMarks}</div>
          </div>
          <div class="test-stat">
            <div class="test-stat-label">Accuracy</div>
            <div class="test-stat-value tabular-nums ${test.accuracy >= 70 ? 'correct' : test.accuracy >= 40 ? 'warning' : 'danger'}">${test.accuracy}%</div>
          </div>
          <div class="test-stat">
            <div class="test-stat-label">Correct</div>
            <div class="test-stat-value correct tabular-nums">${test.correctCount}</div>
          </div>
          <div class="test-stat">
            <div class="test-stat-label">Incorrect</div>
            <div class="test-stat-value incorrect tabular-nums">${test.incorrectCount}</div>
          </div>
        </div>
        ` : ''}
        <div class="test-card-actions">
          ${isActive ? `
            <button class="btn btn-primary btn-sm" data-action="resume">Resume Test</button>
          ` : `
            <button class="btn btn-secondary btn-sm" data-action="review">Review</button>
            <button class="btn btn-tertiary btn-sm" data-action="retry-wrong">Retry Wrong</button>
          `}
        </div>
      </div>
    `;
  },

  // Render question row (question bank)
  renderQuestionRow(question, showActions = true) {
    return `
      <tr class="question-row" data-question-id="${question.id}">
        <td><span class="question-id">${this._escapeHtml(question.id)}</span></td>
        <td><span class="question-preview" title="${this._escapeHtml(question.questionText)}">${this._escapeHtml(question.questionText.substring(0, 80))}${question.questionText.length > 80 ? '…' : ''}</span></td>
        <td>${this._escapeHtml(question.subject)} / ${this._escapeHtml(question.chapter)}</td>
        <td>${this.getDifficultyBadge(question.difficulty)}</td>
        <td>${this.getTypeBadge(question.type)}</td>
        <td>${(question.examTags || []).map(t => this.renderChip(t)).join('')}</td>
        <td>${question.source?.year ? this._escapeHtml(String(question.source.year)) : '—'}</td>
        <td>${showActions ? `
          <div class="question-actions">
            <button class="btn btn-tertiary btn-sm" data-action="view" title="View">View</button>
            <button class="btn btn-tertiary btn-sm" data-action="add-set" title="Add to Set">Add</button>
            <button class="btn btn-tertiary btn-sm" data-action="edit" title="Edit">Edit</button>
          </div>
        ` : ''}</td>
      </tr>
    `;
  },

  // Render set card
  renderSetCard(set) {
    return `
      <div class="test-card" data-set-id="${set.id}">
        <div class="test-card-header">
          <h4 class="test-card-title">${this._escapeHtml(set.name)}</h4>
          <span class="test-card-status">${this.getDifficultyBadge(set.defaultConfig?.difficulty || 'Mixed')}</span>
        </div>
        <div class="test-card-meta">
          <span class="test-card-meta-item">${this._escapeHtml(set.subject)}</span>
          <span class="test-card-meta-item">${set.questionIds?.length || 0} questions</span>
          <span class="test-card-meta-item">${this.formatDate(set.updatedAt || set.createdAt)}</span>
        </div>
        <div class="test-card-actions">
          <button class="btn btn-primary btn-sm" data-action="start-test">Start Test</button>
          <button class="btn btn-secondary btn-sm" data-action="edit">Edit</button>
          <button class="btn btn-tertiary btn-sm" data-action="duplicate">Duplicate</button>
          <button class="btn btn-tertiary btn-sm" data-action="export">Export</button>
          <button class="btn btn-danger btn-sm" data-action="delete">Delete</button>
        </div>
      </div>
    `;
  }
};

window.UI = UI;// cache-bust v5: 1796642800241822200
