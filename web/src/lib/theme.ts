/** Thème de l'application : automatique (suit le téléphone), clair ou sombre. Gardé sur l'appareil. */
export type ThemePreference = 'auto' | 'light' | 'dark';

const KEY = 'theme';
const THEME_COLOR = { light: '#3F423C', dark: '#161714' };

export function readThemePreference(): ThemePreference {
  try {
    const v = window.localStorage.getItem(KEY);
    return v === 'light' || v === 'dark' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

export function saveThemePreference(pref: ThemePreference): void {
  try {
    window.localStorage.setItem(KEY, pref);
  } catch {
    /* navigation privée : le choix vaut pour la visite */
  }
}

/**
 * Pose `data-theme` (clair ou sombre) sur la racine — les couleurs en dépendent —
 * et la couleur de la barre du téléphone. En automatique, suit les changements de
 * mode du téléphone ; renvoie de quoi arrêter cette écoute.
 */
export function applyTheme(pref: ThemePreference): () => void {
  const system = typeof matchMedia === 'function' ? matchMedia('(prefers-color-scheme: dark)') : null;
  const set = () => {
    const theme = pref === 'auto' ? (system?.matches ? 'dark' : 'light') : pref;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
  };
  set();
  if (pref !== 'auto' || !system) return () => {};
  system.addEventListener('change', set);
  return () => system.removeEventListener('change', set);
}

let stop: () => void = () => {};
/** Applique et garde le choix : une seule écoute du mode du téléphone dans toute l'application. */
export function setTheme(pref: ThemePreference): void {
  stop();
  saveThemePreference(pref);
  stop = applyTheme(pref);
}

/** Au démarrage, avant le premier affichage. */
export function initTheme(): void {
  stop = applyTheme(readThemePreference());
}
