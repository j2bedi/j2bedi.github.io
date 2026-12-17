(() => {
  // Presentation presets.
  //
  // A preset only changes how the notebook looks, never what it says.
  // The same HTML is rendered every time; each preset is a block of CSS
  // variables in assets/css/style.css keyed off html[data-preset="..."].
  // "Default" is the site's original look and stays available forever,
  // so experimenting with a new preset never deletes the old one.
  //
  // To add a preset: add its name to PRESETS below, add a button with
  // data-preset-button="<name>" in _layouts/default.html, and add an
  // html[data-preset="<name>"] block in style.css. That's it.

  const PRESETS = ['default', 'lab-notebook', 'dark-bench', 'plain-print', 'card-board'];
  const STORAGE_KEY = 'physics-notebook-preset';
  const THEME_COLORS = {
    'default': '#f6f5f1',
    'lab-notebook': '#fbf6e9',
    'dark-bench': '#10151c',
    'plain-print': '#ffffff',
    'card-board': '#101114',
  };

  const buttons = Array.from(document.querySelectorAll('[data-preset-button]'));
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function isPreset(name) {
    return PRESETS.includes(name);
  }

  function savedPreset() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return isPreset(value) ? value : null;
    } catch (e) {
      return null;
    }
  }

  function applyPreset(name, { save = true, updateUrl = true } = {}) {
    if (!isPreset(name)) name = 'default';
    document.documentElement.dataset.preset = name;

    buttons.forEach((button) => {
      const selected = button.dataset.presetButton === name;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });

    if (themeMeta && THEME_COLORS[name]) themeMeta.setAttribute('content', THEME_COLORS[name]);

    if (save) {
      try { localStorage.setItem(STORAGE_KEY, name); } catch (e) { /* private mode etc. */ }
    }

    if (updateUrl) {
      // Keep the URL shareable: ?preset=dark-bench opens the site in that
      // preset for whoever follows the link. Default stays a clean URL.
      const url = new URL(window.location.href);
      if (name === 'default') url.searchParams.delete('preset');
      else url.searchParams.set('preset', name);
      window.history.replaceState(null, '', url);
    }
  }

  // The inline script in <head> already set data-preset to avoid a flash;
  // sync the buttons (and honour a shared ?preset= link) from there.
  const fromUrl = new URLSearchParams(window.location.search).get('preset');
  const initial = isPreset(fromUrl)
    ? fromUrl
    : (document.documentElement.dataset.preset || savedPreset() || 'default');
  applyPreset(initial, { save: isPreset(fromUrl), updateUrl: false });

  buttons.forEach((button) => {
    button.addEventListener('click', () => applyPreset(button.dataset.presetButton));
  });
})();
