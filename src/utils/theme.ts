export const THEME_STORAGE_KEY = '@clodoaldodev:theme'
export const DARK_MODE_MEDIA_QUERY = '(prefers-color-scheme: dark)'

export const themeOptions = [
  { value: 'system', label: 'Padrão' },
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Escuro' }
] as const

export type ThemePreference = (typeof themeOptions)[number]['value']
export type ResolvedTheme = 'light' | 'dark'

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'system' || value === 'light' || value === 'dark'
}

export function getStoredThemePreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)
    return isThemePreference(stored) ? stored : 'system'
  } catch {
    return 'system'
  }
}

export function setStoredThemePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference)
  } catch {
    // Ignore storage access errors in restricted environments
  }
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  if (preference === 'system') {
    return window.matchMedia(DARK_MODE_MEDIA_QUERY).matches ? 'dark' : 'light'
  }

  return preference
}

export function applyTheme(preference: ThemePreference): ResolvedTheme {
  const resolved = resolveTheme(preference)
  document.documentElement.dataset.theme = resolved
  return resolved
}
