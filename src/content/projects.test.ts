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

describe('project content', () => {
  it.each(['es', 'en', 'de'] as const)(
    'keeps CloudTrail-Tracker highlights separate from its tech stack in %s',
    (locale) => {
      const ctt = getProjects(locale).find((project) => project.id === 'ctt')

      expect(ctt).toBeDefined()
      if (!ctt) return

      expect(ctt.highlights).toHaveLength(3)
      expect(
        ctt.highlights.some((highlight) =>
          ctt.tech.some((technology) => highlight.includes(technology))
        )
      ).toBe(false)
    }
  )

  it.each(['es', 'en', 'de'] as const)(
    'keeps Ollama Web Chat capabilities separate from its tech stack in %s',
    (locale) => {
      const ollama = getProjects(locale).find(
        (project) => project.id === 'ollama'
      )

      expect(ollama).toBeDefined()
      if (!ollama) return

      expect(ollama.highlights).toHaveLength(3)
      expect(
        ollama.highlights.some((highlight) =>
          ollama.tech.some((technology) => highlight.includes(technology))
        )
      ).toBe(false)
      expect(
        [ollama.shortDesc, ollama.fullDesc].some((description) =>
          ollama.tech.some((technology) => description.includes(technology))
        )
      ).toBe(false)
    }
  )
})
