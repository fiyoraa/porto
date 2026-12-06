import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('App integration (Executive Bento Grid)', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#0C0E12" />'
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
  })

  it('renders skip link, pill header, all Bento sections inside main, footer, and toggles theme', () => {
    const { container } = render(<App />)

    expect(screen.getByRole('link', { name: /lewati ke konten utama/i })).toHaveAttribute(
      'href',
      '#main-content'
    )

    const main = container.querySelector('main#main-content')
    expect(main).not.toBeNull()
    for (const id of ['overview', 'capabilities', 'proyek', 'kontak']) {
      expect(main?.querySelector(`#${id}`)).not.toBeNull()
    }

    expect(container.querySelector('footer')?.textContent).toMatch(/Palembang,\s*ID/i)

    expect(document.documentElement.dataset.theme).toBe('dark')
    fireEvent.click(screen.getByRole('button', { name: /ganti ke mode terang/i }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('uses clean Sans-Serif + Mono typography with zero newspaper serif or grid lines', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8')
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    expect(css).not.toContain('Newsreader')
    expect(html).not.toContain('Newsreader')
    expect(css).toContain('--bg-canvas: #0C0E12;')
    expect(css).toContain('--accent-contrast: #111318;')
  })
})
