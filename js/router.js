/**
 * JEE Practice Lab — Router
 * Client-side routing for single-page application
 */

const Router = {
  routes: new Map(),
  currentRoute: null,
  currentParams: {},
  beforeHooks: [],

  // Register a route
  add(path, handler) {
    // Convert path pattern to regex
    const pattern = path
      .replace(/:([^/]+)/g, '(?<$1>[^/]+)')
      .replace(/\*/g, '.*');
    const regex = new RegExp(`^${pattern}$`);

    this.routes.set(path, { regex, handler, pattern: path });
  },

  // Add before navigation hook
  beforeEach(hook) {
    this.beforeHooks.push(hook);
  },

  // Navigate to a route
  async navigate(path, replace = false) {
    // Run before hooks
    for (const hook of this.beforeHooks) {
      const result = await hook(path, this.currentRoute);
      if (result === false) return; // Navigation cancelled
    }

    // Find matching route
    for (const [routePath, route] of this.routes) {
      const match = path.match(route.regex);
      if (match) {
        this.currentParams = match.groups || {};
        this.currentRoute = path;

        // Update browser history
        if (replace) {
          history.replaceState({ path }, '', path);
        } else {
          history.pushState({ path }, '', path);
        }

        // Update UI
        this._updateActiveNav(path);
        this._updatePageTitle(path);

        // Call handler
        await route.handler(this.currentParams, path);

        // Scroll to top
        window.scrollTo(0, 0);
        return;
      }
    }

    // No route found - redirect to dashboard
    this.navigate('#dashboard', true);
  },

  // Handle browser back/forward
  _onPopState(event) {
    const path = event.state?.path || window.location.hash || '#dashboard';
    this.navigate(path, true);
  },

  // Start router
  start() {
    window.addEventListener('popstate', this._onPopState.bind(this));

    // Handle initial load
    const hash = window.location.hash || '#dashboard';
    this.navigate(hash, true);

    // Handle nav clicks (links and buttons)
    document.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (link) {
        e.preventDefault();
        this.navigate(link.getAttribute('href'));
        return;
      }
      const btn = e.target.closest('button[data-route]');
      if (btn) {
        e.preventDefault();
        this.navigate('#' + btn.dataset.route);
      }
    });
  },

  // Update active nav item
  _updateActiveNav(path) {
    document.querySelectorAll('.nav-item').forEach(item => {
      const href = item.getAttribute('href') || item.dataset.route;
      if (href) {
        const routePath = href.startsWith('#') ? href : `#${href}`;
        const isActive = this._matchRoute(routePath, path);
        item.classList.toggle('active', isActive);
      }
    });
  },

  // Check if nav item matches current route
  _matchRoute(navPath, currentPath) {
    if (navPath === currentPath) return true;

    // Check if current path starts with nav path (for nested routes)
    if (currentPath.startsWith(navPath + '/')) return true;

    // Special case: subject routes
    if (navPath === '#subject' && currentPath.startsWith('#subject/')) return true;

    return false;
  },

  // Update page title and breadcrumb
  _updatePageTitle(path) {
    const titles = {
      '#dashboard': 'Dashboard',
      '#subjects': 'Subjects',
      '#jee-practice': 'JEE Practice',
      '#neet-practice': 'NEET Practice',
      '#mock-tests': 'Mock Tests',
      '#custom-test': 'Custom Test',
      '#question-bank': 'Question Bank',
      '#my-sets': 'My Sets',
      '#revision': 'Revision',
      '#analytics': 'Analytics',
      '#settings': 'Settings & Backup',
      '#exam': 'Examination'
    };

    let title = 'Dashboard';
    let breadcrumb = '';

    // Find matching title
    for (const [route, t] of Object.entries(titles)) {
      if (this._matchRoute(route, path)) {
        title = t;
        break;
      }
    }

    // Special handling for subject routes
    if (path.startsWith('#subject/')) {
      const subject = path.split('/')[1];
      title = subject.charAt(0).toUpperCase() + subject.slice(1);
      breadcrumb = '<span class="breadcrumb-separator">/</span><span class="breadcrumb-current">Subjects</span>';
    } else if (path !== '#dashboard') {
      breadcrumb = '<span class="breadcrumb-separator">/</span><span class="breadcrumb-current">' + title + '</span>';
    }

    document.getElementById('pageTitle').textContent = title;
    document.getElementById('breadcrumb').innerHTML = breadcrumb;
  },

  // Get current route
  getRoute() {
    return this.currentRoute;
  },

  // Get current params
  getParams() {
    return { ...this.currentParams };
  },

  // Generate URL for route
  url(path, params = {}) {
    let url = path;
    for (const [key, value] of Object.entries(params)) {
      url = url.replace(`:${key}`, value);
    }
    return url;
  }
};

window.Router = Router;// cache-bust: 1796642729
// cache-bust v4: 1796642743600113100
// cache-bust v5: 1796642799630537200
