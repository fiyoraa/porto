import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ColdChainLab } from '../ColdChainLab.jsx'

describe('ColdChainLab interactive case study', () => {
  it('switches pharmaceutical shipments, updates SQL scenarios, and toggles MongoDB views without em-dashes', () => {
    const onBack = vi.fn()
    const { container } = render(
      <ColdChainLab theme="dark" onToggleTheme={vi.fn()} onBack={onBack} />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: /Pemantauan Suhu Pengiriman Vaksin/i })
    ).toBeInTheDocument()
    expect(screen.getByText(/Dermaga Bakauheni/i)).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')

    fireEvent.click(screen.getByRole('button', { name: /Hitung Denda Obat/i }))
    expect(screen.getByText(/72\.750\.000/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /SHP-2044/i }))
    expect(screen.getByText(/Insulin Suntik/i)).toBeInTheDocument()
    expect(screen.getByText('AMAN')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: /Bentuk Data Alat/i }))
    expect(screen.getByText(/"firmware": "v1\.2"/)).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /kembali ke portofolio/i }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
