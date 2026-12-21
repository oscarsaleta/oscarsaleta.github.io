/**
 * threepscoot.cc - Unified Global Navigation, Breadcrumbs & Theme Switcher
 */

(function () {
  const THEME_META = {
    system: {
      label: 'Auto',
      title: 'Theme: Auto (Synced with device) — click for Light',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
        <line x1="8" y1="21" x2="16" y2="21"></line>
        <line x1="12" y1="17" x2="12" y2="21"></line>
      </svg>`
    },
    light: {
      label: 'Light',
      title: 'Theme: Light — click for Dark',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>`
    },
    dark: {
      label: 'Dark',
      title: 'Theme: Dark — click for Auto (System)',
      icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>`
    }
  };

  function updateThemeButton(btn) {
    if (!btn) return;
    const pref = window.threepscootTheme ? window.threepscootTheme.getPref() : 'system';
    const meta = THEME_META[pref] || THEME_META.system;
    btn.innerHTML = `${meta.icon}<span class="ts-theme-label hidden sm:inline">${meta.label}</span>`;
    btn.title = meta.title;
    btn.setAttribute('aria-label', meta.title);
  }

  function renderGlobalNav() {
    const target = document.getElementById('ts-nav-root');
    if (!target) return;

    const path = window.location.pathname.replace(/\/$/, '') || '/';

    let breadcrumbsHtml = '';

    if (path === '/coffee') {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-coffee); font-weight: 500;">coffee-hub</span>
        </div>
      `;
    } else if (path.includes('pourover')) {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator ts-breadcrumb-intermediate hidden sm:inline">/</span>
          <a href="/coffee/" class="ts-breadcrumb-intermediate hidden sm:inline">coffee</a>
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-coffee); font-weight: 500;">pourover</span>
        </div>
      `;
    } else if (path.includes('espresso')) {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator ts-breadcrumb-intermediate hidden sm:inline">/</span>
          <a href="/coffee/" class="ts-breadcrumb-intermediate hidden sm:inline">coffee</a>
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-coffee); font-weight: 500;">espresso</span>
        </div>
      `;
    } else if (path.includes('chess')) {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator ts-breadcrumb-intermediate hidden sm:inline">/</span>
          <span class="ts-breadcrumb-intermediate hidden sm:inline">hobbies</span>
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-chess); font-weight: 500;">chess</span>
        </div>
      `;
    } else if (path.includes('running-nutrition')) {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator ts-breadcrumb-intermediate hidden sm:inline">/</span>
          <span class="ts-breadcrumb-intermediate hidden sm:inline">hobbies</span>
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-running); font-weight: 500;">running</span>
        </div>
      `;
    } else if (path.includes('catalan-learning')) {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator ts-breadcrumb-intermediate hidden sm:inline">/</span>
          <span class="ts-breadcrumb-intermediate hidden sm:inline">hobbies</span>
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-catalan); font-weight: 500;">catalan</span>
        </div>
      `;
    } else if (path.includes('knowledge')) {
      breadcrumbsHtml = `
        <div class="ts-breadcrumbs min-w-0 shrink overflow-hidden whitespace-nowrap text-ellipsis">
          <span class="separator">/</span>
          <span class="ts-breadcrumb-current" style="color: var(--accent-kb); font-weight: 500;">knowledge</span>
        </div>
      `;
    }

    const isCoffeeActive = path.includes('coffee') || path.includes('pourover') || path.includes('espresso');

    const navHtml = `
      <nav class="ts-nav">
        <div class="ts-nav-container">
          <div class="ts-nav-brand-group min-w-0 shrink overflow-hidden">
            <a href="/" class="ts-nav-brand shrink-0">
              <span class="status-beacon"></span>
              <span class="ts-nav-brand-text">threepscoot</span>
            </a>
            ${breadcrumbsHtml}
          </div>

          <div class="ts-nav-links">
            <a href="/" class="ts-nav-link ${path === '/' ? 'active' : ''}">Home</a>
            <a href="/coffee/" class="ts-nav-link ${isCoffeeActive ? 'active' : ''}">
              <span style="color: var(--accent-coffee)">☕</span> Coffee
            </a>
            <a href="/chess/" class="ts-nav-link ${path.includes('chess') ? 'active' : ''}">
              <span style="color: var(--accent-chess)">♟️</span> Chess
            </a>
            <a href="/running-nutrition/" class="ts-nav-link ${path.includes('running-nutrition') ? 'active' : ''}">
              <span style="color: var(--accent-running)">🏃</span> Running
            </a>
            <a href="/catalan-learning/" class="ts-nav-link ${path.includes('catalan-learning') ? 'active' : ''}">
              <span style="color: var(--accent-catalan)">📚</span> Catalan
            </a>
            <a href="/knowledge/" class="ts-nav-link ${path.includes('knowledge') ? 'active' : ''}">
              <span style="color: var(--accent-kb)">🧠</span> Notes
            </a>
          </div>

          <div class="ts-cmdk-wrapper flex items-center shrink-0">
            <button type="button" class="ts-theme-toggle" data-theme-toggle aria-label="Toggle Theme"></button>
            <button type="button" class="ts-cmdk-trigger" data-cmdk-trigger aria-label="Open Command Palette">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <span class="ts-cmdk-trigger-text hidden sm:inline">Search</span>
              <span class="ts-kbd hidden sm:inline-block">⌘K</span>
            </button>
          </div>
        </div>
      </nav>
    `;

    target.innerHTML = navHtml;

    const themeBtn = target.querySelector('[data-theme-toggle]');
    updateThemeButton(themeBtn);
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        if (window.threepscootTheme) {
          window.threepscootTheme.cycle();
        }
      });
    }

    const cmdkBtn = target.querySelector('[data-cmdk-trigger]');
    if (cmdkBtn) {
      cmdkBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (window.threepscootCmdk && window.threepscootCmdk.open) {
          window.threepscootCmdk.open();
        }
      });
    }

    window.addEventListener('ts-theme-change', () => {
      updateThemeButton(document.querySelector('[data-theme-toggle]'));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderGlobalNav);
  } else {
    renderGlobalNav();
  }
})();
