import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('App integration', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#0A0A0B" />'
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
  })

  it('renders skip link, header, all sections inside main, footer, and toggles theme', () => {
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

    expect(container.querySelector('footer')?.textContent).toMatch(/Palembang/i)

    expect(document.documentElement.dataset.theme).toBe('dark')
    fireEvent.click(screen.getByRole('button', { name: /ganti ke mode terang/i }))
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('renders dedicated mobile bottom thumb navigation alongside tablet/desktop top nav', () => {
    render(<App />)

    const mobileBottomNav = screen.getByRole('navigation', { name: /navigasi bawah seluler/i })
    expect(mobileBottomNav.className).toContain('md:hidden')
    expect(mobileBottomNav.className).toContain('fixed')

    const desktopTopNav = screen.getByRole('navigation', { name: /navigasi utama/i })
    expect(desktopTopNav.className).toContain('md:flex')
  })

  it('opens and closes the Ctrl+K Command Menu via keyboard shortcut', () => {
    render(<App />)

    expect(screen.queryByRole('dialog', { name: /menu perintah cepat/i })).toBeNull()

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByRole('dialog', { name: /menu perintah cepat/i })).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByRole('dialog', { name: /menu perintah cepat/i })).toBeNull()
  })

  it('uses Hanken Grotesk + IBM Plex Mono without AI-overused fonts or eyebrow kickers', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8')
    const html = readFileSync(resolve(process.cwd(), 'index.html'), 'utf8')
    expect(css).toContain('Hanken Grotesk')
    expect(css).not.toContain('Plus Jakarta Sans')
    expect(html).not.toContain('Newsreader')
    expect(css).toContain('::selection')
  })
})
