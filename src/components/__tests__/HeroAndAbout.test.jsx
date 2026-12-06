import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { BentoHeader } from '../BentoHeader.jsx'
import { Hero } from '../Hero.jsx'
import { OverviewSection } from '../OverviewSection.jsx'

describe('BentoHeader, Hero, and OverviewSection', () => {
  it('renders header navigation links and calls onToggleTheme', () => {
    const onToggleTheme = vi.fn()
    render(<BentoHeader brand="Muhammad Luthfi Hilmy" theme="dark" onToggleTheme={onToggleTheme} />)

    expect(screen.getAllByRole('link', { name: /tentang/i })[0]).toHaveAttribute('href', '#overview')
    expect(screen.getAllByRole('link', { name: /kemampuan/i })[0]).toHaveAttribute(
      'href',
      '#capabilities'
    )
    expect(screen.getAllByRole('link', { name: /proyek/i })[0]).toHaveAttribute('href', '#proyek')
    expect(screen.getAllByRole('link', { name: /kontak/i })[0]).toHaveAttribute('href', '#kontak')

    fireEvent.click(screen.getByRole('button', { name: /ganti ke mode terang/i }))
    expect(onToggleTheme).toHaveBeenCalledTimes(1)
  })

  it('renders Hero with portrait photo and clean MLH fallback on null or load error', () => {
    const { container, rerender } = render(
      <Hero owner={{ ...portfolioData.owner, profileImage: null }} />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Muhammad Luthfi Hilmy' })
    ).toBeInTheDocument()
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('MLH')).toBeInTheDocument()

    rerender(<Hero owner={{ ...portfolioData.owner, profileImage: './profile.jpg' }} />)
    const img = container.querySelector('img')
    expect(img).not.toBeNull()
    expect(img).toHaveAttribute('src', './profile.jpg')
    expect(Number(img?.getAttribute('width'))).toBeGreaterThan(0)
    expect(Number(img?.getAttribute('height'))).toBeGreaterThan(0)

    fireEvent.error(img)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('MLH')).toBeInTheDocument()
  })

  it('renders Tentang section without nested cards and hides GPA unless showGpa is true', () => {
    const { rerender } = render(<OverviewSection about={portfolioData.about} />)

    expect(screen.getByRole('heading', { level: 2, name: /tentang/i })).toBeInTheDocument()
    expect(screen.queryByText(/3\.63/)).toBeNull()

    rerender(<OverviewSection about={{ ...portfolioData.about, showGpa: true }} />)
    expect(screen.getByText(/3\.63/)).toBeInTheDocument()
  })
})
