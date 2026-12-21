(() => {
  const storageKey = 'kuayue-theme'
  const preference = window.matchMedia('(prefers-color-scheme: dark)')
  const root = document.documentElement

  function savedTheme() {
    try {
      const theme = window.localStorage.getItem(storageKey)
      return theme === 'light' || theme === 'dark' ? theme : null
    } catch {
      return null
    }
  }

  function applyTheme(theme, setting) {
    root.dataset.theme = theme
    root.dataset.themeSetting = setting
    root.style.colorScheme = theme
    window.dispatchEvent(new Event('kuayue-theme-change'))
  }

  const saved = savedTheme()
  applyTheme(saved ?? (preference.matches ? 'dark' : 'light'), saved ?? 'system')

  preference.addEventListener('change', () => {
    if (root.dataset.themeSetting !== 'system') return
    applyTheme(preference.matches ? 'dark' : 'light', 'system')
  })
})()
