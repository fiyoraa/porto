import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { FloatingDock } from '../FloatingDock.jsx'
import { Hero } from '../Hero.jsx'
import { ProfileSection } from '../ProfileSection.jsx'

describe('FloatingDock, Hero, and ProfileSection', () => {
  it('renders dock links to all sections and calls onToggleTheme from an accessible button', () => {
    const onToggleTheme = vi.fn()
    render(<FloatingDock theme="light" onToggleTheme={onToggleTheme} />)

    expect(screen.getByRole('link', { name: /profil/i })).toHaveAttribute('href', '#profil')
    expect(screen.getByRole('link', { name: /stack/i })).toHaveAttribute('href', '#capabilities')
    expect(screen.getByRole('link', { name: /proyek/i })).toHaveAttribute('href', '#proyek')
    expect(screen.getByRole('link', { name: /kontak/i })).toHaveAttribute('href', '#kontak')
    expect(screen.getByRole('link', { name: /kembali ke atas/i })).toHaveAttribute('href', '#top')

    fireEvent.click(screen.getByRole('button', { name: /ganti ke mode gelap/i }))
    expect(onToggleTheme).toHaveBeenCalledTimes(1)
  })

  it('renders Hero as a single-column masthead with MLH monogram fallback and image handling', () => {
    const { container, rerender } = render(
      <Hero owner={{ ...portfolioData.owner, profileImage: null }} />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Muhammad Luthfi Hilmy' })
    ).toBeInTheDocument()
    expect(screen.getByText(/Information Systems Student/)).toBeInTheDocument()
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('MLH')).toBeInTheDocument()

    rerender(<Hero owner={{ ...portfolioData.owner, profileImage: '   ' }} />)
    expect(container.querySelector('img')).toBeNull()

    rerender(<Hero owner={{ ...portfolioData.owner, profileImage: './profile.jpg' }} />)
    const img = container.querySelector('img')
    expect(img).toHaveAttribute('src', './profile.jpg')
    expect(img?.getAttribute('alt')?.length).toBeGreaterThan(5)
    expect(Number(img?.getAttribute('width'))).toBeGreaterThanOrEqual(1000)
    expect(Number(img?.getAttribute('height'))).toBeGreaterThan(0)
    expect(img?.parentElement?.className).toMatch(/aspect-/)
    expect(screen.getByText(/Fig\. 01/)).toBeInTheDocument()

    fireEvent.error(img)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('MLH')).toBeInTheDocument()
  })

  it('renders essay paragraphs and metadata, hiding GPA unless showGpa is true', () => {
    const { rerender } = render(<ProfileSection about={portfolioData.about} />)

    expect(screen.getByRole('heading', { level: 2, name: /profil/i })).toBeInTheDocument()
    expect(screen.getByText(/S1 Information Systems, Universitas Multi Data Palembang/i)).toBeInTheDocument()
    expect(screen.queryByText(/3\.63/)).toBeNull()

    rerender(<ProfileSection about={{ ...portfolioData.about, showGpa: true }} />)
    expect(screen.getByText(/3\.63/)).toBeInTheDocument()
  })
})
