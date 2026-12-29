import cttIcon from '../assets/CTT.ico'
import frigleamIcon from '../assets/frigleam.ico'
import chessIcon from '../assets/chess.ico'
import brushingImage from '../assets/brushing.png'
import cttImg from '../assets/CTT.png'
import frigleamImg from '../assets/frigleam.png'
import deskImg from '../assets/desk.jpg'
import ollamaImg from '../assets/ollama.png'
import chessImg from '../assets/chess.png'
import promptIcon from '../assets/prompt.ico'
import explorerIcon from '../assets/explorer.ico'
import type { Locale } from '../i18n/types'

export type ProjectItem = {
  id: string
  title: string
  category: string
  badgeText: string
  statusText: string
  shortDesc: string
  fullDesc: string
  highlights: string[]
  tech: string[]
  liveUrl?: string
  githubUrl: string
  isLocalOnly?: boolean
  fileSize: string
  modifiedDate: string
  typeDesc: string
}

export const projectIcons: Record<string, string> = {
  ctt: cttIcon,
  frigleam: frigleamIcon,
  portfolio: explorerIcon,
  ollama: promptIcon,
  chess: chessIcon,
  brushing: brushingImage,
}

export const projectImages: Record<string, string | null> = {
  ctt: cttImg,
  frigleam: frigleamImg,
  portfolio: deskImg,
  ollama: ollamaImg,
  chess: chessImg,
  brushing: brushingImage,
}

