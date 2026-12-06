import { useCallback, useEffect, useState } from 'react'
import { getPortfolioData, getUiCopy } from './data/portfolioData.js'
import { useTheme } from './hooks/useTheme.js'
import { useLanguage } from './hooks/useLanguage.js'
import { BentoHeader } from './components/BentoHeader.jsx'
import { Hero } from './components/Hero.jsx'
import { OverviewSection } from './components/OverviewSection.jsx'
import { CapabilitiesSection } from './components/CapabilitiesSection.jsx'
import { ProjectsSection } from './components/ProjectsSection.jsx'
import { ContactSection, SiteFooter } from './components/ContactSection.jsx'
import { ColdChainLab } from './components/ColdChainLab.jsx'
import { SmartQueueLab } from './components/SmartQueueLab.jsx'
import { CampusRoomLab } from './components/CampusRoomLab.jsx'
import { CommandMenu } from './components/CommandMenu.jsx'

const VALID_DEMOS = new Set(['coldchain', 'queue', 'campus-room'])

function readActiveDemoFromUrl() {
  if (typeof window === 'undefined') {
    return null
  }
  const params = new URLSearchParams(window.location.search)
  const demo = params.get('demo')
  return VALID_DEMOS.has(demo) ? demo : null
}

export function App() {
  const { theme, toggleTheme } = useTheme()
  const { lang, toggleLang } = useLanguage()
  const [activeDemo, setActiveDemo] = useState(readActiveDemoFromUrl)
  const [commandOpen, setCommandOpen] = useState(false)

  const currentData = getPortfolioData(lang)
  const copy = getUiCopy(lang)

  useEffect(() => {
    function handlePopState() {
      setActiveDemo(readActiveDemoFromUrl())
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    function handleGlobalShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setCommandOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleGlobalShortcut)
    return () => window.removeEventListener('keydown', handleGlobalShortcut)
  }, [])

  const openDemo = useCallback((demoKey) => {
    if (typeof window !== 'undefined') {
      const nextUrl = `${window.location.pathname}?demo=${encodeURIComponent(demoKey)}`
      window.history.pushState({ demo: demoKey }, '', nextUrl)
      window.scrollTo(0, 0)
    }
    setActiveDemo(demoKey)
  }, [])

  const closeDemo = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', window.location.pathname)
    }
    setActiveDemo(null)
  }, [])

  if (activeDemo === 'coldchain') {
    return (
      <ColdChainLab
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
        onBack={closeDemo}
      />
    )
  }

  if (activeDemo === 'queue') {
    return (
      <SmartQueueLab
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
        onBack={closeDemo}
      />
    )
  }

  if (activeDemo === 'campus-room') {
    return (
      <CampusRoomLab
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
        onBack={closeDemo}
      />
    )
  }

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]"
      >
        {copy.skipToMain}
      </a>

      <BentoHeader
        brand={currentData.owner.fullName}
        theme={theme}
        onToggleTheme={toggleTheme}
        lang={lang}
        onToggleLang={toggleLang}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main id="main-content" className="mx-auto max-w-4xl px-4 sm:px-8">
        <Hero owner={currentData.owner} lang={lang} />
        <OverviewSection about={currentData.about} lang={lang} />
        <CapabilitiesSection
          systemFlow={currentData.systemFlow}
          pillars={currentData.pillars}
          lang={lang}
        />
        <ProjectsSection
          projects={currentData.projects}
          onOpenDemo={openDemo}
          lang={lang}
        />
        <ContactSection
          contact={currentData.contact}
          cvUrl={currentData.owner.cvUrl}
          lang={lang}
        />
      </main>

      <SiteFooter ownerName={currentData.owner.fullName} />

      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenDemo={openDemo}
        onToggleTheme={toggleTheme}
        onToggleLang={toggleLang}
        theme={theme}
        lang={lang}
        email={currentData.contact.email}
        cvUrl={currentData.owner.cvUrl}
        githubUrl={currentData.contact.githubUrl}
      />
    </div>
  )
}

export default App
