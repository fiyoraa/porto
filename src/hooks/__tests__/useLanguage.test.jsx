import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useLanguage } from '../useLanguage.js'

function LangProbe() {
  const { lang, toggleLang } = useLanguage()
  return (
    <button type="button" onClick={toggleLang}>
      Lang: {lang}
    </button>
  )
}

describe('useLanguage', () => {
  beforeEach(() => {
    document.documentElement.lang = 'id'
    window.history.replaceState({}, '', '/')
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('defaults to id, toggles to en, syncs document.documentElement.lang, and persists in localStorage', () => {
    render(<LangProbe />)

    const btn = screen.getByRole('button')
    expect(btn).toHaveTextContent('Lang: id')
    expect(document.documentElement.lang).toBe('id')

    fireEvent.click(btn)

    expect(btn).toHaveTextContent('Lang: en')
    expect(document.documentElement.lang).toBe('en')
    expect(window.localStorage.getItem('portoo-lang:v1')).toBe('en')
  })

  it('honors ?lang=en URL parameter on initial load for direct sharing with international teams', () => {
    window.history.replaceState({}, '', '/?lang=en')

    render(<LangProbe />)
    expect(screen.getByRole('button')).toHaveTextContent('Lang: en')
    expect(document.documentElement.lang).toBe('en')
  })

  it('survives blocked localStorage throwing SecurityError without crashing', () => {
    vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })

    render(<LangProbe />)
    const btn = screen.getByRole('button')
    expect(btn).toHaveTextContent('Lang: id')

    fireEvent.click(btn)
    expect(btn).toHaveTextContent('Lang: en')
    expect(document.documentElement.lang).toBe('en')
  })
})
