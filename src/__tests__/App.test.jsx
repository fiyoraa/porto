import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App.jsx'

describe('App integration', () => {
  beforeEach(() => {
    document.head.innerHTML = '<meta name="theme-color" content="#FAF7F2" />'
    delete document.documentElement.dataset.theme
    window.localStorage.clear()
  })

  it('renders skip link, main landmark, all portfolio sections, and toggles light/dark theme', () => {
    const { container } = render(<App />)

    const skipLink = screen.getByRole('link', { name: /lewati ke konten utama/i })
    expect(skipLink).toHaveAttribute('href', '#main-content')

    const main = container.querySelector('main#main-content')
    expect(main).not.toBeNull()
    expect(container.querySelector('#tentang')).not.toBeNull()
    expect(container.querySelector('#capabilities')).not.toBeNull()
    expect(container.querySelector('#proyek')).not.toBeNull()
    expect(container.querySelector('#kontak')).not.toBeNull()

    expect(document.documentElement.dataset.theme).toBe('light')
    const themeToggle = screen.getByRole('button', { name: /ganti ke mode gelap/i })
    fireEvent.click(themeToggle)
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
