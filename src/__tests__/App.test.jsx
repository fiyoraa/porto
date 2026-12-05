import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('App integration', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#FAF7F2" />'
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
  })

  it('renders skip link, main landmark containing #kontak, Palembang footer, and toggles light/dark theme', () => {
    const { container } = render(<App />)

    const skipLink = screen.getByRole('link', { name: /lewati ke konten utama/i })
    expect(skipLink).toHaveAttribute('href', '#main-content')

    const main = container.querySelector('main#main-content')
    expect(main).not.toBeNull()
    expect(main?.querySelector('#tentang')).not.toBeNull()
    expect(main?.querySelector('#capabilities')).not.toBeNull()
    expect(main?.querySelector('#proyek')).not.toBeNull()
    expect(main?.querySelector('#kontak')).not.toBeNull()

    const footer = container.querySelector('footer')
    expect(footer?.textContent).toMatch(/Palembang,\s*ID/i)

    expect(document.documentElement.dataset.theme).toBe('light')
    const themeToggle = screen.getByRole('button', { name: /ganti ke mode gelap/i })
    fireEvent.click(themeToggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })

  it('defines WCAG AA contrast tokens for light and dark themes in index.css', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8')
    expect(css).toContain('--ink-muted: #655E58;')
    const darkBlock = css.split('[data-theme="dark"]')[1] ?? ''
    expect(darkBlock).toContain('--ink-muted: #A8A29E;')
    expect(darkBlock).toContain('--accent-contrast: #141210;')
  })
})
