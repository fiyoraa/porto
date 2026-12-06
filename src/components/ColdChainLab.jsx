import { useState } from 'react'
import {
  COLDCHAIN_SHIPMENTS,
  getShipmentById,
  runMongoScenario,
  runSqlScenario,
} from '../data/coldChainData.js'
import { LanguageToggleButton } from './BentoHeader.jsx'
import { ArrowLeftIcon, MoonIcon, SunIcon } from './Icons.jsx'

const SQL_TABS = {
  id: [
    { key: 'custody_lag', label: 'Lama Jalan Antar Pos' },
    { key: 'sla_exposure', label: 'Hitung Denda Obat' },
    { key: 'schema_ddl', label: 'Aturan Pengunci Tabel' },
  ],
  en: [
    { key: 'custody_lag', label: 'Checkpoint Transit Time' },
    { key: 'sla_exposure', label: 'SLA Penalty Check' },
    { key: 'schema_ddl', label: 'Schema Guardrails' },
  ],
}

const MONGO_TABS = {
  id: [
    { key: 'excursion_pipeline', label: 'Rekap Suhu Sensor' },
    { key: 'polymorphic_payload', label: 'Bentuk Data Alat' },
  ],
  en: [
    { key: 'excursion_pipeline', label: 'Excursion Summary' },
    { key: 'polymorphic_payload', label: 'Sensor Payload Shape' },
  ],
}

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

function getToneDotColor(tone) {
  if (tone === 'breach') return 'var(--status-danger)'
  if (tone === 'warn') return 'var(--status-warn)'
  return 'var(--status-ok)'
}

function getToneTextColor(tone) {
  if (tone === 'breach') return 'text-[var(--status-danger)]'
  if (tone === 'warn') return 'text-[var(--status-warn)]'
  return 'text-[var(--status-ok)]'
}

function TemperatureStrip({ shipment, isEn }) {
  const points = shipment.telemetry
  const allValues = [
    ...points.map((p) => p.tempC),
    shipment.minTempC - 1.5,
    shipment.maxTempC + 1.8,
  ]
  const minVal = Math.min(...allValues)
  const maxVal = Math.max(...allValues)
  const span = Math.max(maxVal - minVal, 1)

  const width = 820
  const height = 168
  const padX = 42
  const padY = 24
  const innerW = width - padX * 2
  const innerH = height - padY * 2

  function toX(idx) {
    if (points.length <= 1) return padX
    return padX + (idx / (points.length - 1)) * innerW
  }

  function toY(val) {
    return padY + (1 - (val - minVal) / span) * innerH
  }

  const safeTopY = toY(shipment.maxTempC)
  const safeBottomY = toY(shipment.minTempC)
  const polylinePoints = points
    .map((pt, i) => `${toX(i).toFixed(1)},${toY(pt.tempC).toFixed(1)}`)
    .join(' ')

  return (
    <div className="border-b border-[var(--border-line)] px-4 py-4 sm:px-6 sm:py-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-sm font-semibold text-[var(--ink-primary)]">
          {isEn
            ? `Cooling Box Temperature Curve (${shipment.unitId} · Sensor ${shipment.sensorFirmware})`
            : `Grafik Suhu Boks Pendingin (${shipment.unitId} · Sensor ${shipment.sensorFirmware})`}
        </h2>
        <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
          {isEn
            ? `Safe band ${shipment.minTempC}°C to ${shipment.maxTempC}°C`
            : `Batas aman ${shipment.minTempC}°C s/d ${shipment.maxTempC}°C`}
        </span>
      </div>

      <p className="mt-1 text-[13px] leading-relaxed text-[var(--ink-secondary)]">
        {isEn ? shipment.summaryNoteEn : shipment.summaryNote}
      </p>

      <div className="mt-3 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={
            isEn
              ? `Shipment temperature chart ${shipment.id}`
              : `Grafik suhu pengiriman ${shipment.id}`
          }
          className="h-40 min-w-[540px] w-full"
        >
          <rect
            x={padX}
            y={safeTopY}
            width={innerW}
            height={Math.max(safeBottomY - safeTopY, 4)}
            fill="var(--status-ok-bg)"
          />
          <line
            x1={padX}
            x2={width - padX}
            y1={safeTopY}
            y2={safeTopY}
            stroke="var(--border-strong)"
            strokeDasharray="3 3"
            strokeWidth="1"
          />
          <text
            x={width - padX - 4}
            y={safeTopY - 5}
            textAnchor="end"
            fontSize="10"
            fill="var(--ink-muted)"
            fontFamily="IBM Plex Mono, monospace"
          >
            {isEn ? `Max ${shipment.maxTempC}°C` : `Maks ${shipment.maxTempC}°C`}
          </text>

          <polyline
            fill="none"
            stroke="var(--ink-primary)"
            strokeWidth="1.75"
            points={polylinePoints}
          />

          {points.map((pt, idx) => {
            const cx = toX(idx)
            const cy = toY(pt.tempC)
            const isBreach = pt.tempC > shipment.maxTempC || pt.tempC < shipment.minTempC
            return (
              <g key={pt.time}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={isBreach ? 4.5 : 3}
                  fill={isBreach ? 'var(--status-danger)' : 'var(--bg-surface)'}
                  stroke={isBreach ? 'var(--status-danger)' : 'var(--ink-primary)'}
                  strokeWidth="1.75"
                />
                <text
                  x={cx}
                  y={cy - 9}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight={isBreach ? '600' : '400'}
                  fill={isBreach ? 'var(--status-danger)' : 'var(--ink-secondary)'}
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pt.tempC}°C
                </text>
                <text
                  x={cx}
                  y={height - 4}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--ink-muted)"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pt.time}
                </text>
              </g>
            )
          })}
        </svg>
      </div>
    </div>
  )
}

