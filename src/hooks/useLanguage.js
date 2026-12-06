import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'portoo-lang:v1'
const VALID_LANGS = new Set(['id', 'en'])

function resolveInitialLanguage() {
  if (typeof window === 'undefined') {
    return 'id'
  }
  try {
    const params = new URLSearchParams(window.location.search)
    const queryLang = params.get('lang')?.toLowerCase()
    if (VALID_LANGS.has(queryLang)) {
      return queryLang
    }
  } catch (_err) {
    // Ignore malformed URL params
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (VALID_LANGS.has(stored)) {
      return stored
    }
  } catch (_err) {
    // Storage blocked in restricted privacy context
  }

  return 'id'
}

export function useLanguage() {
  const [lang, setLangState] = useState(resolveInitialLanguage)

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch (_err) {
      // Ignore storage write errors
    }
  }, [lang])

  const setLang = useCallback((nextLang) => {
    if (VALID_LANGS.has(nextLang)) {
      setLangState(nextLang)
    }
  }, [])

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'id' ? 'en' : 'id'))
  }, [])

  return { lang, setLang, toggleLang }
}
