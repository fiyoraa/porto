import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { ProjectsSection } from '../ProjectsSection.jsx'
import { ContactSection } from '../ContactSection.jsx'

describe('ProjectsSection', () => {
  it('renders preview image ONLY on project 1, uses natural titles without startup-slop names, and avoids h-full overflow bug', () => {
    const onOpenDemo = vi.fn()
    const { container } = render(
      <ProjectsSection projects={portfolioData.projects} onOpenDemo={onOpenDemo} />
    )

    expect(screen.getByRole('heading', { level: 2, name: /^proyek$/i })).toBeInTheDocument()
    expect(screen.getByText('Pemantauan Suhu Pengiriman Vaksin')).toBeInTheDocument()
    expect(screen.getByText('Simulasi Antrean Dua Loket')).toBeInTheDocument()
    expect(screen.getByText('Jadwal Peminjaman Ruangan Kampus')).toBeInTheDocument()

    expect(container.textContent).not.toMatch(/AntrePintar|PinjamRuang|ColdChain Rx/)
    expect(container.textContent).not.toContain('—')

    // Only Project 1 has a preview image
    expect(container.querySelectorAll('img')).toHaveLength(1)

    // Regression guard: inner wrapper inside article must never use h-full which overflows sibling elements
    expect(container.querySelector('article .h-full')).toBeNull()

    const demoLinks = screen.getAllByRole('link', { name: /lihat simulasi|buka simulasi/i })
    expect(demoLinks).toHaveLength(3)
    fireEvent.click(demoLinks[1])
    expect(onOpenDemo).toHaveBeenCalledWith('queue')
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
