import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { ProjectsSection } from '../ProjectsSection.jsx'
import { ContactSection } from '../ContactSection.jsx'

describe('ProjectsSection (Asymmetric Bento)', () => {
  it('renders all 3 interactive project cards with preview images, demo triggers, and zero em-dashes', () => {
    const onOpenDemo = vi.fn()
    const { container } = render(
      <ProjectsSection projects={portfolioData.projects} onOpenDemo={onOpenDemo} />
    )

    expect(screen.getByRole('heading', { level: 2, name: /^proyek$/i })).toBeInTheDocument()
    expect(screen.getByText(/ColdChain Rx/i)).toBeInTheDocument()
    expect(screen.getByText(/AntrePintar/i)).toBeInTheDocument()
    expect(screen.getByText(/PinjamRuang/i)).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')

    const demoLinks = screen.getAllByRole('link', { name: /buka demo interaktif/i })
    expect(demoLinks).toHaveLength(3)
    fireEvent.click(demoLinks[1])
    expect(onOpenDemo).toHaveBeenCalledWith('queue')

    expect(container.querySelectorAll('img')).toHaveLength(3)
  })
})

describe('ContactSection', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders Email, CV, WhatsApp, Instagram, and GitHub fiyoraa links plus clipboard copy', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })

    const { container, unmount } = render(
      <ContactSection contact={portfolioData.contact} cvUrl={portfolioData.owner.cvUrl} />
    )

    expect(screen.getByRole('link', { name: /kirim email/i })).toHaveAttribute(
      'href',
      'mailto:fihilmy@hotmail.com'
    )
    expect(screen.getByRole('link', { name: /lihat cv/i })).toHaveAttribute(
      'href',
      './cv-muhammad-luthfi-hilmy.pdf'
    )
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/fiyoraa'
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
    const second = render(
      <ContactSection contact={portfolioData.contact} cvUrl={portfolioData.owner.cvUrl} />
    )
    fireEvent.click(screen.getByRole('button', { name: /salin email/i }))
    await waitFor(() => {
      expect(second.container.querySelector('[aria-live="polite"]')?.textContent).toContain(
        'fihilmy@hotmail.com'
      )
    })
  })
})
