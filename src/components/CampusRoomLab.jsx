import { useState } from 'react'
import { INITIAL_CAMPUS_ROOMS, WORKFLOW_COMPARISON } from '../data/campusRoomData.js'
import { ArrowLeftIcon, MoonIcon, SunIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

export function CampusRoomLab({ theme, onToggleTheme, onBack }) {
  const [rooms, setRooms] = useState(INITIAL_CAMPUS_ROOMS)
  const [selectedRoomId, setSelectedRoomId] = useState(INITIAL_CAMPUS_ROOMS[0].id)
  const [activeView, setActiveView] = useState('schedule')
  const [eventTitle, setEventTitle] = useState('')
  const [feedback, setFeedback] = useState({ message: '', tone: 'neutral' })

  const activeRoom = rooms.find((r) => r.id === selectedRoomId) ?? rooms[0]
  const isDark = theme === 'dark'

  function handleBookSlot(slot) {
    if (slot.bookedBy) {
      const nextAvailable = activeRoom.slots.find((s) => !s.bookedBy)
      const suggestion = nextAvailable
        ? ` Coba pilih jam kosong ${nextAvailable.time}.`
        : ' Semua jam di ruangan ini sudah penuh hari ini.'
      setFeedback({
        message: `Jam ${slot.time} ditolak otomatis karena sudah dipakai "${slot.bookedBy}".${suggestion}`,
        tone: 'danger',
      })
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
    setFeedback({
      message: `Berhasil dikunci: ${activeRoom.name} (${slot.time}) untuk "${cleanTitle}".`,
      tone: 'ok',
    })
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--border-line)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2.5 sm:px-8">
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
            className={`inline-flex min-h-10 items-center gap-2 text-[13px] font-medium text-[var(--ink-secondary)] transition-[color] duration-150 hover:text-[var(--ink-primary)] ${focusRing}`}
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Kembali ke Portofolio</span>
          </a>

          <div className="flex items-center gap-2.5">
            <span translate="no" className="font-mono-spec hidden text-xs text-[var(--ink-muted)] sm:inline">
              System Analysis &amp; Room Timetable
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className={`tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-8 md:w-8 ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-3.5 w-3.5" /> : <MoonIcon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-3xl">
              Jadwal Peminjaman Ruangan Kampus
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              Jadwal tiap ruangan dibuka transparan per dua jam supaya mahasiswa langsung tahu jam
              kosong tanpa bolak-balik mengantar formulir kertas.
            </p>
          </div>

          <div
            role="group"
            aria-label="Mode tampilan studi kasus"
            className="inline-flex self-start rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] p-1 sm:self-auto"
          >
            <button
              type="button"
              aria-pressed={activeView === 'schedule'}
              onClick={() => setActiveView('schedule')}
              className={`tactile-press min-h-8 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium ${focusRing} ${
                activeView === 'schedule'
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Jadwal Hari Ini
            </button>
            <button
              type="button"
              aria-pressed={activeView === 'workflow'}
              onClick={() => setActiveView('workflow')}
              className={`tactile-press min-h-8 cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium ${focusRing} ${
                activeView === 'workflow'
                  ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Alur Lama vs Baru
            </button>
          </div>
        </div>

        {activeView === 'workflow' ? (
          <div className="mt-6 grid divide-y divide-[var(--border-line)] overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] md:grid-cols-2 md:divide-x md:divide-y-0">
            <section aria-label="Alur lama formulir kertas" className="p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-line)] pb-3">
                <h2 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {WORKFLOW_COMPARISON.manual.title}
                </h2>
                <span className="font-mono-spec text-xs text-[var(--ink-muted)]">
                  {WORKFLOW_COMPARISON.manual.duration}
                </span>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {WORKFLOW_COMPARISON.manual.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono-spec mt-0.5 text-xs text-[var(--ink-muted)]">
                      {idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-label="Alur baru sistem digital" className="p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-line)] pb-3">
                <h2 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {WORKFLOW_COMPARISON.digital.title}
                </h2>
                <span className="font-mono-spec text-xs font-medium text-[var(--status-ok)]">
                  {WORKFLOW_COMPARISON.digital.duration}
                </span>
              </div>
              <ol className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                {WORKFLOW_COMPARISON.digital.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-mono-spec mt-0.5 text-xs font-semibold text-[var(--status-ok)]">
                      {idx + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        ) : (
          <section
            aria-label="Simulasi pemesanan ruangan"
            className="mt-6 overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)]"
          >
            {/* Room Tabs & Inline Event Input Toolbar */}
            <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-line)] bg-[var(--bg-elevated)] p-4 sm:p-5 lg:flex-row lg:items-end">
              <div>
                <span className="block text-xs font-medium text-[var(--ink-secondary)]">
                  Pilih ruangan kampus
                </span>
                <div
                  role="group"
                  aria-label="Daftar ruangan kampus"
                  className="mt-1.5 flex flex-wrap gap-1.5"
                >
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
                          setFeedback({ message: '', tone: 'neutral' })
                        }}
                        className={`tactile-press inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium ${focusRing} ${
                          active
                            ? 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                            : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <span>{room.name}</span>
                        <span
                          translate="no"
                          className={`font-mono-spec text-[11px] ${
                            openCount > 0 ? 'text-[var(--status-ok)]' : 'text-[var(--ink-muted)]'
                          }`}
                        >
                          {openCount} kosong
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="w-full lg:w-72">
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
                  placeholder="Contoh: Rapat Panitia Kampus"
                  className={`mt-1.5 min-h-9 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-xs ${focusRing}`}
                />
              </div>
            </div>

            {/* Room Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-line)] px-4 py-3 text-xs sm:px-6">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-semibold text-[var(--ink-primary)]">{activeRoom.name}</h2>
                <span className="text-[var(--ink-muted)]">
                  · {activeRoom.capacity} · {activeRoom.facilities}
                </span>
              </div>
              <span className="text-[11px] text-[var(--ink-muted)]">
                Klik jam kosong untuk mengunci jadwal, atau jam terisi untuk uji tolak bentrok
              </span>
            </div>

            {/* Flush Hairline Timetable Rows */}
            <div className="divide-y divide-[var(--border-line)]">
              {activeRoom.slots.map((slot) => {
                const occupied = Boolean(slot.bookedBy)
                return (
                  <div
                    key={slot.id}
                    className="grid gap-3 px-4 py-3.5 transition-[background-color] duration-150 hover:bg-[var(--bg-hover)] sm:grid-cols-[150px_1fr_auto] sm:items-center sm:gap-4 sm:px-6"
                  >
                    <span translate="no" className="font-mono-spec text-xs font-medium text-[var(--ink-primary)]">
                      {slot.time}
                    </span>

                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{
                          backgroundColor: occupied ? 'var(--ink-muted)' : 'var(--status-ok)',
                        }}
                      />
                      <span
                        className={`truncate text-sm ${
                          occupied
                            ? 'text-[var(--ink-secondary)]'
                            : 'font-medium text-[var(--ink-primary)]'
                        }`}
                      >
                        {occupied ? slot.bookedBy : 'Slot tersedia untuk dipinjam'}
                      </span>
                    </div>

                    <div className="sm:justify-self-end">
                      <button
                        type="button"
                        onClick={() => handleBookSlot(slot)}
                        className={`tactile-press min-h-9 w-full cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium sm:w-auto ${focusRing} ${
                          occupied
                            ? 'border border-[var(--border-line)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                            : 'bg-[var(--accent-primary)] font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)]'
                        }`}
                      >
                        {occupied ? 'Cek Info Bentrok' : 'Pesan Jam Ini'}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Live Status Footer Bar */}
            <div
              role="status"
              aria-live="polite"
              className={`font-mono-spec border-t border-[var(--border-line)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs sm:px-6 ${
                feedback.tone === 'danger'
                  ? 'text-[var(--status-danger)]'
                  : feedback.tone === 'ok'
                    ? 'text-[var(--status-ok)]'
                    : 'text-[var(--ink-muted)]'
              }`}
            >
              {feedback.message || 'Status: Pilih salah satu jam di atas untuk mencoba simulasi.'}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
