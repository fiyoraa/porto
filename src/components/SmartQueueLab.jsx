import { useState } from 'react'
import {
  INITIAL_QUEUE_TICKETS,
  QueueTicket,
  SERVICE_TYPES,
  assignNextCounter,
  computeCounterSchedule,
} from '../data/smartQueueData.js'
import { ArrowLeftIcon, MoonIcon, SunIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function SmartQueueLab({ theme, onToggleTheme, onBack }) {
  const [tickets, setTickets] = useState(INITIAL_QUEUE_TICKETS)
  const [nextSeq, setNextSeq] = useState(106)
  const [visitorName, setVisitorName] = useState('')
  const [selectedServiceId, setSelectedServiceId] = useState('quick')
  const [statusNote, setStatusNote] = useState('')

  const schedule = computeCounterSchedule(tickets)
  const nextCounterPreview = assignNextCounter(tickets)
  const isDark = theme === 'dark'

  function handleAddTicket(event) {
    event.preventDefault()
    const cleanName = visitorName.trim() || `Pengunjung #${nextSeq}`
    const code = `A-${nextSeq}`
    const created = new QueueTicket({
      code,
      visitorName: cleanName,
      serviceId: selectedServiceId,
    })
    const targetCounter = assignNextCounter(tickets)

    setTickets((prev) => [...prev, created])
    setNextSeq((prev) => prev + 1)
    setVisitorName('')
    setStatusNote(`${cleanName} (${code}) otomatis diarahkan ke ${targetCounter}.`)
  }

  function handleCompleteFront(counterName) {
    const frontTicket = schedule.counters[counterName].tickets[0]
    if (!frontTicket) {
      return
    }
    setTickets((prev) => prev.filter((item) => item.code !== frontTicket.code))
    setStatusNote(`Giliran ${frontTicket.visitorName} di ${counterName} selesai dilayani.`)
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
            className={`inline-flex items-center gap-2 text-sm font-medium text-[var(--ink-secondary)] transition-[color] duration-150 hover:text-[var(--ink-primary)] ${focusRing}`}
          >
            <ArrowLeftIcon className="h-4 w-4" />
            <span>Kembali ke Portofolio</span>
          </a>

          <div className="flex items-center gap-3">
            <span translate="no" className="font-mono-spec hidden text-xs text-[var(--ink-muted)] sm:inline">
              Web App &amp; OOP Case Study
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] text-[var(--ink-secondary)] transition-[color,border-color] duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-4 w-4" /> : <MoonIcon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-4xl">
            AntrePintar: Hitung Otomatis Jam Giliran Layanan
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            Kalau orang yang cuma mau ambil berkas 10 menit disuruh antre di belakang tiga orang
            pemeriksaan lengkap, ruang tunggu bakal penuh sesak. Aplikasi ini membagi pendaftar ke
            loket yang paling cepat kosong dan menghitung jam mulai tiap orang sesuai jenis
            keperluannya.
          </p>
        </div>

        {/* Comparison Summary */}
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          <div className="surface-card p-5">
            <p className="text-xs text-[var(--ink-muted)]">Rata-rata tunggu antrean biasa (1 jalur)</p>
            <p className="font-mono-spec mt-1.5 text-2xl font-semibold text-[var(--ink-secondary)]">
              {schedule.avgSingleLineWait} menit
            </p>
          </div>
          <div className="surface-card p-5">
            <p className="text-xs text-[var(--ink-muted)]">Rata-rata tunggu di AntrePintar</p>
            <p className="font-mono-spec mt-1.5 text-2xl font-semibold text-[var(--accent-text)]">
              {schedule.avgSmartWait} menit
            </p>
          </div>
          <div className="surface-card p-5">
            <p className="text-xs text-[var(--ink-muted)]">Waktu tunggu yang dihemat per orang</p>
            <p className="font-mono-spec mt-1.5 text-2xl font-semibold text-[var(--ink-primary)]">
              Hemat {schedule.savedMinutesPerPerson} menit
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.95fr_1.45fr] lg:items-start">
          {/* Add Visitor Form */}
          <section aria-label="Form ambil nomor antrean" className="surface-card p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              Coba Tambah Pengunjung Baru
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              Pendaftar berikutnya otomatis masuk ke <strong>{nextCounterPreview}</strong> karena
              antreannya paling cepat selesai.
            </p>

            <form onSubmit={handleAddTicket} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="visitor-name-input"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  Nama pengunjung
                </label>
                <input
                  id="visitor-name-input"
                  name="visitorName"
                  type="text"
                  autoComplete="off"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Contoh: Rina Sari…"
                  className={`mt-1.5 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] ${focusRing}`}
                />
              </div>

              <fieldset>
                <legend className="text-xs font-medium text-[var(--ink-secondary)]">
                  Pilih jenis keperluan
                </legend>
                <div className="mt-2 space-y-2">
                  {SERVICE_TYPES.map((service) => {
                    const checked = selectedServiceId === service.id
                    return (
                      <label
                        key={service.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border p-3 transition-[border-color,background-color] duration-150 ${
                          checked
                            ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)]'
                            : 'border-[var(--border-line)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="serviceType"
                            value={service.id}
                            checked={checked}
                            onChange={() => setSelectedServiceId(service.id)}
                            className="accent-[var(--accent-primary)]"
                          />
                          <span>
                            <span className="block text-sm font-medium text-[var(--ink-primary)]">
                              {service.label}
                            </span>
                            <span className="block text-xs text-[var(--ink-muted)]">
                              {service.note}
                            </span>
                          </span>
                        </span>
                        <span className="font-mono-spec shrink-0 text-xs font-medium text-[var(--accent-text)]">
                          {service.minutes}m
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <button
                type="submit"
                className={`w-full cursor-pointer rounded-lg bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] ${focusRing}`}
              >
                Ambil Nomor Antrean
              </button>
            </form>

            <div
              role="status"
              aria-live="polite"
              className="font-mono-spec mt-3 min-h-4 text-xs text-[var(--accent-text)]"
            >
              {statusNote}
            </div>
          </section>

          {/* 2 Active Counters */}
          <div className="grid gap-4 sm:grid-cols-2">
            {['Loket 1', 'Loket 2'].map((counterName) => {
              const bucket = schedule.counters[counterName]
              return (
                <section
                  key={counterName}
                  aria-label={`Daftar antrean ${counterName}`}
                  className="surface-card flex flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-2 border-b border-[var(--border-line)] pb-3">
                      <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                        {counterName}
                      </h2>
                      <span className="font-mono-spec text-xs text-[var(--ink-muted)]">
                        Total beban: {bucket.totalMinutes} menit
                      </span>
                    </div>

                    {bucket.tickets.length > 0 ? (
                      <ol className="mt-4 space-y-2.5">
                        {bucket.tickets.map((ticket, idx) => (
                          <li
                            key={ticket.code}
                            className={`rounded-lg border p-3 ${
                              idx === 0
                                ? 'border-[var(--accent-border)] bg-[var(--accent-tint)]'
                                : 'border-[var(--border-line)] bg-[var(--bg-canvas)]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span translate="no" className="font-mono-spec text-xs font-medium text-[var(--accent-text)]">
                                {ticket.code} · {idx === 0 ? 'Sedang Dilayani' : `Tunggu ${ticket.waitMinutes}m`}
                              </span>
                              <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
                                {ticket.startClock} s/d {ticket.endClock}
                              </span>
                            </div>
                            <p className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                              {ticket.visitorName}
                            </p>
                            <p className="text-xs text-[var(--ink-secondary)]">
                              {ticket.serviceLabel} ({ticket.minutes} menit)
                            </p>
                          </li>
                        ))}
                      </ol>
                    ) : (
                      <p className="mt-6 text-sm text-[var(--ink-muted)]">
                        Loket kosong, pendaftar baru langsung dilayani tanpa antre.
                      </p>
                    )}
                  </div>

                  {bucket.tickets.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => handleCompleteFront(counterName)}
                      className={`mt-4 w-full cursor-pointer rounded-lg border border-[var(--border-strong)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-[border-color,color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] ${focusRing}`}
                    >
                      Selesaikan Giliran Terdepan ({counterName})
                    </button>
                  ) : null}
                </section>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
