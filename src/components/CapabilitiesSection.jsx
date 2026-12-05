import { useState } from 'react'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

export function CapabilitiesSection({ systemFlow, pillars }) {
  const [filterId, setFilterId] = useState(null)

  return (
    <section
      id="capabilities"
      className="scroll-mt-8 border-t border-[var(--border-strong)] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <h2 className="font-editorial text-3xl font-semibold tracking-tight text-balance text-[var(--ink-primary)] sm:text-4xl">
          Capabilities &amp; Tools
        </h2>
        <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
          Tiga area yang aku pelajari lewat perkuliahan Sistem Informasi. Pilih salah satu untuk
          menyorot barisnya.
        </p>

        <div role="group" aria-label="Filter area kemampuan" className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={filterId === null}
            onClick={() => setFilterId(null)}
            className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-[color,background-color,border-color] duration-150 ${focusRing} ${
              filterId === null
                ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                : 'border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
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
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-[color,background-color,border-color] duration-150 ${focusRing} ${
                  selected
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-tint)] text-[var(--accent-text)]'
                    : 'border-[var(--border-strong)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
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

        <div className="mt-8 divide-y divide-[var(--border-line)] border-y border-[var(--border-line)]">
          {pillars.map((pillar) => {
            const state = filterId === null ? 'neutral' : filterId === pillar.id ? 'true' : 'false'
            return (
              <article
                key={pillar.id}
                data-pillar-id={pillar.id}
                data-highlighted={state}
                className={`grid gap-3 py-6 transition-[opacity] duration-150 sm:grid-cols-[13rem_1fr] sm:gap-8 ${
                  state === 'false' ? 'opacity-55' : ''
                }`}
              >
                <div>
                  <p translate="no" className="font-mono-spec text-xs font-semibold text-[var(--accent-text)]">
                    {pillar.code}
                  </p>
                  <h3
                    translate="no"
                    className="font-editorial mt-1 text-xl font-semibold text-[var(--ink-primary)]"
                  >
                    {pillar.title}
                  </h3>
                </div>

                <div>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{pillar.summary}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
                    {pillar.items.map((item) => (
                      <li key={item.name} className="text-sm font-medium text-[var(--ink-primary)]">
                        <span translate="no">{item.name}</span>
                        {item.status === 'learning' ? (
                          <span
                            translate="no"
                            className="font-mono-spec ml-1.5 rounded-sm border border-[var(--accent-border)] bg-[var(--accent-tint)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-text)]"
                          >
                            learning
                          </span>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
