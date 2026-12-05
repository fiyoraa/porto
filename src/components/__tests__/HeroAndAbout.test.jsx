import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { Navbar } from '../Navbar.jsx'
import { Hero } from '../Hero.jsx'
import { AboutSection } from '../AboutSection.jsx'

describe('Navbar, Hero, and AboutSection', () => {
  it('renders Navbar links and calls onToggleTheme from accessible theme button', () => {
    const onToggleTheme = vi.fn()
    render(
      <Navbar
        brand={portfolioData.owner.shortBrand}
        theme="light"
        onToggleTheme={onToggleTheme}
      />
    )

    expect(screen.getByText('M. LUTHFI HILMY // PORTFOLIO')).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: /tentang/i })[0]).toHaveAttribute('href', '#tentang')
    expect(screen.getAllByRole('link', { name: /capabilities/i })[0]).toHaveAttribute(
      'href',
      '#capabilities'
    )
    expect(screen.getAllByRole('link', { name: /proyek/i })[0]).toHaveAttribute('href', '#proyek')
    expect(screen.getAllByRole('link', { name: /kontak/i })[0]).toHaveAttribute('href', '#kontak')

    const themeButton = screen.getByRole('button', { name: /tema|mode/i })
    fireEvent.click(themeButton)
    expect(onToggleTheme).toHaveBeenCalledTimes(1)
  })

  it('renders Hero with MLH monogram spec card when profileImage is null or whitespace, and img with dimensions when set', () => {
    const { container, rerender } = render(
      <Hero owner={portfolioData.owner} systemFlow={portfolioData.systemFlow} />
    )

    expect(screen.getByRole('heading', { level: 1, name: 'Muhammad Luthfi Hilmy' })).toBeInTheDocument()
    expect(screen.getByText('[IS_MDP · SEMESTER 05]')).toBeInTheDocument()
    expect(
      screen.getByText('Information Systems Student · Universitas Multi Data Palembang')
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /lihat proyek/i })).toHaveAttribute('href', '#proyek')
    expect(screen.getByRole('link', { name: /hubungi saya/i })).toHaveAttribute('href', '#kontak')
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('MLH')).toBeInTheDocument()

    rerender(
      <Hero
        owner={{ ...portfolioData.owner, profileImage: '   ' }}
        systemFlow={portfolioData.systemFlow}
      />
    )
    expect(container.querySelector('img')).toBeNull()

    rerender(
      <Hero
        owner={{ ...portfolioData.owner, profileImage: './profile.jpg' }}
        systemFlow={portfolioData.systemFlow}
      />
    )
    const img = container.querySelector('img')
    expect(img).not.toBeNull()
    expect(img).toHaveAttribute('src', './profile.jpg')
    expect(img?.getAttribute('alt')?.length).toBeGreaterThan(5)
    expect(Number(img?.getAttribute('width'))).toBeGreaterThan(0)
    expect(Number(img?.getAttribute('height'))).toBeGreaterThan(0)
  })

  it('falls back to MLH monogram when profileImage triggers onError', () => {
    const { container } = render(
      <Hero
        owner={{ ...portfolioData.owner, profileImage: './missing-photo.jpg' }}
        systemFlow={portfolioData.systemFlow}
      />
    )
    const img = container.querySelector('img')
    expect(img).not.toBeNull()

    fireEvent.error(img)

    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('MLH')).toBeInTheDocument()
  })

  it('hides GPA when showGpa is false and displays GPA when showGpa is true', () => {
    const { rerender } = render(<AboutSection about={portfolioData.about} />)

    expect(screen.queryByText(/3\.63/)).toBeNull()
    expect(
      screen.getByText(/S1 Information Systems, Universitas Multi Data Palembang/i)
    ).toBeInTheDocument()

    rerender(<AboutSection about={{ ...portfolioData.about, showGpa: true }} />)
    expect(screen.getByText(/3\.63/)).toBeInTheDocument()
  })
})
