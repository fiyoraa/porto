import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { CapabilitiesSection } from '../CapabilitiesSection.jsx'

function setup() {
  return render(
    <CapabilitiesSection systemFlow={portfolioData.systemFlow} pillars={portfolioData.pillars} />
  )
}

describe('CapabilitiesSection', () => {
  it('renders Kemampuan heading, 3 open columns in English, learning tags, and no percentage bars', () => {
    const { container } = setup()

    expect(screen.getByRole('heading', { level: 2, name: /kemampuan/i })).toBeInTheDocument()
    expect(screen.getByText('System & Product Design')).toBeInTheDocument()
    expect(screen.getByText('Application Development')).toBeInTheDocument()
    expect(screen.getByText('Database & Data')).toBeInTheDocument()
    expect(screen.getAllByText('learning').length).toBeGreaterThanOrEqual(2)
    expect(container.textContent).not.toMatch(/\d+\s*%/)
  })

  it('filters columns by domain and resets with Semua', () => {
    const { container } = setup()
    const dataChip = screen.getByRole('button', { name: /SQL & MongoDB/i })
    const dataCol = container.querySelector('[data-pillar-id="data"]')
    const designCol = container.querySelector('[data-pillar-id="design"]')

    fireEvent.click(dataChip)
    expect(dataChip).toHaveAttribute('aria-pressed', 'true')
    expect(dataCol).toHaveAttribute('data-highlighted', 'true')
    expect(designCol).toHaveAttribute('data-highlighted', 'false')

    fireEvent.click(screen.getByRole('button', { name: 'Semua' }))
    expect(dataCol).toHaveAttribute('data-highlighted', 'neutral')
  })
})
