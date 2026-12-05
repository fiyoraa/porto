import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { ProjectsSection } from '../ProjectsSection.jsx'
import { ContactSection } from '../ContactSection.jsx'

describe('ProjectsSection (archive accordion)', () => {
  it('opens the first project by default and toggles rows on click', () => {
    render(<ProjectsSection projects={portfolioData.projects} />)

    expect(screen.getByRole('heading', { level: 2, name: /arsip proyek/i })).toBeInTheDocument()
    const rows = screen.getAllByRole('button', { name: /^\d\d \/\//i })
    expect(rows).toHaveLength(3)
    expect(rows[0]).toHaveAttribute('aria-expanded', 'true')
    expect(rows[1]).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(/Cakupan: Normalisasi skema relasional/)).toBeInTheDocument()
    expect(screen.queryByText(/Cakupan: Perancangan struktur komponen/)).toBeNull()

    fireEvent.click(rows[1])
    expect(rows[1]).toHaveAttribute('aria-expanded', 'true')
    expect(rows[0]).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByText(/Cakupan: Perancangan struktur komponen/)).toBeInTheDocument()

    fireEvent.click(rows[1])
    expect(rows[1]).toHaveAttribute('aria-expanded', 'false')
  })

  it('omits link anchors when URLs are empty and renders secure links when set', () => {
    const { container, rerender } = render(<ProjectsSection projects={portfolioData.projects} />)
    expect(container.querySelectorAll('a')).toHaveLength(0)

    const updated = portfolioData.projects.map((p, i) =>
      i === 0 ? { ...p, links: { repo: 'https://github.com/example/repo', demo: '  ', doc: '' } } : p
    )
    rerender(<ProjectsSection projects={updated} />)
    const anchors = container.querySelectorAll('a')
    expect(anchors).toHaveLength(1)
    expect(anchors[0]).toHaveAttribute('href', 'https://github.com/example/repo')
    expect(anchors[0]).toHaveAttribute('target', '_blank')
    expect(anchors[0]).toHaveAttribute('rel', 'noopener noreferrer')
  })
})

describe('ContactSection', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders contact links and handles clipboard success and failure', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })

    const { container, unmount } = render(<ContactSection contact={portfolioData.contact} />)

    expect(screen.getByRole('link', { name: /kirim email/i })).toHaveAttribute(
      'href',
      'mailto:fihilmy@hotmail.com'
    )
    expect(screen.getByRole('link', { name: /whatsapp/i })).toHaveAttribute(
      'href',
      'https://wa.me/6285121022122'
    )
    expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute(
      'href',
      'https://instagram.com/fhlmy_'
    )

    fireEvent.click(screen.getByRole('button', { name: /salin email/i }))
    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('fihilmy@hotmail.com')
      expect(container.querySelector('[aria-live="polite"]')?.textContent).toMatch(/email tersalin/i)
    })
    unmount()

    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('blocked')) },
      configurable: true,
    })
    const second = render(<ContactSection contact={portfolioData.contact} />)
    fireEvent.click(screen.getByRole('button', { name: /salin email/i }))
    await waitFor(() => {
      expect(second.container.querySelector('[aria-live="polite"]')?.textContent).toContain(
        'fihilmy@hotmail.com'
      )
    })
  })
})
