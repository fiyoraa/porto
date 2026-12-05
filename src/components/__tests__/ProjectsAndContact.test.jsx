import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { ProjectsSection } from '../ProjectsSection.jsx'
import { ContactSection } from '../ContactSection.jsx'

describe('ProjectsSection and ContactSection', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('omits external project link anchors when URLs are empty and renders secure links when populated', () => {
    const { container, rerender } = render(<ProjectsSection projects={portfolioData.projects} />)

    expect(screen.getByRole('heading', { level: 2, name: /proyek pilihan/i })).toBeInTheDocument()
    expect(screen.getByText('Relational & Document Database Exploration')).toBeInTheDocument()
    expect(container.querySelectorAll('a')).toHaveLength(0)

    const updatedProjects = portfolioData.projects.map((project, idx) =>
      idx === 0
        ? {
            ...project,
            links: {
              repo: 'https://github.com/example/sql-mongo',
              demo: '   ',
              doc: '',
            },
          }
        : project
    )

    rerender(<ProjectsSection projects={updatedProjects} />)
    const anchors = container.querySelectorAll('a')
    expect(anchors).toHaveLength(1)
    expect(anchors[0]).toHaveAttribute('href', 'https://github.com/example/sql-mongo')
    expect(anchors[0]).toHaveAttribute('target', '_blank')
    expect(anchors[0]).toHaveAttribute('rel', 'noopener noreferrer')
  })

  it('renders Email, WhatsApp, Instagram links and handles Copy Email success and clipboard failure gracefully', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    })

    const { container, unmount } = render(
      <ContactSection contact={portfolioData.contact} ownerName={portfolioData.owner.fullName} />
    )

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

    const copyBtn = screen.getByRole('button', { name: /salin email/i })
    fireEvent.click(copyBtn)

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('fihilmy@hotmail.com')
      const liveRegion = container.querySelector('[aria-live="polite"]')
      expect(liveRegion?.textContent).toMatch(/email tersalin/i)
    })

    unmount()

    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: vi.fn().mockRejectedValue(new Error('Clipboard blocked')),
      },
      configurable: true,
    })

    const secondRender = render(
      <ContactSection contact={portfolioData.contact} ownerName={portfolioData.owner.fullName} />
    )
    fireEvent.click(screen.getByRole('button', { name: /salin email/i }))

    await waitFor(() => {
      const liveRegion = secondRender.container.querySelector('[aria-live="polite"]')
      expect(liveRegion?.textContent).toContain('fihilmy@hotmail.com')
    })
  })
})
