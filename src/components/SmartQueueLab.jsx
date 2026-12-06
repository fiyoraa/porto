import { useState } from 'react'
import {
  INITIAL_QUEUE_TICKETS,
  QueueTicket,
  SERVICE_TYPES,
  assignNextCounter,
  computeCounterSchedule,
} from '../data/smartQueueData.js'
import { LanguageToggleButton } from './BentoHeader.jsx'
import { ArrowLeftIcon, MoonIcon, SunIcon } from './Icons.jsx'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

function displayCounterName(counterKey, isEn) {
  if (!isEn) return counterKey
  return counterKey === 'Loket 1' ? 'Counter 1' : 'Counter 2'
}

export function SmartQueueLab({
  theme,
  onToggleTheme,
  lang = 'id',
  onToggleLang,
  onBack,
}) {
  const [tickets, setTickets] = useState(INITIAL_QUEUE_TICKETS)
  const [nextSeq, setNextSeq] = useState(106)
  const [visitorName, setVisitorName] = useState('')
  const [selectedServiceId, setSelectedServiceId] = useState('quick')
  const [statusNote, setStatusNote] = useState('')

  const isEn = lang === 'en'
  const schedule = computeCounterSchedule(tickets)
  const nextCounterPreview = assignNextCounter(tickets)
  const isDark = theme === 'dark'

  const maxLoadMinutes = Math.max(
    schedule.counters['Loket 1'].totalMinutes,
    schedule.counters['Loket 2'].totalMinutes,
    60
  )

  function handleAddTicket(event) {
    event.preventDefault()
    const fallbackName = isEn ? `Visitor #${nextSeq}` : `Pengunjung #${nextSeq}`
    const cleanName = visitorName.trim() || fallbackName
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
    setStatusNote(
      isEn
        ? `${cleanName} (${code}) routed to ${displayCounterName(targetCounter, true)}.`
        : `${cleanName} (${code}) diarahkan ke ${targetCounter}.`
    )
  }

  function handleCompleteFront(counterName) {
    const frontTicket = schedule.counters[counterName].tickets[0]
    if (!frontTicket) {
      return
    }
    setTickets((prev) => prev.filter((item) => item.code !== frontTicket.code))
    setStatusNote(
      isEn
        ? `Completed ${frontTicket.visitorName} at ${displayCounterName(counterName, true)}.`
        : `Giliran ${frontTicket.visitorName} di ${counterName} selesai.`
    )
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
            <span>{isEn ? 'Back to Portfolio' : 'Kembali ke Portofolio'}</span>
          </a>

          <div className="flex items-center gap-2">
            <span translate="no" className="font-mono-spec hidden text-xs text-[var(--ink-muted)] sm:inline">
              OOP Queue Scheduler
            </span>
            <LanguageToggleButton lang={lang} onToggleLang={onToggleLang} />
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                isDark
                  ? isEn
                    ? 'Switch to light mode'
                    : 'Ganti ke mode terang'
                  : isEn
                    ? 'Switch to dark mode'
                    : 'Ganti ke mode gelap'
              }
              className={`tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)] md:h-8 md:w-8 ${focusRing}`}
            >
              {isDark ? <SunIcon className="h-3.5 w-3.5" /> : <MoonIcon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-10">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-semibold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-3xl">
            {isEn ? 'Two-Counter Queue Simulation' : 'Simulasi Antrean Dua Loket'}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {isEn
              ? 'Each new arrival carries a service duration and is routed automatically to whichever counter clears its current workload earliest.'
              : 'Setiap pendaftar baru dihitung durasi keperluannya lalu diarahkan otomatis ke loket dengan sisa menit tunggu paling pendek.'}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-2 border-y border-[var(--border-line)] py-3 text-xs">
          <div className="flex items-baseline gap-2">
            <span className="text-[var(--ink-muted)]">
              {isEn ? '2-counter avg wait:' : 'Rata-rata 2 loket:'}
            </span>
            <span translate="no" className="font-mono-spec text-sm font-semibold text-[var(--ink-primary)]">
              {schedule.avgSmartWait} {isEn ? 'min' : 'menit'}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[var(--ink-muted)]">
              {isEn ? 'Single-line baseline:' : 'Jika 1 jalur biasa:'}
            </span>
            <span translate="no" className="font-mono-spec text-sm text-[var(--ink-secondary)]">
              {schedule.avgSingleLineWait} {isEn ? 'min' : 'menit'}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[var(--ink-muted)]">
              {isEn ? 'Difference:' : 'Selisih waktu:'}
            </span>
            <span translate="no" className="font-mono-spec font-medium text-[var(--status-ok)]">
              {isEn
                ? `saves ${schedule.savedMinutesPerPerson} min/person`
                : `hemat ${schedule.savedMinutesPerPerson} menit/orang`}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[310px_1fr] lg:items-start lg:gap-10">
          <section
            aria-label={isEn ? 'Issue queue ticket form' : 'Form ambil nomor antrean'}
            className="rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)] p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[var(--ink-primary)]">
                {isEn ? 'New Check-In' : 'Ambil Nomor Baru'}
              </h2>
              <span className="font-mono-spec text-[11px] text-[var(--status-ok)]">
                {isEn
                  ? `Next: ${displayCounterName(nextCounterPreview, true)}`
                  : `Ke ${nextCounterPreview}`}
              </span>
            </div>

            <form onSubmit={handleAddTicket} className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="visitor-name-input"
                  className="block text-xs font-medium text-[var(--ink-secondary)]"
                >
                  {isEn ? 'Visitor name' : 'Nama pengunjung'}
                </label>
                <input
                  id="visitor-name-input"
                  name="visitorName"
                  type="text"
                  autoComplete="off"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder={isEn ? 'e.g. Rina Sari' : 'Contoh: Rina Sari'}
                  className={`mt-1.5 min-h-10 w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-sm ${focusRing}`}
                />
              </div>

              <fieldset>
                <legend className="text-xs font-medium text-[var(--ink-secondary)]">
                  {isEn ? 'Service category' : 'Jenis keperluan'}
                </legend>
                <div className="mt-1.5 divide-y divide-[var(--border-line)] overflow-hidden rounded-lg border border-[var(--border-line)] bg-[var(--bg-canvas)]">
                  {SERVICE_TYPES.map((service) => {
                    const checked = selectedServiceId === service.id
                    return (
                      <label
                        key={service.id}
                        className={`flex cursor-pointer items-center justify-between gap-3 px-3 py-2.5 transition-[background-color] duration-150 ${
                          checked ? 'bg-[var(--bg-elevated)]' : 'hover:bg-[var(--bg-hover)]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="serviceType"
                            value={service.id}
                            checked={checked}
                            onChange={() => setSelectedServiceId(service.id)}
                            className="accent-[var(--ink-primary)]"
                          />
                          <span>
                            <span className="block text-xs font-medium text-[var(--ink-primary)]">
                              {isEn ? service.labelEn : service.label}
                            </span>
                            <span className="block text-[11px] text-[var(--ink-muted)]">
                              {isEn ? service.noteEn : service.note}
                            </span>
                          </span>
                        </span>
                        <span translate="no" className="font-mono-spec shrink-0 text-xs font-medium text-[var(--ink-secondary)]">
                          {service.minutes}m
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>

              <button
                type="submit"
                className={`tactile-press min-h-10 w-full cursor-pointer rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] hover:bg-[var(--accent-hover)] ${focusRing}`}
              >
                {isEn ? 'Take Queue Ticket' : 'Ambil Nomor Antrean'}
              </button>
            </form>

            <div
              role="status"
              aria-live="polite"
              className="font-mono-spec mt-3 min-h-4 text-[11.5px] text-[var(--ink-secondary)]"
            >
              {statusNote}
            </div>
          </section>

          <div className="space-y-8">
            {['Loket 1', 'Loket 2'].map((counterName) => {
              const bucket = schedule.counters[counterName]
              const loadRatioPct = Math.min(
                Math.round((bucket.totalMinutes / maxLoadMinutes) * 100),
                100
              )
              const isNextTarget = nextCounterPreview === counterName
              const counterLabel = displayCounterName(counterName, isEn)

              return (
                <section
                  key={counterName}
                  aria-label={isEn ? `${counterLabel} queue list` : `Daftar antrean ${counterName}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                        {counterLabel}
                      </h2>
                      <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
                        {isEn
                          ? `${bucket.totalMinutes} min queued`
                          : `${bucket.totalMinutes} menit antrean`}
                      </span>
                      {isNextTarget ? (
                        <span className="rounded bg-[var(--status-ok-bg)] px-2 py-0.5 text-[11px] font-medium text-[var(--status-ok)]">
                          {isEn ? 'Fastest lane' : 'Paling cepat kosong'}
                        </span>
                      ) : null}
                    </div>

                    {bucket.tickets.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => handleCompleteFront(counterName)}
                        className={`tactile-press min-h-9 cursor-pointer rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-muted)] ${focusRing}`}
                      >
                        {isEn
                          ? `Complete Front Ticket (${counterLabel})`
                          : `Selesaikan Giliran Terdepan (${counterName})`}
                      </button>
                    ) : null}
                  </div>

                  <div
                    aria-hidden="true"
                    className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]"
                  >
                    <div
                      className="h-full rounded-full bg-[var(--ink-primary)] transition-[width] duration-200"
                      style={{ width: `${loadRatioPct}%` }}
                    />
                  </div>

                  {bucket.tickets.length > 0 ? (
                    <ol className="mt-3 divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
                      {bucket.tickets.map((ticket, idx) => {
                        const isServing = idx === 0
                        return (
                          <li
                            key={ticket.code}
                            className="grid gap-2 py-3 sm:grid-cols-[164px_1fr_auto] sm:items-center sm:gap-4"
                          >
                            <div className="flex items-center gap-2 whitespace-nowrap">
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{
                                  backgroundColor: isServing
                                    ? 'var(--status-ok)'
                                    : 'var(--ink-muted)',
                                }}
                              />
                              <span translate="no" className="font-mono-spec text-xs font-medium text-[var(--ink-primary)]">
                                {ticket.code}
                              </span>
                              <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
                                {ticket.startClock}-{ticket.endClock}
                              </span>
                            </div>

                            <div className="min-w-0">
                              <span className="text-sm font-medium text-[var(--ink-primary)]">
                                {ticket.visitorName}
                              </span>
                              <span className="ml-2 text-xs text-[var(--ink-secondary)]">
                                · {isEn ? ticket.serviceLabelEn : ticket.serviceLabel} (
                                {ticket.minutes}m)
                              </span>
                            </div>

                            <div className="sm:text-right">
                              <span
                                className={`font-mono-spec text-xs ${
                                  isServing
                                    ? 'font-medium text-[var(--status-ok)]'
                                    : 'text-[var(--ink-muted)]'
                                }`}
                              >
                                {isServing
                                  ? isEn
                                    ? 'Now Serving'
                                    : 'Sedang Dilayani'
                                  : isEn
                                    ? `Wait ${ticket.waitMinutes}m`
                                    : `Tunggu ${ticket.waitMinutes}m`}
                              </span>
                            </div>
                          </li>
                        )
                      })}
                    </ol>
                  ) : (
                    <p className="mt-3 border-y border-[var(--border-line)] py-5 text-sm text-[var(--ink-muted)]">
                      {isEn
                        ? 'Counter is empty. Next visitor will be served immediately.'
                        : 'Loket kosong, pengunjung baru langsung dilayani tanpa antre.'}
                    </p>
                  )}
                </section>
              )
            })}
          </div>
        </div>
      </main>
    </div>
  )
}
