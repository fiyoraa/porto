import { useState } from 'react'
import {
  COLDCHAIN_SHIPMENTS,
  getShipmentById,
  runMongoScenario,
  runSqlScenario,
} from '../data/coldChainData.js'
import { ArrowLeftIcon, MoonIcon, SunIcon } from './Icons.jsx'

const SQL_TABS = [
  { key: 'custody_lag', label: 'Audit LAG() Serah-Terima' },
  { key: 'sla_exposure', label: 'Eksposur Klaim SLA' },
  { key: 'schema_ddl', label: 'DDL Kunci Relasional' },
]

const MONGO_TABS = [
  { key: 'excursion_pipeline', label: 'Pipeline Agregasi Suhu' },
  { key: 'polymorphic_payload', label: 'Dokumen Polimorfik' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

function TemperatureChart({ shipment }) {
  const points = shipment.telemetry
  const allValues = [
    ...points.map((p) => p.tempC),
    shipment.minTempC - 1.5,
    shipment.maxTempC + 1.8,
  ]
  const minVal = Math.min(...allValues)
  const maxVal = Math.max(...allValues)
  const span = Math.max(maxVal - minVal, 1)

  const width = 760
  const height = 190
  const padX = 44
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
    <div className="surface-card p-5 sm:p-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-base font-semibold text-[var(--ink-primary)]">
          Kurva Sensor Suhu Kontainer ({shipment.unitId} · Firmware {shipment.sensorFirmware})
        </h2>
        <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
          Rentang aman: {shipment.minTempC}°C s/d {shipment.maxTempC}°C
        </span>
      </div>

      <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{shipment.summaryNote}</p>

      <div className="mt-4 overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={`Grafik suhu pengiriman ${shipment.id}`}
          className="h-44 min-w-[560px] w-full"
        >
          <rect
            x={padX}
            y={safeTopY}
            width={innerW}
            height={Math.max(safeBottomY - safeTopY, 4)}
            fill="var(--accent-tint)"
          />
          <line
            x1={padX}
            x2={width - padX}
            y1={safeTopY}
            y2={safeTopY}
            stroke="var(--accent-primary)"
            strokeDasharray="4 4"
            strokeWidth="1"
          />
          <text
            x={width - padX - 4}
            y={safeTopY - 5}
            textAnchor="end"
            fontSize="10"
            fill="var(--accent-text)"
            fontFamily="IBM Plex Mono, monospace"
          >
            Batas atas {shipment.maxTempC}°C
          </text>

          <polyline
            fill="none"
            stroke="var(--ink-primary)"
            strokeWidth="2"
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
                  r={isBreach ? 5 : 3.5}
                  fill={isBreach ? 'var(--accent-primary)' : 'var(--bg-surface)'}
                  stroke={isBreach ? 'var(--accent-primary)' : 'var(--ink-primary)'}
                  strokeWidth="2"
                />
                <text
                  x={cx}
                  y={cy - 9}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight={isBreach ? '600' : '400'}
                  fill={isBreach ? 'var(--accent-text)' : 'var(--ink-secondary)'}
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

export function ColdChainLab({ theme, onToggleTheme, onBack }) {
  const [shipmentId, setShipmentId] = useState(COLDCHAIN_SHIPMENTS[0].id)
  const [sqlTab, setSqlTab] = useState('custody_lag')
  const [mongoTab, setMongoTab] = useState('excursion_pipeline')

  const shipment = getShipmentById(shipmentId)
  const sqlOutput = runSqlScenario(shipmentId, sqlTab)
  const mongoOutput = runMongoScenario(shipmentId, mongoTab)
  const isDark = theme === 'dark'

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
              SQL + MongoDB Polyglot Case Study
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
            ColdChain Rx — Audit Distribusi Farmasi &amp; Telemetry IoT
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
            Simulasi arsitektur <em>Polyglot Persistence</em> pada pengiriman vaksin dan reagen
            medis: kontrak pengiriman serta rantai serah-terima disimpan di <strong>SQL</strong>{' '}
            untuk menjamin kepatuhan audit ACID, sementara arus sensor suhu kontainer lintas versi
            firmware diolah menggunakan <strong>MongoDB</strong>.
          </p>
        </div>

        {/* Shipment Batch Switcher */}
        <div
          role="group"
          aria-label="Pilih batch pengiriman farmasi"
          className="mt-8 grid gap-3 md:grid-cols-3"
        >
          {COLDCHAIN_SHIPMENTS.map((item) => {
            const active = item.id === shipmentId
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setShipmentId(item.id)}
                className={`cursor-pointer rounded-xl border p-4 text-left transition-[border-color,background-color] duration-150 ${focusRing} ${
                  active
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-surface)]'
                    : 'border-[var(--border-line)] bg-[var(--bg-surface)] opacity-80 hover:border-[var(--border-strong)] hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span translate="no" className="font-mono-spec text-xs font-medium text-[var(--ink-primary)]">
                    {item.id}
                  </span>
                  <span
                    translate="no"
                    className={`font-mono-spec rounded px-2 py-0.5 text-[11px] font-medium ${
                      item.statusTone === 'breach'
                        ? 'border border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                        : 'border border-[var(--border-line)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {item.statusBadge}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-[var(--ink-primary)]">
                  {item.productName}
                </p>
                <p className="mt-1 text-xs text-[var(--ink-muted)]">{item.route}</p>
              </button>
            )
          })}
        </div>

        <div className="mt-5">
          <TemperatureChart shipment={shipment} />
        </div>

        {/* Dual Database Engine Comparison */}
        <div className="mt-6 grid gap-5 lg:grid-cols-2 lg:items-start">
          {/* SQL Relational Panel */}
          <section aria-label="Panel audit SQL relasional" className="surface-card p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 translate="no" className="text-lg font-semibold text-[var(--ink-primary)]">
                Relational SQL Store
              </h2>
              <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
                ACID · Foreign Keys · Window LAG()
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {SQL_TABS.map((tab) => {
                const selected = sqlTab === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSqlTab(tab.key)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
                      selected
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {sqlOutput.rationale}
            </p>

            <pre
              translate="no"
              className="font-mono-spec mt-4 overflow-x-auto rounded-lg border border-[var(--border-line)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]"
            >
              <code>{sqlOutput.sql}</code>
            </pre>

            <div className="mt-4 overflow-x-auto rounded-lg border border-[var(--border-line)]">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--border-line)] bg-[var(--bg-elevated)]">
                    {sqlOutput.columns.map((col) => (
                      <th
                        key={col}
                        translate="no"
                        className="font-mono-spec px-3 py-2 font-medium text-[var(--ink-muted)]"
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-line)]">
                  {sqlOutput.rows.map((row, rIdx) => (
                    <tr key={rIdx}>
                      {sqlOutput.columns.map((col) => (
                        <td
                          key={col}
                          translate="no"
                          className="font-mono-spec px-3 py-2.5 text-[var(--ink-primary)]"
                        >
                          {row[col]}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* MongoDB Document & Aggregation Panel */}
          <section aria-label="Panel dokumen dan agregasi MongoDB" className="surface-card p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 translate="no" className="text-lg font-semibold text-[var(--ink-primary)]">
                MongoDB Telemetry Store
              </h2>
              <span translate="no" className="font-mono-spec text-xs text-[var(--ink-muted)]">
                Polymorphic JSON · Aggregation Pipeline
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {MONGO_TABS.map((tab) => {
                const selected = mongoTab === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setMongoTab(tab.key)}
                    className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
                      selected
                        ? 'bg-[var(--accent-primary)] text-[var(--accent-contrast)]'
                        : 'bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
              {mongoOutput.rationale}
            </p>

            <pre
              translate="no"
              className="font-mono-spec mt-4 overflow-x-auto rounded-lg border border-[var(--border-line)] bg-[var(--bg-canvas)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]"
            >
              <code>{mongoOutput.pipelineCode}</code>
            </pre>

            <pre
              translate="no"
              className="font-mono-spec mt-4 overflow-x-auto rounded-lg border border-[var(--border-line)] bg-[var(--bg-elevated)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]"
            >
              <code>
                {JSON.stringify(
                  mongoOutput.result ?? mongoOutput.sampleDocument,
                  null,
                  2
                )}
              </code>
            </pre>
          </section>
        </div>
      </main>
    </div>
  )
}
