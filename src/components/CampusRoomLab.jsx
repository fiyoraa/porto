import { useState } from 'react'
import { INITIAL_CAMPUS_ROOMS, WORKFLOW_COMPARISON } from '../data/campusRoomData.js'
import { ArrowLeftIcon, MoonIcon, SunIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function CampusRoomLab({ theme, onToggleTheme, onBack }) {
  const [rooms, setRooms] = useState(INITIAL_CAMPUS_ROOMS)
  const [selectedRoomId, setSelectedRoomId] = useState(INITIAL_CAMPUS_ROOMS[0].id)
  const [eventTitle, setEventTitle] = useState('')
  const [feedback, setFeedback] = useState('')

  const activeRoom = rooms.find((r) => r.id === selectedRoomId) ?? rooms[0]
  const isDark = theme === 'dark'

  function handleBookSlot(slot) {
    if (slot.bookedBy) {
      const nextAvailable = activeRoom.slots.find((s) => !s.bookedBy)
      const suggestion = nextAvailable
        ? ` Coba pilih jam kosong ${nextAvailable.time}.`
        : ' Semua jam di ruangan ini sudah penuh hari ini.'
      setFeedback(
        `Jam ${slot.time} tidak bisa dipakai karena sudah dikunci untuk "${slot.bookedBy}".${suggestion}`
      )
      return
    }

    const cleanTitle = eventTitle.trim() || 'Diskusi Kelompok Mahasiswa'
    setRooms((prev) =>
      prev.map((room) =>
        room.id !== activeRoom.id
          ? room
          : {
              ...room,
              slots: room.slots.map((s) =>
                s.id === slot.id ? { ...s, bookedBy: cleanTitle } : s
              ),
            }
      )
    )
    setEventTitle('')
    setFeedback(`Berhasil! ${activeRoom.name} jam ${slot.time} dikunci untuk "${cleanTitle}".`)
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--border-line)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="./"
            onClick={(e) => {
              if (
                e.button === 0 &&
                !e.metaKey &&
                !e.ctrlKey &&
                !e.shiftKey &&
                !e.altKey &&
                onBack
              ) {
                e.preventDefault()
                onBack()
              }
            }}
            className={`inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-[color] duration-150 hover:text-[var(--ink-primary)] ${focusRing}`}
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Kembali ke Portofolio</span>
          </a>

          <div className="flex items-center gap-3">
            <span translate="no" className="font-mono-spec hidden text-xs text-[var(--ink-muted)] sm:inline">
              System Analysis &amp; UI/UX Case Study
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className={`inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] text-[var(--ink-secondary)] transition-[color,border-color] duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-9 md:w-9 ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-4xl">
            Jadwal Peminjaman Ruangan Kampus
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            Prototipe dari tugas analisis sistem peminjaman ruangan kuliah dan kegiatan mahasiswa.
            Jadwal tiap ruangan dibuka transparan per slot dua jam supaya peminjam langsung tahu jam
            mana yang masih kosong.
          </p>
        </div>

        {/* Before vs After Business Process */}
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <section aria-label="Alur lama formulir kertas" className="surface-card p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                {WORKFLOW_COMPARISON.manual.title}
              </h2>
              <span className="font-mono-spec text-xs text-[var(--ink-muted)]">
                {WORKFLOW_COMPARISON.manual.duration}
              </span>
            </div>
            <ol className="mt-4 space-y-2 text-sm text-[var(--ink-secondary)]">
              {WORKFLOW_COMPARISON.manual.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-spec text-xs text-[var(--ink-muted)]">{idx + 1}.</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-label="Alur baru sistem digital"
            className="surface-card border-[var(--accent-border)] p-5 sm:p-6"
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                {WORKFLOW_COMPARISON.digital.title}
              </h2>
              <span className="font-mono-spec text-xs font-medium text-[var(--accent-text)]">
                {WORKFLOW_COMPARISON.digital.duration}
              </span>
            </div>
            <ol className="mt-4 space-y-2.5 text-sm text-[var(--ink-primary)]">
              {WORKFLOW_COMPARISON.digital.steps.map((step, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]">
                    {idx + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Interactive Room Booking Prototype */}
        <section aria-label="Simulasi pemesanan ruangan" className="surface-card mt-6 p-5 sm:p-6">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.4fr] lg:items-start">
            <div>
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                1. Pilih Ruangan &amp; Isi Nama Kegiatan
              </h2>

              <div role="group" aria-label="Daftar ruangan kampus" className="mt-4 space-y-2">
                {rooms.map((room) => {
                  const active = room.id === activeRoom.id
                  const openCount = room.slots.filter((s) => !s.bookedBy).length
                  return (
                    <button
                      key={room.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedRoomId(room.id)
                        setFeedback('')
                      }}
                      className={`w-full cursor-pointer rounded-xl border p-3.5 text-left transition-[border-color,background-color] duration-150 ${focusRing} ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)]'
                          : 'border-[var(--border-line)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[var(--ink-primary)]">
                          {room.name}
                        </span>
                        <span className="font-mono-spec text-xs text-[var(--accent-text)]">
                          {openCount} jam kosong
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-[var(--ink-muted)]">
                        {room.capacity} · {room.facilities}
                      </p>
                    </button>
                  )
                })}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="campus-event-input"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Nama kegiatan atau organisasi
                </label>
                <input
                  id="campus-event-input"
                  name="eventTitle"
                  type="text"
                  autoComplete="off"
                  value={eventTitle}
                  onChange={(e) => setEventTitle(e.target.value)}
                  placeholder="Contoh: Rapat Panitia Kampus…"
                  className={`mt-1.5 min-h-11 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-sm ${focusRing}`}
                />
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                2. Jadwal {activeRoom.name} Hari Ini
              </h2>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                Klik slot yang kosong untuk memesan, atau klik slot yang sudah terisi untuk menguji
                penolak jadwal bentrok otomatis.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {activeRoom.slots.map((slot) => {
                  const occupied = Boolean(slot.bookedBy)
                  return (
                    <div
                      key={slot.id}
                      className={`flex flex-col justify-between rounded-xl border p-4 ${
                        occupied
                          ? 'border-[var(--border-line)] bg-[var(--bg-canvas)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span translate="no" className="font-mono-spec text-xs font-medium text-[var(--ink-primary)]">
                            {slot.time}
                          </span>
                          <span
                            className={`font-mono-spec rounded px-2 py-0.5 text-[11px] ${
                              occupied
                                ? 'bg-[var(--bg-elevated)] text-[var(--ink-muted)]'
                                : 'border border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                            }`}
                          >
                            {occupied ? 'Sudah Dipakai' : 'Kosong'}
                          </span>
                        </div>

                        <p className="mt-2 text-sm font-medium text-[var(--ink-primary)]">
                          {occupied ? slot.bookedBy : 'Belum ada peminjam'}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBookSlot(slot)}
                        className={`mt-4 min-h-11 w-full cursor-pointer rounded-lg px-3 py-2 text-xs font-semibold transition-[background-color,border-color,color] duration-150 ${focusRing} ${
                          occupied
                            ? 'border border-[var(--border-line)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                            : 'bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]'
                        }`}
                      >
                        {occupied ? 'Cek Info Bentrok' : 'Pesan Jam Ini'}
                      </button>
                    </div>
                  )
                })}
              </div>

              <div
                role="status"
                aria-live="polite"
                className="font-mono-spec mt-4 min-h-5 text-xs text-[var(--accent-text)]"
              >
                {feedback}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
