import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTheme } from '../useTheme.js'

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button type="button" onClick={toggleTheme}>
      Theme: {theme}
    </button>
  )
}

describe('useTheme', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#FAF7F2" />'
    delete document.documentElement.dataset.theme
    document.documentElement.style.colorScheme = ''
    window.localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('defaults to light theme and syncs dataset, colorScheme, storage, and meta theme-color on toggle', () => {
    render(<ThemeProbe />)

    const btn = screen.getByRole('button')
    expect(btn).toHaveTextContent('Theme: light')
    expect(document.documentElement.dataset.theme).toBe('light')
    expect(document.documentElement.style.colorScheme).toBe('light')

    fireEvent.click(btn)

    expect(btn).toHaveTextContent('Theme: dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(window.localStorage.getItem('portoo-theme:v1')).toBe('dark')
    expect(document.querySelector('meta[name="theme-color"]')?.getAttribute('content')).toBe(
      '#141210'
    )
  })

  it('survives blocked localStorage throwing SecurityError without crashing', () => {
    vi.spyOn(window.localStorage, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('SecurityError')
    })

    render(<ThemeProbe />)
    const btn = screen.getByRole('button')
    expect(btn).toHaveTextContent('Theme: light')

    fireEvent.click(btn)
    expect(btn).toHaveTextContent('Theme: dark')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
