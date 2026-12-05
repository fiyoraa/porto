import { describe, expect, it } from 'vitest'
import { portfolioData } from '../portfolioData.js'

describe('portfolioData', () => {
  it('contains Muhammad Luthfi Hilmy owner profile with safe defaults', () => {
    expect(portfolioData.owner.fullName).toBe('Muhammad Luthfi Hilmy')
    expect(portfolioData.owner.shortBrand).toBe('M. LUTHFI HILMY // PORTFOLIO')
    expect(portfolioData.owner.initials).toBe('MLH')
    expect(portfolioData.owner.statusTag).toBe('[IS_MDP · SEMESTER 05]')
    expect(portfolioData.owner.location).toBe('PALEMBANG, ID')
    expect(portfolioData.owner.roleSubtitle).toBe(
      'Information Systems Student · Universitas Multi Data Palembang'
    )
    expect(portfolioData.owner.profileImage).toBe('./profile.jpg')
    expect(portfolioData.about.showGpa).toBe(false)
    expect(portfolioData.about.gpa).toBe('3.63 / 4.00')
  })

  it('maps 3 capability pillars in English without stiff Indonesian academic names', () => {
    expect(portfolioData.pillars.map((p) => p.id)).toEqual(['design', 'app', 'data'])
    expect(portfolioData.systemFlow.map((s) => s.id)).toEqual(['design', 'app', 'data'])

    const allSkillNames = portfolioData.pillars.flatMap((p) => p.items.map((i) => i.name))
    expect(allSkillNames).toEqual(
      expect.arrayContaining([
        'SQL',
        'MongoDB',
        'System Analysis & Design',
        'UI/UX Design',
        'Web Development',
        'Object-Oriented Programming (OOP)',
        'Mobile App Development',
        'Data Warehousing',
      ])
    )

    const learningNames = portfolioData.pillars
      .flatMap((p) => p.items)
      .filter((i) => i.status === 'learning')
      .map((i) => i.name)
    expect(learningNames).toEqual(
      expect.arrayContaining(['Mobile App Development', 'Data Warehousing'])
    )

    const serialized = JSON.stringify(portfolioData)
    expect(serialized).not.toMatch(/Gudang Data|Pengembangan Aplikasi Bergerak/i)
  })

  it('includes real contact details and 3 structured starter project slots', () => {
    expect(portfolioData.contact.email).toBe('fihilmy@hotmail.com')
    expect(portfolioData.contact.whatsappUrl).toBe('https://wa.me/6285121022122')
    expect(portfolioData.contact.instagramUrl).toBe('https://instagram.com/fhlmy_')
    expect(portfolioData.projects).toHaveLength(3)
    for (const project of portfolioData.projects) {
      expect(project.highlights).toHaveLength(3)
      expect(project.links).toEqual({ repo: '', demo: '', doc: '' })
    }
  })
})
