import { useState } from 'react'
import { getUiCopy } from '../data/portfolioData.js'

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

export function CapabilitiesSection({ systemFlow, pillars, lang = 'id' }) {
  const [filterId, setFilterId] = useState(null)
  const copy = getUiCopy(lang)

  return (
    <section
      id="capabilities"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-12 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
          {copy.capabilities.heading}
        </h2>

        <div
          role="group"
          aria-label={copy.capabilities.filterAria}
          className="inline-flex self-start overflow-x-auto rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] p-0.5"
        >
          <button
            type="button"
            aria-pressed={filterId === null}
            onClick={() => setFilterId(null)}
            className={`min-h-8 shrink-0 cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
              filterId === null
                ? 'bg-[var(--bg-elevated)] text-[var(--ink-primary)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
            }`}
          >
            {copy.capabilities.all}
          </button>

          {systemFlow.map((node) => {
            const selected = filterId === node.id
            return (
              <button
                key={node.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilterId((prev) => (prev === node.id ? null : node.id))}
                className={`min-h-8 shrink-0 cursor-pointer rounded-md px-3 py-1 text-xs font-medium transition-[color,background-color] duration-150 ${focusRing} ${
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

      <div className="mt-7 grid gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
        {pillars.map((pillar, index) => {
          const state = filterId === null ? 'neutral' : filterId === pillar.id ? 'true' : 'false'
          const tabletSpan = index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
          return (
            <div
              key={pillar.id}
              data-pillar-id={pillar.id}
              data-highlighted={state}
              className={`transition-[opacity] duration-150 ${tabletSpan} ${
                state === 'false' ? 'opacity-35' : ''
              }`}
            >
              <h3 translate="no" className="text-sm font-semibold text-[var(--ink-primary)]">
                {pillar.title}
              </h3>

              <p className="mt-1.5 max-w-[54ch] text-[13.5px] leading-relaxed text-[var(--ink-secondary)]">
                {pillar.summary}
              </p>

              <ul className="mt-3.5 flex flex-wrap gap-1.5 lg:block lg:space-y-1.5">
                {pillar.items.map((item) => {
                  const isLearning = item.status === 'learning'
                  return (
                    <li
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-md border border-[var(--border-line)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-primary)] lg:flex lg:justify-between lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-0.5 lg:text-[13.5px]"
                    >
                      <span translate="no">{item.name}</span>
                      {isLearning ? (
                        <span
                          translate="no"
                          className="font-mono-spec text-[11px] text-[var(--ink-muted)]"
                        >
                          {copy.capabilities.learningBadge}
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
