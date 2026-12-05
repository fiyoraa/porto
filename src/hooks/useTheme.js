import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'portoo-theme:v1'
const LIGHT_META_COLOR = '#F3EFE6'
const DARK_META_COLOR = '#0F1311'

function readInitialTheme() {
  if (typeof window === 'undefined') {
    return 'dark'
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === 'dark' || saved === 'light') {
      return saved
    }
  } catch (_err) {
    // Ignore restricted localStorage access in private/sandboxed browsing
  }
  const domTheme = document.documentElement?.dataset?.theme
  return domTheme === 'light' ? 'light' : 'dark'
}

function applyThemeToDom(theme) {
  if (typeof document === 'undefined') {
    return
  }
  document.documentElement.dataset.theme = theme
  document.documentElement.style.colorScheme = theme
  const metaTheme = document.querySelector('meta[name="theme-color"]')
  if (metaTheme) {
    metaTheme.setAttribute('content', theme === 'dark' ? DARK_META_COLOR : LIGHT_META_COLOR)
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readInitialTheme)

  useEffect(() => {
    applyThemeToDom(theme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      try {
        window.localStorage.setItem(STORAGE_KEY, next)
      } catch (_err) {
        // Ignore storage write errors while keeping in-memory theme functional
      }
      applyThemeToDom(next)
      return next
    })
  }, [])

  return { theme, toggleTheme }
}
