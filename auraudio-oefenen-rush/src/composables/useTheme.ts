import { computed, ref, watch } from 'vue'

export type Theme = 'light' | 'dark'

const STORAGE_KEY = 'auraudio-theme'

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark') return stored
  } catch {
    // localStorage kan geblokkeerd zijn; dan starten we gewoon in licht.
  }
  return 'light'
}

// Eén gedeelde status voor de hele app.
const theme = ref<Theme>(readStoredTheme())

watch(theme, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // Niet kunnen opslaan is geen probleem: het thema werkt nog steeds voor deze sessie.
  }
})

/** Licht/donker-thema. De app-root zet de class `theme-dark`, de tokens in variables.css doen de rest. */
export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  function toggleTheme() {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
  }

  return { theme, isDark, toggleTheme }
}