export function ColdChainLab({
  theme,
  onToggleTheme,
  lang = 'id',
  onToggleLang,
  onBack,
}) {
  const [shipmentId, setShipmentId] = useState(COLDCHAIN_SHIPMENTS[0].id)
  const [sqlTab, setSqlTab] = useState('custody_lag')
  const [mongoTab, setMongoTab] = useState('excursion_pipeline')

  const isEn = lang === 'en'
  const shipment = getShipmentById(shipmentId)
  const sqlOutput = runSqlScenario(shipmentId, sqlTab, lang)
  const mongoOutput = runMongoScenario(shipmentId, mongoTab, lang)
  const isDark = theme === 'dark'

  const sqlTabs = isEn ? SQL_TABS.en : SQL_TABS.id
  const mongoTabs = isEn ? MONGO_TABS.en : MONGO_TABS.id

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-[var(--border-line)] bg-[var(--bg-nav)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-8">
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
              SQL + MongoDB Workbench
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

      <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-semibold tracking-[-0.025em] text-balance text-[var(--ink-primary)] sm:text-3xl">
              {isEn
                ? 'Vaccine Cold-Chain Temperature Monitor'
                : 'Pemantauan Suhu Pengiriman Vaksin'}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {isEn ? (
                <>
                  Official custody handovers and financial penalties stay strict inside{' '}
                  <strong>SQL</strong>, while multi-shape cooling box telemetry is ingested in{' '}
                  <strong>MongoDB</strong>.
                </>
              ) : (
                <>
                  Catatan resmi serah-terima pos dan hitungan denda dikunci di{' '}
                  <strong>SQL</strong>, sementara kiriman angka sensor dari tiap boks pendingin
                  ditampung di <strong>MongoDB</strong>.
                </>
              )}
            </p>
          </div>

          <div
            role="group"
            aria-label={
              isEn ? 'Select pharmaceutical shipment batch' : 'Pilih batch pengiriman farmasi'
            }
            className="inline-flex flex-wrap gap-1 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] p-1"
          >
            {COLDCHAIN_SHIPMENTS.map((item) => {
              const active = item.id === shipmentId
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setShipmentId(item.id)}
                  className={`tactile-press inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium ${focusRing} ${
                    active
                      ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: getToneDotColor(item.statusTone) }}
                  />
                  <span translate="no" className="font-mono-spec">
                    {item.id}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface)]">
          <div className="grid divide-y divide-[var(--border-line)] border-b border-[var(--border-line)] bg-[var(--bg-elevated)] text-xs sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            <div className="px-4 py-3 sm:px-5">
              <span className="block text-[11px] text-[var(--ink-muted)]">
                {isEn ? 'Payload & Batch' : 'Muatan & Batch'}
              </span>
              <span className="mt-0.5 block font-medium text-[var(--ink-primary)]">
                {isEn ? shipment.productNameEn : shipment.productName}{' '}
                <span translate="no" className="font-mono-spec text-[var(--ink-muted)]">
                  ({shipment.batchCode})
                </span>
              </span>
            </div>
            <div className="px-4 py-3 sm:border-l sm:border-[var(--border-line)] sm:px-5 lg:border-l-0">
              <span className="block text-[11px] text-[var(--ink-muted)]">
                {isEn ? 'Transit Route' : 'Rute Pengiriman'}
              </span>
              <span className="mt-0.5 block font-medium text-[var(--ink-primary)]">
                {isEn ? shipment.routeEn : shipment.route}
              </span>
            </div>
            <div className="px-4 py-3 sm:border-t sm:border-[var(--border-line)] sm:px-5 lg:border-t-0">
              <span className="block text-[11px] text-[var(--ink-muted)]">
                {isEn ? 'Excursion Duration' : 'Durasi Lewat Batas'}
              </span>
              <span translate="no" className="font-mono-spec mt-0.5 block font-medium text-[var(--ink-primary)]">
                {isEn
                  ? `${shipment.actualBreachMinutes}m (max ${shipment.maxExcursionMin}m)`
                  : `${shipment.actualBreachMinutes}m (maks ${shipment.maxExcursionMin}m)`}
              </span>
            </div>
            <div className="px-4 py-3 sm:border-t sm:border-l sm:border-[var(--border-line)] sm:px-5 lg:border-t-0 lg:border-l-0">
              <span className="block text-[11px] text-[var(--ink-muted)]">
                {isEn ? 'Shipment Status' : 'Status Pengiriman'}
              </span>
              <span
                className={`mt-0.5 inline-flex items-center gap-1.5 font-medium ${getToneTextColor(
                  shipment.statusTone
                )}`}
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: getToneDotColor(shipment.statusTone) }}
                />
                <span>{isEn ? shipment.statusBadgeEn : shipment.statusBadge}</span>
              </span>
            </div>
          </div>

          <TemperatureStrip shipment={shipment} isEn={isEn} />

          <div className="divide-y divide-[var(--border-line)] lg:grid lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <section
              aria-label={isEn ? 'Relational SQL audit panel' : 'Panel audit SQL relasional'}
              className="flex min-w-0 flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-line)] px-4 py-3 sm:px-5">
                <h2 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {isEn ? 'SQL · Custody & Penalties' : 'SQL · Data Resmi & Denda'}
                </h2>
                <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
                  JOIN · LAG() · CHECK
                </span>
              </div>

              <div className="flex flex-wrap gap-1 border-b border-[var(--border-line)] bg-[var(--bg-elevated)] px-3 py-2 sm:px-4">
                {sqlTabs.map((tab) => {
                  const selected = sqlTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSqlTab(tab.key)}
                      className={`tactile-press min-h-8 cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${focusRing} ${
                        selected
                          ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <p className="px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:px-5">
                {sqlOutput.rationale}
              </p>

              <pre
                translate="no"
                className="font-mono-spec overflow-x-auto border-y border-[var(--border-line)] bg-[var(--bg-canvas)] px-4 py-3.5 text-[11.5px] leading-relaxed text-[var(--ink-primary)] sm:px-5"
              >
                <code>{sqlOutput.sql}</code>
              </pre>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--border-line)] bg-[var(--bg-elevated)]">
                      {sqlOutput.columns.map((col) => (
                        <th
                          key={col}
                          translate="no"
                          className="font-mono-spec px-3.5 py-2 text-[11px] font-medium text-[var(--ink-muted)]"
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-line)]">
                    {sqlOutput.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-[var(--bg-hover)]">
                        {sqlOutput.columns.map((col) => {
                          const cellValue = row[col]
                          const isDanger =
                            cellValue === 'KENA DENDA' ||
                            cellValue === 'Terbuka' ||
                            cellValue === 'PENALTY_DUE' ||
                            cellValue === 'Broken'
                          const isOk =
                            cellValue === 'AMAN' ||
                            cellValue === 'Utuh' ||
                            cellValue === 'CLEAR' ||
                            cellValue === 'Intact'
                          return (
                            <td
                              key={col}
                              translate="no"
                              className={`font-mono-spec px-3.5 py-2.5 text-[11.5px] ${
                                isDanger
                                  ? 'font-medium text-[var(--status-danger)]'
                                  : isOk
                                    ? 'font-medium text-[var(--status-ok)]'
                                    : 'text-[var(--ink-primary)]'
                              }`}
                            >
                              {cellValue}
                            </td>
                          )
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section
              aria-label={
                isEn
                  ? 'MongoDB document and aggregation panel'
                  : 'Panel dokumen dan agregasi MongoDB'
              }
              className="flex min-w-0 flex-col"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-line)] px-4 py-3 sm:px-5">
                <h2 className="text-sm font-semibold text-[var(--ink-primary)]">
                  {isEn ? 'MongoDB · Box Sensor Stream' : 'MongoDB · Sensor Suhu Boks'}
                </h2>
                <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
                  Document · Aggregate
                </span>
              </div>

              <div className="flex flex-wrap gap-1 border-b border-[var(--border-line)] bg-[var(--bg-elevated)] px-3 py-2 sm:px-4">
                {mongoTabs.map((tab) => {
                  const selected = mongoTab === tab.key
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setMongoTab(tab.key)}
                      className={`tactile-press min-h-8 cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${focusRing} ${
                        selected
                          ? 'bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-xs'
                          : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <p className="px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:px-5">
                {mongoOutput.rationale}
              </p>

              <pre
                translate="no"
                className="font-mono-spec overflow-x-auto border-y border-[var(--border-line)] bg-[var(--bg-canvas)] px-4 py-3.5 text-[11.5px] leading-relaxed text-[var(--ink-primary)] sm:px-5"
              >
                <code>{mongoOutput.pipelineCode}</code>
              </pre>

              <div className="flex-1 bg-[var(--bg-surface)]">
                <div className="border-b border-[var(--border-line)] bg-[var(--bg-elevated)] px-4 py-1.5 sm:px-5">
                  <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
                    Output JSON ({shipment.sensorFirmware})
                  </span>
                </div>
                <pre
                  translate="no"
                  className="font-mono-spec overflow-x-auto px-4 py-3.5 text-[11.5px] leading-relaxed text-[var(--ink-primary)] sm:px-5"
                >
                  <code>
                    {JSON.stringify(
                      mongoOutput.result ?? mongoOutput.sampleDocument,
                      null,
                      2
                    )}
                  </code>
                </pre>
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
