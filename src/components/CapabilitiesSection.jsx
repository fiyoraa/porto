import { useState } from 'react'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function CapabilitiesSection({ systemFlow, pillars }) {
  const [filterId, setFilterId] = useState(null)

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-12 sm:py-16 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance text-[var(--ink-primary)] sm:text-3xl">
          Kemampuan
        </h2>

        <div
          role="group"
          aria-label="Filter bidang kemampuan"
          className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 sm:mx-0 sm:flex-wrap sm:px-0 sm:pb-0"
        >
          <button
            type="button"
            aria-pressed={filterId === null}
            onClick={() => setFilterId(null)}
            className={`min-h-10 shrink-0 cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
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
                className={`min-h-10 shrink-0 cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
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

      {/* Mobile: compact inline skill chips; Tablet: 2-col hybrid grid; Desktop: 3-col vertical lists */}
      <div className="mt-7 grid gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-3 lg:gap-10">
        {pillars.map((pillar, index) => {
          const state = filterId === null ? 'neutral' : filterId === pillar.id ? 'true' : 'false'
          const tabletSpan = index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
          return (
            <div
              key={pillar.id}
              data-pillar-id={pillar.id}
              data-highlighted={state}
              className={`border-t pt-5 transition-[border-color,opacity] duration-150 ${tabletSpan} ${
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

              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                {pillar.summary}
              </p>

              {/* Inline wrap chips on Smartphone/Tablet; clean itemized rows on Desktop */}
              <ul className="mt-4 flex flex-wrap gap-2 lg:block lg:space-y-2">
                {pillar.items.map((item) => {
                  const isLearning = item.status === 'learning'
                  return (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--ink-primary)] lg:flex lg:justify-between lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-0 lg:text-sm"
                    >
                      <span translate="no">{item.name}</span>
                      {isLearning ? (
                        <span
                          translate="no"
                          className="font-mono-spec rounded border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[10px] text-[var(--accent-text)] lg:text-[11px]"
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
