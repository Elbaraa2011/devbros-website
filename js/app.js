/**
 * DevbrosApp: main entry. Starts only the modules a page needs.
 * Design rule: no scroll-triggered animation. Content is always visible.
 */
import { ApiClient } from './api-client.js';
import { NavigationController } from './navigation-controller.js';
import { UIController } from './ui-controller.js';
import { ContactFormHandler } from './contact-form-handler.js';
import { PortfolioFilter } from './portfolio-filter.js';
import { QuoteEstimator } from './quote-estimator.js';
import { ServiceExplainer } from './service-explainer.js';

export class DevbrosApp {
  constructor() {
    this.apiClient = new ApiClient();
    this.uiController = new UIController();
  }

  static start() {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => new DevbrosApp().init());
    } else {
      new DevbrosApp().init();
    }
  }

  init() {
    new NavigationController();
    this.initThemeToggle();

    if (document.querySelector('[data-contact-form]')) {
      new ContactFormHandler({ apiClient: this.apiClient, uiController: this.uiController });
    }

    if (document.querySelector('[data-filter-bar]')) {
      new PortfolioFilter();
    }

    if (document.querySelector('[data-service]')) {
      new ServiceExplainer();
    }

    if (document.querySelector('[data-estimator]')) {
      new QuoteEstimator({ apiClient: this.apiClient, uiController: this.uiController });
    }
  }

  /** Dark is the default; the toggle flips it and remembers the choice. */
  initThemeToggle() {
    const root = document.documentElement;
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = root.dataset.theme === 'light' ? 'dark' : 'light';
        root.dataset.theme = next;
        try { localStorage.setItem('theme', next); } catch { /* private mode */ }
      });
    });
  }
}

DevbrosApp.start();
