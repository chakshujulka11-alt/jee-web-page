/**
 * JEE Practice Lab — Timer
 * Accurate countdown timer using absolute deadline, persists to IndexedDB
 */

const Timer = {
  // Timer state
  state: {
    deadlineAt: null,      // Absolute timestamp when test ends
    startedAt: null,       // When timer was started
    durationMs: null,      // Original duration in ms
    intervalId: null,      // Display update interval
    isRunning: false,
    isPaused: false,
    pausedAt: null,        // When paused (for visibilitychange)
    pausedRemaining: null, // Remaining time when paused
    onTick: null,          // Callback for display updates
    onExpire: null,        // Callback when timer reaches zero
    onWarning: null        // Callback for warning thresholds
  },

  // Warning thresholds (in ms)
  WARNING_THRESHOLDS: {
    fiveMin: 5 * 60 * 1000,
    oneMin: 1 * 60 * 1000,
    tenSec: 10 * 1000
  },

  // Warning flags to prevent duplicate callbacks
  warningsFired: {
    fiveMin: false,
    oneMin: false,
    tenSec: false
  },

  // Initialize timer for a new test
  start(durationMinutes, onTick, onExpire, onWarning) {
    this.stop(); // Clear any existing timer

    this.state.durationMs = durationMinutes * 60 * 1000;
    this.state.startedAt = Date.now();
    this.state.deadlineAt = this.state.startedAt + this.state.durationMs;
    this.state.onTick = onTick;
    this.state.onExpire = onExpire;
    this.state.onWarning = onWarning;
    this.state.isRunning = true;
    this.state.isPaused = false;
    this.resetWarnings();

    // Save to IndexedDB (will be called by exam engine)
    this._startDisplayInterval();
    this._updateDisplay();

    return {
      startedAt: this.state.startedAt,
      deadlineAt: this.state.deadlineAt,
      durationMs: this.state.durationMs
    };
  },

  // Resume timer from saved deadline
  resume(deadlineAt, startedAt, onTick, onExpire, onWarning) {
    this.stop();

    this.state.deadlineAt = deadlineAt;
    this.state.startedAt = startedAt;
    this.state.durationMs = deadlineAt - startedAt;
    this.state.onTick = onTick;
    this.state.onExpire = onExpire;
    this.state.onWarning = onWarning;
    this.state.isRunning = true;
    this.state.isPaused = false;
    this.resetWarnings();

    // Check if already expired
    const now = Date.now();
    if (now >= this.state.deadlineAt) {
      this._handleExpiration();
      return { expired: true };
    }

    this._startDisplayInterval();
    this._updateDisplay();

    return { expired: false };
  },

  // Pause timer (for visibility change)
  pause() {
    if (!this.state.isRunning || this.state.isPaused) return;

    this.state.isPaused = true;
    this.state.pausedAt = Date.now();
    this.state.pausedRemaining = this.getRemainingMs();
    this._clearDisplayInterval();
  },

  // Resume from pause
  resumeFromPause() {
    if (!this.state.isRunning || !this.state.isPaused) return;

    this.state.isPaused = false;
    const pauseDuration = Date.now() - this.state.pausedAt;
    this.state.deadlineAt += pauseDuration;
    this.state.startedAt += pauseDuration;
    this._startDisplayInterval();
    this._updateDisplay();
  },

  // Stop timer completely
  stop() {
    this._clearDisplayInterval();
    this.state = {
      deadlineAt: null,
      startedAt: null,
      durationMs: null,
      intervalId: null,
      isRunning: false,
      isPaused: false,
      pausedAt: null,
      pausedRemaining: null,
      onTick: null,
      onExpire: null,
      onWarning: null
    };
    this.resetWarnings();
  },

  // Get remaining time in ms
  getRemainingMs() {
    if (!this.state.isRunning || !this.state.deadlineAt) return 0;
    const remaining = this.state.deadlineAt - Date.now();
    return Math.max(0, remaining);
  },

  // Get remaining time as formatted string
  getRemainingFormatted() {
    const ms = this.getRemainingMs();
    if (ms <= 0) return '00:00';

    const totalSeconds = Math.ceil(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  },

  // Get timer state for persistence
  getState() {
    return {
      deadlineAt: this.state.deadlineAt,
      startedAt: this.state.startedAt,
      durationMs: this.state.durationMs,
      isRunning: this.state.isRunning,
      isPaused: this.state.isPaused
    };
  },

  // Check if timer is active
  isActive() {
    return this.state.isRunning && this.state.deadlineAt && Date.now() < this.state.deadlineAt;
  },

  // Check if timer has expired
  isExpired() {
    return this.state.deadlineAt && Date.now() >= this.state.deadlineAt;
  },

  // Get progress (0-1)
  getProgress() {
    if (!this.state.durationMs || !this.state.startedAt) return 0;
    const elapsed = Date.now() - this.state.startedAt;
    return Math.min(1, Math.max(0, elapsed / this.state.durationMs));
  },

  // Add time (for exam extensions)
  addTime(minutes) {
    if (!this.state.deadlineAt) return;
    const addedMs = minutes * 60 * 1000;
    this.state.deadlineAt += addedMs;
    this.state.durationMs += addedMs;
    this._updateDisplay();
  },

  // Private: start display update interval
  _startDisplayInterval() {
    this._clearDisplayInterval();
    this.state.intervalId = setInterval(() => this._updateDisplay(), 1000);
  },

  // Private: clear display update interval
  _clearDisplayInterval() {
    if (this.state.intervalId) {
      clearInterval(this.state.intervalId);
      this.state.intervalId = null;
    }
  },

  // Private: update display and check warnings
  _updateDisplay() {
    const remaining = this.getRemainingMs();
    const formatted = this.getRemainingFormatted();
    const progress = this.getProgress();

    // Determine warning state
    let warningLevel = 'normal'; // 'normal', 'warning', 'danger'
    if (remaining <= this.WARNING_THRESHOLDS.tenSec) warningLevel = 'danger';
    else if (remaining <= this.WARNING_THRESHOLDS.oneMin) warningLevel = 'warning';
    else if (remaining <= this.WARNING_THRESHOLDS.fiveMin) warningLevel = 'warning';

    // Fire warning callbacks once
    this._checkWarnings(remaining);

    // Call tick callback
    if (this.state.onTick) {
      this.state.onTick({
        remainingMs: remaining,
        formatted,
        progress,
        warningLevel,
        deadlineAt: this.state.deadlineAt
      });
    }

    // Check expiration
    if (remaining <= 0) {
      this._handleExpiration();
    }
  },

  // Private: check and fire warning thresholds
  _checkWarnings(remaining) {
    if (!this.state.onWarning) return;

    if (remaining <= this.WARNING_THRESHOLDS.tenSec && !this.warningsFired.tenSec) {
      this.warningsFired.tenSec = true;
      this.state.onWarning('tenSec', remaining);
    } else if (remaining <= this.WARNING_THRESHOLDS.oneMin && !this.warningsFired.oneMin) {
      this.warningsFired.oneMin = true;
      this.state.onWarning('oneMin', remaining);
    } else if (remaining <= this.WARNING_THRESHOLDS.fiveMin && !this.warningsFired.fiveMin) {
      this.warningsFired.fiveMin = true;
      this.state.onWarning('fiveMin', remaining);
    }
  },

  // Private: handle timer expiration
  _handleExpiration() {
    this.stop();
    if (this.state.onExpire) {
      this.state.onExpire();
    }
  },

  // Private: reset warning flags
  resetWarnings() {
    this.warningsFired = { fiveMin: false, oneMin: false, tenSec: false };
  },

  // Format ms to HH:MM:SS for long durations
  formatDuration(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  },

  // Parse MM:SS or HH:MM:SS to ms
  parseDuration(str) {
    const parts = str.split(':').map(Number);
    if (parts.length === 2) {
      return (parts[0] * 60 + parts[1]) * 1000;
    } else if (parts.length === 3) {
      return (parts[0] * 3600 + parts[1] * 60 + parts[2]) * 1000;
    }
    return 0;
  }
};

window.Timer = Timer;