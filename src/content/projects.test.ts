import { describe, expect, it } from 'vitest'
import { getProjects, projectIcons, projectImages } from './projects'

describe('project ordering', () => {
  it.each(['es', 'en', 'de'] as const)(
    'returns projects alphabetically in %s and keeps Retro OS',
    (locale) => {
      const titles = getProjects(locale).map((project) => project.title)

      expect(titles).toEqual(
        [...titles].sort((a, b) => a.localeCompare(b, locale))
      )
      expect(titles).toContain('Retro OS Portfolio')
    }
  )
})

describe('Brushing project content', () => {
  it.each(['es', 'en', 'de'] as const)(
    'includes localized project details in %s',
    (locale) => {
      const brushing = getProjects(locale).find(
        (project) => project.id === 'brushing'
      )

      expect(brushing).toBeDefined()
      expect(brushing?.githubUrl).toBe('https://github.com/joelruicar/Brushing')
      expect(brushing?.tech).toEqual([
        'React Native',
        'Expo',
        'TypeScript',
        'Kotlin (Android)',
      ])
      expect(brushing?.fullDesc).not.toMatch(
        /temporizador|historial|timer|history|verlauf|React Native|Kotlin/i
      )
      expect(projectIcons.brushing).not.toBe(projectImages.brushing)
    }
  )
})
