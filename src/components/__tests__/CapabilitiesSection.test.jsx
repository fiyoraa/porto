import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { portfolioData } from '../../data/portfolioData.js'
import { CapabilitiesSection } from '../CapabilitiesSection.jsx'

describe('CapabilitiesSection', () => {
  it('renders 3-step blueprint flow buttons, 3 English capability pillars, learning tags, and zero percentage bars', () => {
    const { container } = render(
      <CapabilitiesSection
        systemFlow={portfolioData.systemFlow}
        pillars={portfolioData.pillars}
      />
    )

    expect(screen.getByRole('heading', { level: 2, name: /capabilities & tools/i })).toBeInTheDocument()

    const flowButton = screen.getByRole('button', { name: /03.*SQL & MongoDB/i })
    expect(flowButton).toHaveAttribute('aria-pressed', 'false')

    expect(screen.getByText('System & Product Design')).toBeInTheDocument()
    expect(screen.getByText('Application Development')).toBeInTheDocument()
    expect(screen.getByText('Database & Data')).toBeInTheDocument()

    const learningBadges = screen.getAllByText('learning')
    expect(learningBadges.length).toBeGreaterThanOrEqual(2)
    expect(container.textContent).not.toMatch(/\d+\s*%/)

    fireEvent.click(flowButton)
    expect(flowButton).toHaveAttribute('aria-pressed', 'true')
    const dataPillar = container.querySelector('[data-pillar-id="data"]')
    const designPillar = container.querySelector('[data-pillar-id="design"]')
    expect(dataPillar).toHaveAttribute('data-highlighted', 'true')
    expect(designPillar).toHaveAttribute('data-highlighted', 'false')

    fireEvent.click(flowButton)
    expect(flowButton).toHaveAttribute('aria-pressed', 'false')
    expect(dataPillar).toHaveAttribute('data-highlighted', 'neutral')
  })

  it('highlights capability pillar on hover and resets on mouseLeave when not locked by click', () => {
    const { container } = render(
      <CapabilitiesSection
        systemFlow={portfolioData.systemFlow}
        pillars={portfolioData.pillars}
      />
    )

    const appFlowButton = screen.getByRole('button', { name: /02.*Web & OOP/i })
    const appPillar = container.querySelector('[data-pillar-id="app"]')
    const dataPillar = container.querySelector('[data-pillar-id="data"]')

    fireEvent.mouseEnter(appFlowButton)
    expect(appFlowButton).toHaveAttribute('aria-pressed', 'false')
    expect(appPillar).toHaveAttribute('data-highlighted', 'true')
    expect(dataPillar).toHaveAttribute('data-highlighted', 'false')

    fireEvent.mouseLeave(appFlowButton)
    expect(appPillar).toHaveAttribute('data-highlighted', 'neutral')
  })
})
