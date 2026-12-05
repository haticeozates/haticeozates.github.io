const languageKey = 'hatice-portfolio-language';
const themeKey = 'hatice-portfolio-theme';
const themeQuery = matchMedia('(prefers-color-scheme: dark)');

function getPreference(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* The current page still updates. */ }
}

export function preferences(onLanguageChange) {
  const localized = [...document.querySelectorAll('[data-en], [data-en-label]')].map((node) => ({
    node,
    text: node.hasAttribute('data-en') ? node.textContent : null,
    label: node.getAttribute('aria-label'),
  }));
  const languageButtons = document.querySelectorAll('[data-language]');
  const themeButton = document.querySelector('#theme-toggle');
  let language = 'tr';
  const storedTheme = getPreference(themeKey);
  let explicitTheme = storedTheme === 'light' || storedTheme === 'dark' ? storedTheme : null;
  let theme = explicitTheme || (themeQuery.matches ? 'dark' : 'light');

  function applyTheme(next) {
    theme = next;
    const dark = theme === 'dark';
    document.documentElement.dataset.theme = theme;
    themeButton.setAttribute('aria-pressed', String(dark));
    const label = language === 'tr' ? 'Koyu tema' : 'Dark theme';
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }

  function applyLanguage(next) {
    language = next;
    document.documentElement.lang = language;
    for (const { node, text, label } of localized) {
      if (text !== null) node.textContent = language === 'en' ? node.dataset.en : text;
      if (label !== null) node.setAttribute('aria-label', language === 'en' ? node.dataset.enLabel : label);
    }
    for (const button of languageButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.language === language));
    }
    applyTheme(theme);
    onLanguageChange(language);
  }

  for (const button of languageButtons) {
    button.addEventListener('click', () => {
      applyLanguage(button.dataset.language);
      savePreference(languageKey, language);
      const url = new URL(location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', language);
        history.replaceState(null, '', url);
      }
    });
  }
  themeButton.addEventListener('click', () => {
    explicitTheme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(explicitTheme);
    savePreference(themeKey, theme);
  });
  themeQuery.addEventListener('change', ({ matches }) => {
    if (!explicitTheme) applyTheme(matches ? 'dark' : 'light');
  });

  const requestedLanguage = new URLSearchParams(location.search).get('lang');
  applyLanguage(requestedLanguage === 'en' || requestedLanguage === 'tr'
    ? requestedLanguage
    : (getPreference(languageKey) === 'en' ? 'en' : 'tr'));
}
