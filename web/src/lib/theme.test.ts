import { applyTheme, readThemePreference, saveThemePreference } from './theme';

function mockSystem(dark: boolean) {
  const listeners: Array<() => void> = [];
  const mql = { matches: dark, addEventListener: (_: string, l: () => void) => listeners.push(l), removeEventListener: vi.fn() };
  vi.stubGlobal('matchMedia', vi.fn(() => mql));
  return { mql, flip: (d: boolean) => { mql.matches = d; listeners.forEach((l) => l()); } };
}

// Node 25 masque le localStorage de jsdom : un stockage en mémoire le remplace.
function memoryStorage() {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), clear: () => m.clear() };
}
beforeEach(() => vi.stubGlobal('localStorage', memoryStorage()));
afterEach(() => { vi.unstubAllGlobals(); delete document.documentElement.dataset.theme; });

it('automatique : suit le mode du téléphone, et ses changements', () => {
  const sys = mockSystem(true);
  const stop = applyTheme('auto');
  expect(document.documentElement.dataset.theme).toBe('dark');
  sys.flip(false);
  expect(document.documentElement.dataset.theme).toBe('light');
  stop();
});

it('clair ou sombre : imposé, quel que soit le téléphone', () => {
  mockSystem(true);
  applyTheme('light')();
  expect(document.documentElement.dataset.theme).toBe('light');
  applyTheme('dark')();
  expect(document.documentElement.dataset.theme).toBe('dark');
});

it('le choix est gardé sur l’appareil ; automatique par défaut ou si illisible', () => {
  expect(readThemePreference()).toBe('auto');
  saveThemePreference('dark');
  expect(readThemePreference()).toBe('dark');
  localStorage.setItem('theme', 'violet');
  expect(readThemePreference()).toBe('auto');
});
