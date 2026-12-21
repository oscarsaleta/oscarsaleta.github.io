/**
 * threepscoot.cc - Zero-FOUC Light/Dark Theme Engine (System-Synced 3-State)
 * Preferences: 'system' (Auto) | 'light' | 'dark'
 * Must be loaded synchronously in <head> before stylesheets/body paint.
 */

(function () {
  const STORAGE_KEY = 'threepscoot_theme_pref';
  const VALID_PREFS = ['system', 'light', 'dark'];
  const CYCLE_ORDER = ['system', 'light', 'dark'];
  const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function getPref() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (VALID_PREFS.includes(saved)) return saved;
    } catch (e) {
      // ignore storage errors
    }
    return 'system';
  }

  function resolveTheme(pref) {
    if (pref === 'light' || pref === 'dark') return pref;
    return mq && !mq.matches ? 'light' : 'dark';
  }

  function applyTheme(pref, emit) {
    const safePref = VALID_PREFS.includes(pref) ? pref : 'system';
    const resolved = resolveTheme(safePref);
    const root = document.documentElement;
    root.dataset.theme = resolved;
    root.dataset.themePref = safePref;
    root.style.colorScheme = resolved;

    if (emit !== false) {
      window.dispatchEvent(
        new CustomEvent('ts-theme-change', {
          detail: { pref: safePref, resolved }
        })
      );
    }
    return { pref: safePref, resolved };
  }

  function setPref(pref) {
    const safePref = VALID_PREFS.includes(pref) ? pref : 'system';
    try {
      localStorage.setItem(STORAGE_KEY, safePref);
    } catch (e) {
      // ignore storage errors
    }
    return applyTheme(safePref, true);
  }

  function cycle() {
    const current = getPref();
    const nextIdx = (CYCLE_ORDER.indexOf(current) + 1) % CYCLE_ORDER.length;
    return setPref(CYCLE_ORDER[nextIdx]);
  }

  function getResolved() {
    return resolveTheme(getPref());
  }

  // Apply synchronously before first paint (no event emission needed yet)
  applyTheme(getPref(), false);

  // Live OS theme change sync when in 'system' mode
  if (mq) {
    const onSystemChange = () => {
      if (getPref() === 'system') {
        applyTheme('system', true);
      }
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onSystemChange);
    } else if (typeof mq.addListener === 'function') {
      mq.addListener(onSystemChange);
    }
  }

  // Sync across multiple tabs
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      applyTheme(getPref(), true);
    }
  });

  window.threepscootTheme = {
    getPref,
    getResolved,
    setPref,
    cycle
  };
})();
