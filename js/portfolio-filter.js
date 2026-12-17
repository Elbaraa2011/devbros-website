/**
 * PortfolioFilter: case studies are plain HTML on work.html, so they show
 * instantly with no loading state. The tabs just show or hide cards.
 */
export class PortfolioFilter {
  constructor({ root = document } = {}) {
    this.filterBar = root.querySelector('[data-filter-bar]');
    this.cards = [...root.querySelectorAll('[data-projects-container] [data-category]')];
    this.filterBar?.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-tab');
      if (btn) this.apply(btn);
    });
  }

  apply(btn) {
    const category = btn.dataset.category;
    this.filterBar.querySelectorAll('.filter-tab').forEach((tab) => {
      const active = tab === btn;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    this.cards.forEach((card) => {
      card.hidden = category !== 'All' && card.dataset.category !== category;
    });
  }
}
