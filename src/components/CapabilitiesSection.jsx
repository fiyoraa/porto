import { Fragment, useState } from 'react'

export function CapabilitiesSection({ systemFlow, pillars }) {
  const [activePillarId, setActivePillarId] = useState(null)
  const [hoveredPillarId, setHoveredPillarId] = useState(null)

  function handleSelectPillar(pillarId) {
    setActivePillarId((prev) => (prev === pillarId ? null : pillarId))
  }

  const effectivePillarId = activePillarId ?? hoveredPillarId

  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-b border-[var(--border-line)] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-baseline gap-3">
              <span
                translate="no"
                className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
              >
                02 //
              </span>
              <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
                Capabilities &amp; Tools
              </h2>
            </div>
            <p className="mt-2 max-w-[62ch] text-sm text-[var(--ink-secondary)] sm:text-base">
              Fondasi perkuliahan Sistem Informasi dari analisis kebutuhan hingga arsitektur data.
              Klik salah satu tahap pada alur sistem di bawah untuk menyorot pilar terkait.
            </p>
          </div>

          {activePillarId !== null ? (
            <button
              type="button"
              onClick={() => setActivePillarId(null)}
              className="font-mono-spec self-start rounded border border-[var(--border-line)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--ink-secondary)] transition-[color,border-color] duration-150 hover:border-[var(--accent-primary)] hover:text-[var(--accent-text)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              Reset sorotan
            </button>
          ) : null}
        </div>

        {/* Interactive System Blueprint Connector */}
        <div
          role="group"
          aria-label="Alur arsitektur sistem informasi"
          className="blueprint-panel mt-8 flex flex-col items-stretch justify-between gap-3 rounded-lg p-4 sm:flex-row sm:items-center sm:p-5"
        >
          {systemFlow.map((node, index) => {
            const isSelected = activePillarId === node.id
            const isLast = index === systemFlow.length - 1

            return (
              <Fragment key={node.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectPillar(node.id)}
                  onMouseEnter={() => setHoveredPillarId(node.id)}
                  onMouseLeave={() =>
                    setHoveredPillarId((prev) => (prev === node.id ? null : prev))
                  }
                  className={`flex flex-1 cursor-pointer items-center justify-between gap-3 rounded-md border px-4 py-3 text-left transition-[border-color,background-color,color] duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)] ${
                    isSelected
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                      : 'border-[var(--border-line)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
                  }`}
                >
                  <span translate="no" className="font-mono-spec text-xs font-semibold">
                    {node.code}
                  </span>
                  <span translate="no" className="text-sm font-semibold">
                    {node.shortLabel}
                  </span>
                </button>

                {!isLast ? (
                  <span
                    aria-hidden="true"
                    className="font-mono-spec hidden text-sm font-semibold text-[var(--accent-primary)] sm:inline"
                  >
                    ──▶
                  </span>
                ) : null}
              </Fragment>
            )
          })}
        </div>

        {/* 3 Structured Capability Pillars */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar) => {
            const highlightState =
              effectivePillarId === null
                ? 'neutral'
                : effectivePillarId === pillar.id
                  ? 'true'
                  : 'false'

            return (
              <article
                key={pillar.id}
                data-pillar-id={pillar.id}
                data-highlighted={highlightState}
                className={`rounded-lg border p-6 transition-[border-color,background-color,opacity] duration-150 ${
                  highlightState === 'true'
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-elevated)] shadow-xs'
                    : highlightState === 'false'
                      ? 'border-[var(--border-line)] bg-[var(--bg-elevated)] opacity-65'
                      : 'border-[var(--border-line)] bg-[var(--bg-elevated)]'
                }`}
              >
                <div className="flex items-baseline justify-between border-b border-dashed border-[var(--border-line)] pb-3">
                  <span
                    translate="no"
                    className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
                  >
                    {pillar.code}
                  </span>
                  <span
                    translate="no"
                    className="font-mono-spec text-[11px] text-[var(--ink-muted)]"
                  >
                    {pillar.items.length} ITEMS
                  </span>
                </div>

                <h3
                  translate="no"
                  className="font-editorial mt-4 text-xl font-semibold text-[var(--ink-primary)]"
                >
                  {pillar.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {pillar.summary}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {pillar.items.map((item) => {
                    const isLearning = item.status === 'learning'
                    return (
                      <li
                        key={item.name}
                        className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-medium ${
                          isLearning
                            ? 'border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                            : 'border-[var(--border-line)] bg-[var(--bg-canvas)] text-[var(--ink-primary)]'
                        }`}
                      >
                        <span translate="no">{item.name}</span>
                        {isLearning ? (
                          <span
                            translate="no"
                            className="font-mono-spec rounded bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-text)]"
                          >
                            learning
                          </span>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
