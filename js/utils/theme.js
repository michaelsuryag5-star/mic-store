const STORAGE_KEY = 'color-scheme';

function getMetaElement() {
  return document.querySelector('meta[name="color-scheme"]');
}

function getSystemScheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getStoredScheme() {
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applySchemeToMeta(scheme) {
  const meta = getMetaElement();
  if (meta) {
    meta.setAttribute('content', scheme ?? 'light dark');
  }
}

export function getEffectiveScheme() {
  return getStoredScheme() ?? getSystemScheme();
}

export function toggleTheme() {
  const currentRendered = getEffectiveScheme();
  const target = currentRendered === 'dark' ? 'light' : 'dark';
  const system = getSystemScheme();

  try {
    if (target === system) {
      localStorage.removeItem(STORAGE_KEY);
      applySchemeToMeta('light dark');
    } else {
      localStorage.setItem(STORAGE_KEY, target);
      applySchemeToMeta(target);
    }
  } catch {
    applySchemeToMeta(target);
  }
  return target;
}

export function initTheme() {
  applySchemeToMeta(getStoredScheme() ?? 'light dark');

  window.addEventListener('storage', (event) => {
    if (event.key === STORAGE_KEY) {
      applySchemeToMeta(getStoredScheme() ?? 'light dark');
    }
  });
}
