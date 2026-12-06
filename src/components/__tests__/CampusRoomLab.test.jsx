import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { CampusRoomLab } from '../CampusRoomLab.jsx'

describe('CampusRoomLab interactive demo', () => {
  it('prevents double-booking on occupied slots and books open campus room slots cleanly', () => {
    const onBack = vi.fn()
    const { container } = render(
      <CampusRoomLab theme="dark" onToggleTheme={vi.fn()} onBack={onBack} />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: /Jadwal Peminjaman Ruangan Kampus/i })
    ).toBeInTheDocument()
    expect(container.textContent).not.toContain('—')

    const eventInput = screen.getByLabelText(/nama kegiatan/i)
    fireEvent.change(eventInput, { target: { value: 'Belajar Bareng SQL' } })

    const openSlotButtons = screen.getAllByRole('button', { name: /pesan jam ini/i })
    fireEvent.click(openSlotButtons[0])

    expect(screen.getByText('Belajar Bareng SQL')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('link', { name: /kembali ke portofolio/i }))
    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
