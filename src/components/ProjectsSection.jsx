import { useState } from 'react'
import { getUiCopy } from '../data/portfolioData.js'
import { ArrowUpRightIcon } from './Icons.jsx'

const LINK_KEYS = ['demo', 'repo', 'doc']

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]'

function getActiveLinks(links, linkLabels) {
  if (!links || typeof links !== 'object') {
    return []
  }
  const items = []
  for (const key of LINK_KEYS) {
    const raw = links[key]
    if (typeof raw === 'string' && raw.trim().length > 0) {
      items.push({ key, label: linkLabels[key], url: raw.trim() })
    }
  }
  return items
}

function ProjectPreviewWindow({ src, title, altPrefix }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return null
  }
  return (
    <div className="mb-6 overflow-hidden rounded-lg border border-[var(--border-line)] bg-[var(--bg-canvas)]">
      <div className="flex items-center justify-between border-b border-[var(--border-line)] bg-[var(--bg-elevated)] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
          <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
        </div>
        <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
          SQL + MongoDB Workbench
        </span>
      </div>
      <img
        src={src}
        alt={`${altPrefix} ${title}`}
        width={1200}
        height={675}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[16/9] w-full object-cover object-top"
      />
    </div>
  )
}

export function ProjectsSection({ projects, onOpenDemo, lang = 'id' }) {
  const copy = getUiCopy(lang)

  return (
    <section
      id="proyek"
      className="scroll-mt-20 border-t border-[var(--border-line)] py-12 sm:py-16"
    >
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--ink-primary)]">
          {copy.projects.heading}
        </h2>
        <p className="text-xs text-[var(--ink-muted)]">{copy.projects.subtitle}</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {projects.map((project, index) => {
          const activeLinks = getActiveLinks(project.links, copy.projects.links)
          const isFeatured = index === 0
          const hasInternalDemo =
            typeof project.internalDemo === 'string' && project.internalDemo.trim().length > 0
          const hasImage = typeof project.image === 'string' && project.image.trim().length > 0

          return (
            <article
              key={project.id}
              className={`surface-card flex flex-col p-5 hover:border-[var(--border-strong)] sm:p-6 ${
                isFeatured ? 'md:col-span-2' : ''
              }`}
            >
              {hasImage ? (
                <ProjectPreviewWindow
                  src={project.image.trim()}
                  title={project.title}
                  altPrefix={copy.projects.screenshotAltPrefix}
                />
              ) : null}

              <div
                className={
                  isFeatured
                    ? 'grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-start'
                    : 'flex flex-1 flex-col justify-between gap-5'
                }
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span translate="no" className="font-mono-spec text-[11px] text-[var(--ink-muted)]">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-base font-semibold tracking-[-0.01em] text-balance text-[var(--ink-primary)] sm:text-lg">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 max-w-[60ch] text-[14px] leading-[1.65] text-pretty text-[var(--ink-secondary)]">
                    {project.description}
                  </p>

                  <ul className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        translate="no"
                        className="font-mono-spec rounded bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {hasInternalDemo || activeLinks.length > 0 ? (
                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      {hasInternalDemo ? (
                        <a
                          href={`?demo=${project.internalDemo.trim()}`}
                          onClick={(e) => {
                            if (
                              e.button === 0 &&
                              !e.metaKey &&
                              !e.ctrlKey &&
                              !e.shiftKey &&
                              !e.altKey &&
                              onOpenDemo
                            ) {
                              e.preventDefault()
                              onOpenDemo(project.internalDemo.trim())
                            }
                          }}
                          className={`tactile-press inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--ink-muted)] sm:min-h-8 sm:w-auto ${focusRing}`}
                        >
                          <span>{copy.projects.openSim}</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--ink-secondary)]" />
                        </a>
                      ) : null}

                      {activeLinks.map((item) => (
                        <a
                          key={item.key}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] transition-[color] duration-150 hover:text-[var(--ink-primary)] ${focusRing}`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <ul
                  className={`space-y-2 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] ${
                    isFeatured
                      ? 'border-t border-[var(--border-line)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6'
                      : 'border-t border-[var(--border-line)] pt-4'
                  }`}
                >
                  {project.highlights.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--ink-muted)]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
