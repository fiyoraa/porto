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

  it('renders the journal layout: skip link, main sections, bottom dock, no top navbar, theme toggle', () => {
    const { container } = render(<App />)

    expect(screen.getByRole('link', { name: /lewati ke konten utama/i })).toHaveAttribute(
      'href',
      '#main-content'
    )

    const main = container.querySelector('main#main-content')
    expect(main).not.toBeNull()
    for (const id of ['profil', 'capabilities', 'proyek', 'kontak']) {
      expect(main?.querySelector(`#${id}`)).not.toBeNull()
    }

    expect(container.querySelector('header')).toBeNull()
    const dock = screen.getByRole('navigation', { name: /navigasi utama/i })
    expect(dock.className).toMatch(/fixed/)
    expect(container.querySelector('footer')?.textContent).toMatch(/Palembang,\s*ID/i)

    expect(document.documentElement.dataset.theme).toBe('light')
    fireEvent.click(screen.getByRole('button', { name: /ganti ke mode gelap/i }))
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
