export const useTheme = () => {
  const theme = useState<'light' | 'dark'>('theme', () => 'light')

  const applyTheme = (value: 'light' | 'dark') => {
    theme.value = value
    if (import.meta.client) {
      document.documentElement.classList.toggle('dark', value === 'dark')
      localStorage.setItem('awnash-hamza-theme', value)
    }
  }

  const initTheme = () => {
    if (!import.meta.client) return
    const saved = localStorage.getItem('awnash-hamza-theme') as 'light' | 'dark' | null
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved)
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      applyTheme('dark')
    }
  }

  const toggleTheme = () => {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  return {
    theme,
    initTheme,
    toggleTheme,
  }
}
