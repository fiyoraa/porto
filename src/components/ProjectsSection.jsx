import { useState } from 'react'
import { ArrowUpRightIcon } from './Icons.jsx'

const LINK_LABELS = [
  { key: 'demo', label: 'Lihat Hasil' },
  { key: 'repo', label: 'Repositori' },
  { key: 'doc', label: 'Dokumentasi' },
]

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]'

function getActiveLinks(links) {
  if (!links || typeof links !== 'object') {
    return []
  }
  const items = []
  for (const entry of LINK_LABELS) {
    const raw = links[entry.key]
    if (typeof raw === 'string' && raw.trim().length > 0) {
      items.push({ key: entry.key, label: entry.label, url: raw.trim() })
    }
  }
  return items
}

function ProjectPreviewImage({ src, title }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return null
  }
  return (
    <div className="mb-6 overflow-hidden rounded-lg border border-[var(--border-line)] bg-[var(--bg-canvas)]">
      <img
        src={src}
        alt={`Tangkapan layar proyek ${title}`}
        width={1200}
        height={675}
        loading="lazy"
        onError={() => setFailed(true)}
        className="aspect-[16/9] w-full object-cover object-top"
      />
    </div>
  )
}

export function ProjectsSection({ projects, onOpenDemo }) {
  return (
    <section
      id="proyek"
      className="scroll-mt-24 border-t border-[var(--border-line)] pt-16 pb-16 sm:pt-20 sm:pb-20"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
        <h2 className="text-2xl font-semibold tracking-[-0.02em] text-balance text-[var(--ink-primary)] sm:text-3xl">
          Proyek
        </h2>
        <p className="text-sm text-[var(--ink-muted)]">
          Studi kasus arsitektur data dan proyek perkuliahan Sistem Informasi
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        {projects.map((project, index) => {
          const activeLinks = getActiveLinks(project.links)
          const isFeatured = index === 0
          const hasInternalDemo =
            typeof project.internalDemo === 'string' && project.internalDemo.trim().length > 0
          const hasImage = typeof project.image === 'string' && project.image.trim().length > 0

          return (
            <article
              key={project.id}
              className={`surface-card p-6 sm:p-8 ${isFeatured ? 'lg:col-span-2' : ''}`}
            >
              {hasImage ? (
                <ProjectPreviewImage src={project.image.trim()} title={project.title} />
              ) : null}

              <div
                className={
                  isFeatured
                    ? 'grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start'
                    : 'flex h-full flex-col justify-between gap-6'
                }
              >
                <div>
                  <p translate="no" className="text-xs font-medium text-[var(--ink-muted)]">
                    {project.category}
                  </p>

                  <h3
                    translate="no"
                    className="mt-1.5 text-xl font-semibold tracking-[-0.015em] text-balance text-[var(--ink-primary)]"
                  >
                    {project.title}
                  </h3>

                  <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {project.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        translate="no"
                        className="font-mono-spec rounded border border-[var(--border-line)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs text-[var(--ink-primary)]"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {hasInternalDemo || activeLinks.length > 0 ? (
                    <div className="mt-6 flex flex-wrap items-center gap-3.5">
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
                          className={`inline-flex items-center gap-2 rounded-lg bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-[var(--accent-contrast)] transition-[background-color] duration-150 hover:bg-[var(--accent-hover)] sm:text-sm ${focusRing}`}
                        >
                          <span>Buka Demo Interaktif</span>
                          <ArrowUpRightIcon className="h-4 w-4" />
                        </a>
                      ) : null}

                      {activeLinks.map((item) => (
                        <a
                          key={item.key}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 text-sm font-medium text-[var(--accent-text)] underline decoration-[var(--accent-border)] transition-[color] duration-150 hover:text-[var(--accent-hover)] ${focusRing}`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRightIcon className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </div>

                <ul
                  className={`space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] ${
                    isFeatured
                      ? 'border-t border-[var(--border-line)] pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                      : 'border-t border-[var(--border-line)] pt-5'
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
