import { beforeEach, describe, expect, it } from 'vitest'
import { useI18n } from './i18n'

describe('useI18n', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.lang = 'es'
  })

  it('exposes the supported locales', () => {
    const i18n = useI18n()

    expect(i18n.locales).toEqual(['es', 'en', 'de'])
  })

  it('changes locale and persists the selection', () => {
    const i18n = useI18n()

    i18n.setLocale('de')

    expect(i18n.locale.value).toBe('de')
    expect(i18n.messages.value.language).toBe('Sprache')
    expect(localStorage.getItem('portfolio-locale')).toBe('de')
    expect(document.documentElement.lang).toBe('de')
  })

  it('updates document metadata for the selected locale', () => {
    const i18n = useI18n()

    i18n.setLocale('en')

    expect(document.title).toBe('Joel Ruiz Carrillo | Software Developer')
    expect(document.documentElement.lang).toBe('en')
    expect(
      document.querySelector<HTMLMetaElement>('meta[property="og:locale"]')
        ?.content
    ).toBe('en_US')
  })
})
