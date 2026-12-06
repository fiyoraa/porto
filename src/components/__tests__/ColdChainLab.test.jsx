import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ColdChainLab } from '../ColdChainLab.jsx'

describe('ColdChainLab interactive case study', () => {
  it('switches pharmaceutical shipments, updates SQL scenarios, and toggles MongoDB views', () => {
    const onBack = vi.fn()
    render(<ColdChainLab theme="dark" onToggleTheme={vi.fn()} onBack={onBack} />)

    expect(
      screen.getByRole('heading', { level: 1, name: /ColdChain Rx/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Dermaga Eksekutif Bakauheni/i)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Eksposur Klaim SLA/i }))
    expect(screen.getByText(/72\.750\.000/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /SHP-2044/i }))
    expect(screen.getByText(/Insulin Glargine/i)).toBeInTheDocument()
    expect(screen.getByText('COMPLIANT')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Dokumen Polimorfik/i }))
    expect(screen.getByText(/"firmware": "v1\.2"/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /kembali ke portofolio/i }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
