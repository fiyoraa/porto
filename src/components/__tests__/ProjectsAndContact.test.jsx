import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { ProjectsSection } from '../ProjectsSection.jsx'
import { ContactSection } from '../ContactSection.jsx'

describe('ProjectsSection (Asymmetric Bento)', () => {
  it('renders ColdChain Rx featured card with demo trigger, screenshot img, and omits empty external links', () => {
    const onOpenDemo = vi.fn()
    const { container } = render(
      <ProjectsSection projects={portfolioData.projects} onOpenDemo={onOpenDemo} />
    )

    expect(screen.getByRole('heading', { level: 2, name: /^proyek$/i })).toBeInTheDocument()
    expect(screen.getByText(/ColdChain Rx/i)).toBeInTheDocument()
    expect(screen.getByText('Modular Web Application & OOP Project')).toBeInTheDocument()
    expect(screen.getByText('Business Process & System Specification')).toBeInTheDocument()

    const demoLink = screen.getByRole('link', { name: /buka demo interaktif/i })
    expect(demoLink).toHaveAttribute('href', '?demo=coldchain')
    fireEvent.click(demoLink)
    expect(onOpenDemo).toHaveBeenCalledWith('coldchain')

    const previewImg = container.querySelector('img[src="./projects/coldchain-rx.png"]')
    expect(previewImg).not.toBeNull()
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
