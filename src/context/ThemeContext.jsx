import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'theme-preference'

const getSystemTheme = () => {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark'
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

const getSavedPreference = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === 'light' || saved === 'dark' ? saved : null
  } catch {
    return null
  }
}

// Create a context for the theme
const ThemeContext = createContext()

// Custom hook to use the theme context
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}

// Theme provider component: follows the OS color scheme by default and reacts
// live to system changes, while still allowing a manual override via toggle.
export const ThemeProvider = ({ children }) => {
  const [override, setOverride] = useState(getSavedPreference)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)

  const theme = override ?? systemTheme

  // Listen for OS/browser theme changes in real time.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    const onChange = (e) => setSystemTheme(e.matches ? 'light' : 'dark')
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Toggle between light and dark themes. Toggling back to match the current
  // system theme clears the override so the site resumes following the OS.
  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    const currentSystem = getSystemTheme()
    if (next === currentSystem) {
      setOverride(null)
      try {
        localStorage.removeItem(STORAGE_KEY)
      } catch {
        // Ignore storage errors (private browsing, etc.)
      }
    } else {
      setOverride(next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
    }
  }

  // Apply theme class to the document element
  useEffect(() => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
