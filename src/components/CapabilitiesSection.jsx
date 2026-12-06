import { useState } from 'react'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function CapabilitiesSection({ systemFlow, pillars }) {
  const [filterId, setFilterId] = useState(null)

  return (
    <section
      id="capabilities"
      className="scroll-mt-24 border-t border-[var(--border-line)] pt-16 pb-16 sm:pt-20 sm:pb-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-baseline">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance text-[var(--ink-primary)] sm:text-3xl">
          Kemampuan
        </h2>

        <div role="group" aria-label="Filter bidang kemampuan" className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={filterId === null}
            onClick={() => setFilterId(null)}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
              filterId === null
                ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Semua
          </button>

          {systemFlow.map((node) => {
            const selected = filterId === node.id
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilterId((prev) => (prev === node.id ? null : node.id))}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
                  selected
                    ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span translate="no">{node.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10">
        {pillars.map((pillar) => {
          const state = filterId === null ? 'neutral' : filterId === pillar.id ? 'true' : 'false'
          return (
            <div
              key={pillar.id}
              data-pillar-id={pillar.id}
              data-highlighted={state}
              className={`border-t pt-5 transition-[border-color,opacity] duration-150 ${
                state === 'true'
                  ? 'border-[var(--accent-primary)]'
                  : state === 'false'
                    ? 'border-[var(--border-line)] opacity-45'
                    : 'border-[var(--border-strong)]'
              }`}
            >
              <h3 translate="no" className="text-base font-semibold text-[var(--ink-primary)]">
                {pillar.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                {pillar.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {pillar.items.map((item) => {
                  const isLearning = item.status === 'learning'
                  return (
                    <li
                      key={item.name}
                      className="flex items-center justify-between gap-2 text-sm text-[var(--ink-primary)]"
                    >
                      <span translate="no">{item.name}</span>
                      {isLearning ? (
                        <span
                          translate="no"
                          className="font-mono-spec rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[11px] text-[var(--accent-text)]"
                        >
                          learning
                        </span>
                      ) : null}
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>
    </section>
  )
}
