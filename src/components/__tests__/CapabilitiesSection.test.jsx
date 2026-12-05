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
  it('renders filter chips, 3 index rows in English, learning tags, and no percentage bars', () => {
    const { container } = setup()

    expect(screen.getByRole('heading', { level: 2, name: /capabilities & tools/i })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Semua' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: /03.*SQL & MongoDB/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    )

    expect(screen.getByText('System & Product Design')).toBeInTheDocument()
    expect(screen.getByText('Application Development')).toBeInTheDocument()
    expect(screen.getByText('Database & Data')).toBeInTheDocument()
    expect(screen.getAllByText('learning').length).toBeGreaterThanOrEqual(2)
    expect(container.textContent).not.toMatch(/\d+\s*%/)
  })

  it('filters rows by pillar and resets with Semua', () => {
    const { container } = setup()
    const dataChip = screen.getByRole('button', { name: /03.*SQL & MongoDB/i })
    const dataRow = container.querySelector('[data-pillar-id="data"]')
    const designRow = container.querySelector('[data-pillar-id="design"]')

    fireEvent.click(dataChip)
    expect(dataChip).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Semua' })).toHaveAttribute('aria-pressed', 'false')
    expect(dataRow).toHaveAttribute('data-highlighted', 'true')
    expect(designRow).toHaveAttribute('data-highlighted', 'false')

    fireEvent.click(screen.getByRole('button', { name: 'Semua' }))
    expect(dataRow).toHaveAttribute('data-highlighted', 'neutral')
    expect(designRow).toHaveAttribute('data-highlighted', 'neutral')
  })
})
