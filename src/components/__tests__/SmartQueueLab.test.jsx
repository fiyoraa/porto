import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SmartQueueLab } from '../SmartQueueLab.jsx'

describe('SmartQueueLab interactive demo', () => {
  it('adds a new visitor ticket to the fastest counter and completes front ticket cleanly', () => {
    const onBack = vi.fn()
    const { container } = render(
      <SmartQueueLab theme="dark" onToggleTheme={vi.fn()} onBack={onBack} />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: /Simulasi Antrean Dua Loket/i })
    ).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')

    const input = screen.getByLabelText(/nama pengunjung/i)
    fireEvent.change(input, { target: { value: 'Budi Santoso' } })
    fireEvent.click(screen.getByRole('button', { name: /ambil nomor antrean/i }))

    expect(screen.getByText('Budi Santoso')).toBeInTheDocument()

    const finishButtons = screen.getAllByRole('button', { name: /selesaikan giliran terdepan/i })
    fireEvent.click(finishButtons[0])

    fireEvent.click(screen.getByRole('link', { name: /kembali ke portofolio/i }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