const projects: Record<Locale, ProjectItem[]> = {
  es: [
    {
      id: 'ctt',
      title: 'CloudTrail-Tracker',
      category: 'TFM • Computación Cloud & Altas Prestaciones (UPV)',
      badgeText: 'TFM UPV: 9.5/10',
      statusText: 'Producción / Cloud',
      shortDesc:
        'Plataforma SPA reactiva para supervisión y análisis de auditorías AWS CloudTrail.',
      fullDesc:
        'Trabajo Fin de Máster en Computación Cloud y Altas Prestaciones (UPV). Plataforma SPA reactiva que procesa eventos de auditoría AWS CloudTrail, integrando AWS Cognito, API Gateway, Lambda y paneles interactivos.',
      highlights: [
        'Migración integral del frontend a una SPA moderna con Vue 3, TypeScript y Vite',
        'Integración con Cognito, API Gateway y Lambda',
        'Visualización de trazas de seguridad usada en 11 cursos universitarios',
      ],
      tech: [
        'Vue 3',
        'TypeScript',
        'AWS Lambda',
        'AWS Cognito',
        'API Gateway',
        'CloudTrail',
        'Vite',
      ],
      liveUrl: 'https://dashboard.cursocloudaws.net/',
      githubUrl: 'https://github.com/joelruicar/CloudTrail-Trackerv3',
      fileSize: '4.82 MB',
      modifiedDate: '2024-07-15',
      typeDesc: 'Aplicación Web Cloud (SPA)',
    },
    {
      id: 'frigleam',
      title: 'Frigleam',
      category: 'Serverless Edge • Gleam & OCR',
      badgeText: 'Gleam + Edge',
      statusText: 'Producción / Edge',
      shortDesc:
        'Lista de la compra colaborativa en Gleam con Cloudflare Workers y OCR.',
      fullDesc:
        'Aplicación colaborativa desplegada en Cloudflare Workers que convierte listas físicas en listas digitales sincronizadas.',
      highlights: [
        'Desarrollo full-stack con Gleam',
        'Despliegue en red Edge',
        'Digitalización OCR',
      ],
      tech: ['Gleam', 'Cloudflare Workers', 'OCR', 'Web APIs'],
      liveUrl: 'https://frigo.frigleam.workers.dev/',
      githubUrl: 'https://github.com/joelruicar/Frigleam',
      fileSize: '1.24 MB',
      modifiedDate: '2024-06-20',
      typeDesc: 'Aplicación Serverless Edge',
    },
    {
      id: 'portfolio',
      title: 'Retro OS Portfolio',
      category: 'Creative Frontend • Windows 95',
      badgeText: 'Este Portfolio',
      statusText: 'Activo',
      shortDesc: 'Portfolio interactivo inspirado en Windows 95.',
      fullDesc:
        'Sistema operativo web con ventanas, barra de tareas, aplicaciones retro e internacionalización.',
      highlights: [
        'Gestor de ventanas propio',
        'Aplicaciones interactivas',
        'Soporte ES/EN/DE',
      ],
      tech: ['Vue 3', 'TypeScript', 'Pinia', 'Vite', 'CSS'],
      liveUrl: '#',
      githubUrl: 'https://github.com/joelruicar/portfolio',
      fileSize: '2.40 MB',
      modifiedDate: '2024-10-14',
      typeDesc: 'Sistema Operativo Web',
    },
    {
      id: 'ollama',
      title: 'Ollama Web Chat',
      category: 'Local AI • LLM',
      badgeText: 'Local LLM',
      statusText: 'Local / Self-hosted',
      shortDesc: 'Cliente web para modelos locales mediante Ollama.',
      fullDesc:
        'Interfaz web privada con streaming de respuestas y renderizado Markdown.',
      highlights: [
        'Streaming token a token',
        'Privacidad local',
        'Renderizado Markdown',
      ],
      tech: ['TypeScript', 'Ollama API', 'Streaming', 'Markdown'],
      isLocalOnly: true,
      githubUrl: 'https://github.com/joelruicar/Ollama-chat',
      fileSize: '850 KB',
      modifiedDate: '2024-09-10',
      typeDesc: 'Cliente Web de IA Local',
    },
    {
      id: 'chess',
      title: 'Chess',
      category: 'Python • Pygame',
      badgeText: 'Python + Pygame',
      statusText: 'Local y online',
      shortDesc: 'Cliente de ajedrez local y multijugador.',
      fullDesc:
        'Cliente Pygame con partidas locales y servidor Python con WebSockets.',
      highlights: [
        'Partidas locales',
        'Multijugador online',
        'Binarios independientes',
      ],
      tech: ['Python', 'Pygame', 'WebSockets', 'Docker'],
      githubUrl: 'https://github.com/joelruicar/Chess',
      fileSize: '664 KB',
      modifiedDate: '2026-10-31',
      typeDesc: 'Aplicación de escritorio',
    },
    {
      id: 'brushing',
      title: 'Brushing',
      category: 'Aplicación móvil • Higiene dental',
      badgeText: 'React Native + Expo',
      statusText: 'Disponible en GitHub',
      shortDesc:
        'Asistente de higiene dental con temporizador e historial de cepillado.',
      fullDesc:
        'Aplicación móvil que ayuda a mantener una rutina de higiene dental con un temporizador de cepillado y un historial de sesiones. Desarrollada con React Native y Expo, con una función nativa de Android escrita en Kotlin para la vibración.',
      highlights: [
        'Temporizador para acompañar el cepillado dental',
        'Historial de sesiones de cepillado',
        'Vibración nativa en Android implementada con Kotlin',
      ],
      tech: ['React Native', 'Expo', 'TypeScript', 'Kotlin (Android)'],
      githubUrl: 'https://github.com/joelruicar/Brushing',
      fileSize: '—',
      modifiedDate: '—',
      typeDesc: 'Aplicación móvil',
    },
  ],
  en: [
    {
      id: 'ctt',
      title: 'CloudTrail-Tracker',
      category: "Master's Thesis • Cloud Computing (UPV)",
      badgeText: 'UPV Thesis',
      statusText: 'Production / Cloud',
      shortDesc: 'Reactive AWS CloudTrail auditing platform.',
      fullDesc:
        'Cloud analytics SPA with AWS Cognito, API Gateway, Lambda, and real-time dashboards.',
      highlights: [
        'Modern Vue 3 SPA',
        'AWS service integration',
        'Security trace visualization',
      ],
      tech: [
        'Vue 3',
        'TypeScript',
        'AWS Lambda',
        'AWS Cognito',
        'API Gateway',
        'CloudTrail',
      ],
      liveUrl: 'https://dashboard.cursocloudaws.net/',
      githubUrl: 'https://github.com/joelruicar/CloudTrail-Trackerv3',
      fileSize: '4.82 MB',
      modifiedDate: '2024-07-15',
      typeDesc: 'Cloud Web Application',
    },
    {
      id: 'frigleam',
      title: 'Frigleam',
      category: 'Serverless Edge • Gleam & OCR',
      badgeText: 'Gleam + Edge',
      statusText: 'Production / Edge',
      shortDesc: 'Collaborative Gleam shopping lists with OCR.',
      fullDesc:
        'Collaborative application deployed on Cloudflare Workers that digitizes physical shopping lists.',
      highlights: [
        'Gleam full-stack development',
        'Edge deployment',
        'OCR digitization',
      ],
      tech: ['Gleam', 'Cloudflare Workers', 'OCR', 'Web APIs'],
      liveUrl: 'https://frigo.frigleam.workers.dev/',
      githubUrl: 'https://github.com/joelruicar/Frigleam',
      fileSize: '1.24 MB',
      modifiedDate: '2024-06-20',
      typeDesc: 'Serverless Edge Application',
    },
    {
      id: 'portfolio',
      title: 'Retro OS Portfolio',
      category: 'Creative Frontend • Windows 95',
      badgeText: 'This Portfolio',
      statusText: 'Active',
      shortDesc: 'Interactive Windows 95-inspired portfolio.',
      fullDesc:
        'Web operating system with windows, taskbar, retro applications, and internationalization.',
      highlights: [
        'Custom window manager',
        'Interactive apps',
        'ES/EN/DE support',
      ],
      tech: ['Vue 3', 'TypeScript', 'Pinia', 'Vite', 'CSS'],
      liveUrl: '#',
      githubUrl: 'https://github.com/joelruicar/portfolio',
      fileSize: '2.40 MB',
      modifiedDate: '2024-10-14',
      typeDesc: 'Web Operating System',
    },
    {
      id: 'ollama',
      title: 'Ollama Web Chat',
      category: 'Local AI • LLM',
      badgeText: 'Local LLM',
      statusText: 'Local / Self-hosted',
      shortDesc: 'Web client for local Ollama models.',
      fullDesc:
        'Private web interface with real-time token streaming and Markdown rendering.',
      highlights: ['Token streaming', 'Local privacy', 'Markdown rendering'],
      tech: ['TypeScript', 'Ollama API', 'Streaming', 'Markdown'],
      isLocalOnly: true,
      githubUrl: 'https://github.com/joelruicar/Ollama-chat',
      fileSize: '850 KB',
      modifiedDate: '2024-09-10',
      typeDesc: 'Local AI Web Client',
    },
    {
      id: 'chess',
      title: 'Chess',
      category: 'Python • Pygame',
      badgeText: 'Python + Pygame',
      statusText: 'Local & online',
      shortDesc: 'Local and multiplayer chess client.',
      fullDesc: 'Pygame client with local games and a Python WebSocket server.',
      highlights: ['Local games', 'Online multiplayer', 'Standalone binaries'],
      tech: ['Python', 'Pygame', 'WebSockets', 'Docker'],
      githubUrl: 'https://github.com/joelruicar/Chess',
      fileSize: '664 KB',
      modifiedDate: '2026-10-31',
      typeDesc: 'Desktop Application',
    },
    {
      id: 'brushing',
      title: 'Brushing',
      category: 'Mobile App • Dental Hygiene',
      badgeText: 'React Native + Expo',
      statusText: 'Available on GitHub',
      shortDesc:
        'Dental hygiene assistant with a brushing timer and session history.',
      fullDesc:
        'A mobile app that supports a dental hygiene routine with a brushing timer and session history. Built with React Native and Expo, with a Kotlin-based native Android feature for vibration.',
      highlights: [
        'Timer to guide a brushing session',
        'Brushing session history',
        'Native Android vibration feature implemented in Kotlin',
      ],
      tech: ['React Native', 'Expo', 'TypeScript', 'Kotlin (Android)'],
      githubUrl: 'https://github.com/joelruicar/Brushing',
      fileSize: '—',
      modifiedDate: '—',
      typeDesc: 'Mobile Application',
    },
  ],
  de: [
    {
      id: 'ctt',
      title: 'CloudTrail-Tracker',
      category: 'Masterarbeit • Cloud Computing (UPV)',
      badgeText: 'UPV-Masterarbeit',
      statusText: 'Produktion / Cloud',
      shortDesc: 'Reaktive Plattform zur Analyse von AWS CloudTrail.',
      fullDesc:
        'Cloud-Analyse-SPA mit AWS Cognito, API Gateway, Lambda und Echtzeit-Dashboards.',
      highlights: ['Moderne Vue-3-SPA', 'AWS-Integration', 'Sicherheitstraces'],
      tech: [
        'Vue 3',
        'TypeScript',
        'AWS Lambda',
        'AWS Cognito',
        'API Gateway',
        'CloudTrail',
      ],
      liveUrl: 'https://dashboard.cursocloudaws.net/',
      githubUrl: 'https://github.com/joelruicar/CloudTrail-Trackerv3',
      fileSize: '4.82 MB',
      modifiedDate: '2024-07-15',
      typeDesc: 'Cloud-Webanwendung',
    },
    {
      id: 'frigleam',
      title: 'Frigleam',
      category: 'Serverless Edge • Gleam & OCR',
      badgeText: 'Gleam + Edge',
      statusText: 'Produktion / Edge',
      shortDesc: 'Gemeinsame Einkaufsliste in Gleam mit OCR.',
      fullDesc:
        'Kollaborative App auf Cloudflare Workers zur Digitalisierung physischer Einkaufslisten.',
      highlights: [
        'Gleam-Full-Stack',
        'Edge-Bereitstellung',
        'OCR-Digitalisierung',
      ],
      tech: ['Gleam', 'Cloudflare Workers', 'OCR', 'Web APIs'],
      liveUrl: 'https://frigo.frigleam.workers.dev/',
      githubUrl: 'https://github.com/joelruicar/Frigleam',
      fileSize: '1.24 MB',
      modifiedDate: '2024-06-20',
      typeDesc: 'Serverless-Edge-Anwendung',
    },
    {
      id: 'portfolio',
      title: 'Retro OS Portfolio',
      category: 'Kreatives Frontend • Windows 95',
      badgeText: 'Dieses Portfolio',
      statusText: 'Aktiv',
      shortDesc: 'Interaktives Windows-95-Portfolio.',
      fullDesc:
        'Web-Betriebssystem mit Fenstern, Taskleiste, Retro-Apps und Mehrsprachigkeit.',
      highlights: [
        'Eigener Fenstermanager',
        'Interaktive Apps',
        'Unterstützung für ES/EN/DE',
      ],
      tech: ['Vue 3', 'TypeScript', 'Pinia', 'Vite', 'CSS'],
      liveUrl: '#',
      githubUrl: 'https://github.com/joelruicar/portfolio',
      fileSize: '2.40 MB',
      modifiedDate: '2024-10-14',
      typeDesc: 'Web-Betriebssystem',
    },
    {
      id: 'ollama',
      title: 'Ollama Web Chat',
      category: 'Lokale KI • LLM',
      badgeText: 'Lokales LLM',
      statusText: 'Lokal / Self-hosted',
      shortDesc: 'Web-Client für lokale Ollama-Modelle.',
      fullDesc:
        'Private Oberfläche mit Echtzeit-Token-Streaming und Markdown-Darstellung.',
      highlights: [
        'Token-Streaming',
        'Lokaler Datenschutz',
        'Markdown-Darstellung',
      ],
      tech: ['TypeScript', 'Ollama API', 'Streaming', 'Markdown'],
      isLocalOnly: true,
      githubUrl: 'https://github.com/joelruicar/Ollama-chat',
      fileSize: '850 KB',
      modifiedDate: '2024-09-10',
      typeDesc: 'Lokaler KI-Webclient',
    },
    {
      id: 'chess',
      title: 'Chess',
      category: 'Python • Pygame',
      badgeText: 'Python + Pygame',
      statusText: 'Lokal & online',
      shortDesc: 'Lokaler und Online-Schach-Client.',
      fullDesc:
        'Pygame-Client mit lokalen Partien und Python-WebSocket-Server.',
      highlights: [
        'Lokale Partien',
        'Online-Multiplayer',
        'Eigenständige Binärdateien',
      ],
      tech: ['Python', 'Pygame', 'WebSockets', 'Docker'],
      githubUrl: 'https://github.com/joelruicar/Chess',
      fileSize: '664 KB',
      modifiedDate: '2026-10-31',
      typeDesc: 'Desktop-Anwendung',
    },
    {
      id: 'brushing',
      title: 'Brushing',
      category: 'Mobile App • Zahnhygiene',
      badgeText: 'React Native + Expo',
      statusText: 'Auf GitHub verfügbar',
      shortDesc:
        'Assistent für Zahnhygiene mit Putz-Timer und Sitzungsverlauf.',
      fullDesc:
        'Eine mobile App zur Unterstützung der Zahnhygiene mit Putz-Timer und Sitzungsverlauf. Entwickelt mit React Native und Expo, mit einer nativen Android-Funktion für Vibration, implementiert in Kotlin.',
      highlights: [
        'Timer als Begleitung beim Zähneputzen',
        'Verlauf der Putzsitzungen',
        'Native Android-Vibration mit Kotlin',
      ],
      tech: ['React Native', 'Expo', 'TypeScript', 'Kotlin (Android)'],
      githubUrl: 'https://github.com/joelruicar/Brushing',
      fileSize: '—',
      modifiedDate: '—',
      typeDesc: 'Mobile Anwendung',
    },
  ],
}

export function getProjects(locale: Locale): ProjectItem[] {
  return [...projects[locale]].sort((first, second) =>
    first.title.localeCompare(second.title, locale)
  )
}
