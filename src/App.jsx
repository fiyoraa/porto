import { portfolioData } from './data/portfolioData.js'
import { useTheme } from './hooks/useTheme.js'
import { BentoHeader } from './components/BentoHeader.jsx'
import { Hero } from './components/Hero.jsx'
import { OverviewSection } from './components/OverviewSection.jsx'
import { CapabilitiesSection } from './components/CapabilitiesSection.jsx'
import { ProjectsSection } from './components/ProjectsSection.jsx'
import { ContactSection, SiteFooter } from './components/ContactSection.jsx'

export function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <div className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-contrast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-primary)]"
      >
        Lewati ke konten utama
      </a>

      <BentoHeader
        brand={portfolioData.owner.fullName}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="mx-auto max-w-5xl px-5 sm:px-8">
        <Hero owner={portfolioData.owner} />
        <OverviewSection about={portfolioData.about} />
        <CapabilitiesSection
          systemFlow={portfolioData.systemFlow}
          pillars={portfolioData.pillars}
        />
        <ProjectsSection projects={portfolioData.projects} />
        <ContactSection contact={portfolioData.contact} />
      </main>

      <SiteFooter ownerName={portfolioData.owner.fullName} />
    </div>
  )
}

export default App
