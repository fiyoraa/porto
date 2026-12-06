import { useState } from 'react'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function CapabilitiesSection({ systemFlow, pillars }) {
  const [filterId, setFilterId] = useState(null)

  return (
    <section id="capabilities" className="scroll-mt-24 pt-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p
            translate="no"
            className="font-mono-spec text-xs font-semibold tracking-wider text-[var(--accent-text)] uppercase"
          >
            Technical Stack
          </p>
          <h2
            translate="no"
            className="mt-1 text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl"
          >
            Capabilities &amp; Tools
          </h2>
        </div>

        <div role="group" aria-label="Filter area kemampuan" className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={filterId === null}
            onClick={() => setFilterId(null)}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[color,background-color,border-color] duration-150 ${focusRing} ${
              filterId === null
                ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                : 'border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]'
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
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-[color,background-color,border-color] duration-150 ${focusRing} ${
                  selected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                    : 'border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                <span translate="no" className="font-mono-spec">
                  {node.code}
                </span>{' '}
                <span translate="no">{node.shortLabel}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {pillars.map((pillar) => {
          const state = filterId === null ? 'neutral' : filterId === pillar.id ? 'true' : 'false'
          return (
            <article
              key={pillar.id}
              data-pillar-id={pillar.id}
              data-highlighted={state}
              className={`bento-card flex flex-col justify-between p-6 transition-[border-color,opacity] duration-150 ${
                state === 'true'
                  ? 'border-[var(--accent-primary)]'
                  : state === 'false'
                    ? 'opacity-50'
                    : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    translate="no"
                    className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]"
                  >
                    {pillar.code}
                  </span>
                  <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
                    {pillar.items.length} SKILLS
                  </span>
                </div>

                <h3
                  translate="no"
                  className="mt-3 text-lg font-bold tracking-tight text-[var(--ink-primary)]"
                >
                  {pillar.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                  {pillar.summary}
                </p>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-line)] pt-4">
                {pillar.items.map((item) => {
                  const isLearning = item.status === 'learning'
                  return (
                    <li
                      key={item.name}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                        isLearning
                          ? 'border-[var(--accent-border)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                          : 'border-[var(--border-line)] bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                      }`}
                    >
                      <span translate="no">{item.name}</span>
                      {isLearning ? (
                        <span
                          translate="no"
                          className="font-mono-spec rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-text)]"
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
    </section>
  )
}
