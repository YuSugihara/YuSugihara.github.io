(function () {
  // Dynamic copyright year range
  const yearEl = document.getElementById('year');
  if (yearEl) {
    const launchYear = Number(yearEl.dataset.launchYear);
    const currentYear = new Date().getFullYear();
    if (Number.isFinite(launchYear) && launchYear > 1900 && launchYear <= currentYear) {
      yearEl.textContent = launchYear === currentYear ? String(currentYear) : `${launchYear}–${currentYear}`;
    } else {
      yearEl.textContent = String(currentYear);
    }
  }

  // Subtle header shadow on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // Publications page: section tabs + paper filters
  const tabButtons = document.querySelectorAll('[data-tab-target]');
  const tabPanels = document.querySelectorAll('[data-tab-panel]');
  if (tabButtons.length && tabPanels.length) {
    const activateTab = (targetName) => {
      tabButtons.forEach((btn) => {
        const active = btn.dataset.tabTarget === targetName;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const active = panel.dataset.tabPanel === targetName;
        panel.hidden = !active;
      });
    };

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => activateTab(btn.dataset.tabTarget));
    });

    // Respect hash (#presentations) if linked directly
    if (window.location.hash === '#presentations') {
      activateTab('presentations');
    } else {
      activateTab(tabButtons[0].dataset.tabTarget);
    }
  }

  const filterButtons = document.querySelectorAll('[data-paper-filter]');
  const paperItems = document.querySelectorAll('.pub-item[data-type]');
  const yearGroups = document.querySelectorAll('.pub-year-group');

  if (filterButtons.length && paperItems.length) {
    const applyFilter = (filter) => {
      paperItems.forEach((item) => {
        const type = item.dataset.type || '';
        let match = true;
        if (filter === 'journal') match = type === 'journal';
        else if (filter === 'preprint') match = type === 'preprint';

        item.hidden = !match;
      });

      yearGroups.forEach((group) => {
        const hasVisible = group.querySelector('.pub-item:not([hidden])') !== null;
        group.hidden = !hasVisible;
      });

      filterButtons.forEach((btn) => {
        const active = btn.dataset.paperFilter === filter;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => applyFilter(btn.dataset.paperFilter));
    });

    applyFilter('all');
  }
})();
