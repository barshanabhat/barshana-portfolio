import { useCallback, useEffect, useRef, useState } from 'react'

const THEME_STORAGE_KEY = 'portfolio-theme'

function readSavedTheme() {
  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    return savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : null
  } catch {
    return null
  }
}

function applyTheme(theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = readSavedTheme()
    return savedTheme
      ?? (document.documentElement.classList.contains('dark') ? 'dark' : 'light')
  })
  const themeRef = useRef(theme)

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    const nextTheme = themeRef.current === 'dark' ? 'light' : 'dark'
    themeRef.current = nextTheme
    applyTheme(nextTheme)

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    } catch {
      // Theme changes still work for this session when storage is unavailable.
    }

    setTheme(nextTheme)
  }, [])

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  }
}

export default useTheme
