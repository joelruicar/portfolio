import { computed, ref } from 'vue'
import { locales, type Locale } from './i18n/types'
import es from './i18n/locales/es'
import en from './i18n/locales/en'
import de from './i18n/locales/de'

export { locales }
export type { Locale }

const translations = { es, en, de }

function isLocale(value: string | null): value is Locale {
  return value !== null && locales.includes(value as Locale)
}

function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'es'

  const saved = window.localStorage.getItem('portfolio-locale')
  return isLocale(saved) ? saved : 'es'
}

const locale = ref<Locale>(initialLocale())

const documentMetadata: Record<
  Locale,
  { title: string; description: string; ogLocale: string }
> = {
  es: {
    title: 'Joel Ruiz Carrillo | Desarrollador de software',
    description:
      'Portfolio de Joel Ruiz Carrillo, desarrollador de software especializado en aplicaciones web y soluciones multiplataforma.',
    ogLocale: 'es_ES',
  },
  en: {
    title: 'Joel Ruiz Carrillo | Software Developer',
    description:
      'Portfolio of Joel Ruiz Carrillo, a software developer specialized in web applications and cross-platform solutions.',
    ogLocale: 'en_US',
  },
  de: {
    title: 'Joel Ruiz Carrillo | Softwareentwickler',
    description:
      'Portfolio von Joel Ruiz Carrillo, Softwareentwickler mit Schwerpunkt auf Webanwendungen und plattformübergreifende Lösungen.',
    ogLocale: 'de_DE',
  },
}

function updateDocumentMetadata(nextLocale: Locale) {
  if (typeof document === 'undefined') return

  const metadata = documentMetadata[nextLocale]
  document.documentElement.lang = nextLocale
  document.title = metadata.title

  const description = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]'
  )
  const ogTitle = document.querySelector<HTMLMetaElement>(
    'meta[property="og:title"]'
  )
  const ogDescription = document.querySelector<HTMLMetaElement>(
    'meta[property="og:description"]'
  )
  const ogLocale = document.querySelector<HTMLMetaElement>(
    'meta[property="og:locale"]'
  )

  description?.setAttribute('content', metadata.description)
  ogTitle?.setAttribute('content', metadata.title)
  ogDescription?.setAttribute('content', metadata.description)

  if (ogLocale) {
    ogLocale.setAttribute('content', metadata.ogLocale)
  } else {
    const meta = document.createElement('meta')
    meta.setAttribute('property', 'og:locale')
    meta.setAttribute('content', metadata.ogLocale)
    document.head.appendChild(meta)
  }
}

updateDocumentMetadata(locale.value)

export function useI18n() {
  const messages = computed(() => translations[locale.value])

  function setLocale(nextLocale: Locale) {
    locale.value = nextLocale

    if (typeof window !== 'undefined') {
      window.localStorage.setItem('portfolio-locale', nextLocale)
    }

    updateDocumentMetadata(nextLocale)
  }

  return { locale, messages, setLocale, locales }
}
