(() => {
  'use strict';
  document.querySelectorAll('[data-collection-categories]').forEach(root => {
    const tabs = [...root.querySelectorAll('[data-category-tab]')];
    const panels = [...root.querySelectorAll('[data-category-panel]')];
    if (!tabs.length || !panels.length) return;

    function activate(category, focusTab) {
      const selectedTab = tabs.find(tab => tab.dataset.categoryTab === category);
      if (!selectedTab) return;
      tabs.forEach(tab => {
        const selected = tab === selectedTab;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
        tab.classList.toggle('is-active', selected);
      });
      panels.forEach(panel => { panel.hidden = panel.dataset.categoryPanel !== category; });
      if (focusTab) selectedTab.focus();
      document.dispatchEvent(new CustomEvent('diane:category-change', {
        detail: { root, category }
      }));
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab.dataset.categoryTab, false));
      tab.addEventListener('keydown', event => {
        let next = index;
        if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = tabs.length - 1;
        else return;
        event.preventDefault();
        activate(tabs[next].dataset.categoryTab, true);
      });
    });
    const initial = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs[0];
    activate(initial.dataset.categoryTab, false);
  });
})();