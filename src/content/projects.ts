import cttIcon from '../assets/CTT.ico'
import frigleamIcon from '../assets/frigleam.ico'
import chessIcon from '../assets/chess.ico'
import brushingIcon from '../assets/brushing_ico.png'
import brushingImage from '../assets/brushing.jpeg'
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
  brushing: brushingIcon,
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
        'Migración de la plataforma académica SPA para el seguimiento de prácticas de computación cloud.',
      fullDesc:
        'Trabajo de Fin de Máster: migración del frontend de CloudTrail-Tracker, una plataforma académica para analizar el uso de AWS y dar seguimiento a prácticas universitarias.',
      highlights: [
        'Vista agregada del uso de servicios y recursos de AWS',
        'Seguimiento del progreso de prácticas y de los eventos pendientes por actividad',
        'Panel docente con métricas de progreso, asistencia y rendimiento por grupos',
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
      category: 'Serverless Edge • Gleam & Lustre',
      badgeText: 'Gleam + Edge',
      statusText: 'Producción / Edge',
      shortDesc:
        'Lista de la compra colaborativa construida con Gleam, Lustre y backend serverless en Cloudflare Workers.',
      fullDesc:
        'Permite que varias personas compartan y editen la misma lista desde el móvil, incluso con poca cobertura.',
      highlights: [
        'Sincronización instantánea con WebSockets mediante Cloudflare Durable Objects',
        'Lista compartida desde enlaces de invitación o escaneo de código QR',
        'Pipelines CI/CD configurados en GitHub Actions',
      ],
      tech: [
        'Gleam',
        'Lustre',
        'Cloudflare Workers',
        'Durable Objects',
        'WebSockets',
        'GitHub Actions',
      ],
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
        'Pruebas automatizadas y CI/CD con GitHub Actions',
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
        'Las conversaciones se procesan en la instancia disponible para el usuario, sin depender de un proveedor de IA en la nube.',
      highlights: [
        'Permite configurar la URL del servidor y actualizar la lista de modelos',
        'Recuerda el servidor y el modelo elegido en el almacenamiento del navegador',
        'Incluye un servidor local para conexiones seguras con instancias remotas',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Python 3', 'Ollama API', 'HTTPS'],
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
        'Ejecutables para Linux y Windows',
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
        'Aplicación móvil para ayudar a mantener una rutina de higiene dental.',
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
      shortDesc:
        'Migration of an academic SPA used to track cloud computing lab activities.',
      fullDesc:
        "Master's thesis: frontend migration of CloudTrail-Tracker, an academic platform for analyzing AWS usage and tracking university lab activities.",
      highlights: [
        'Aggregated view of AWS service and resource usage',
        'Tracks lab progress and missing events for each activity',
        'Teacher dashboard with group progress, attendance, and performance metrics',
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
      typeDesc: 'Cloud Web Application',
    },
    {
      id: 'frigleam',
      title: 'Frigleam',
      category: 'Serverless Edge • Gleam & Lustre',
      badgeText: 'Gleam + Edge',
      statusText: 'Production / Edge',
      shortDesc:
        'Collaborative shopping list built with Gleam, Lustre, and a serverless backend on Cloudflare Workers.',
      fullDesc:
        'Lets multiple people share and edit the same list from their phones, even with a poor connection.',
      highlights: [
        'Instant synchronization over WebSockets using Cloudflare Durable Objects',
        'Share lists through invitation links or by scanning a QR code',
        'CI/CD pipelines configured with GitHub Actions',
      ],
      tech: [
        'Gleam',
        'Lustre',
        'Cloudflare Workers',
        'Durable Objects',
        'WebSockets',
        'GitHub Actions',
      ],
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
        'Automated testing and CI/CD with GitHub Actions',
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
      shortDesc: 'Web chat for language models hosted on a server you control.',
      fullDesc:
        "Conversations run through the user's available instance rather than a cloud-hosted AI provider.",
      highlights: [
        'Configure the server URL and refresh the available model list',
        'Remembers the server and selected model in browser storage',
        'Includes a local development server for secure remote connections',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Python 3', 'Ollama API', 'HTTPS'],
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
      highlights: [
        'Local games',
        'Online multiplayer',
        'Linux and Windows executables',
      ],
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
        'A mobile app that helps users maintain a dental hygiene routine.',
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
      shortDesc:
        'Migration einer akademischen SPA zur Begleitung von Cloud-Computing-Praktika.',
      fullDesc:
        'Masterarbeit: Migration des Frontends von CloudTrail-Tracker, einer akademischen Plattform zur Analyse der AWS-Nutzung und zur Begleitung universitärer Praktika.',
      highlights: [
        'Aggregierte Ansicht der AWS-Dienste und Ressourcennutzung',
        'Fortschritt und fehlende Ereignisse je Praktikumsaktivität verfolgen',
        'Dozenten-Dashboard mit Fortschritt, Anwesenheit und Leistung nach Gruppen',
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
      typeDesc: 'Cloud-Webanwendung',
    },
    {
      id: 'frigleam',
      title: 'Frigleam',
      category: 'Serverless Edge • Gleam & Lustre',
      badgeText: 'Gleam + Edge',
      statusText: 'Produktion / Edge',
      shortDesc:
        'Gemeinschaftliche Einkaufsliste mit Gleam, Lustre und serverlosem Backend auf Cloudflare Workers.',
      fullDesc:
        'Mehrere Personen können dieselbe Einkaufsliste gemeinsam und auch bei schlechter Verbindung auf dem Smartphone bearbeiten.',
      highlights: [
        'Sofortige Synchronisierung per WebSockets mit Cloudflare Durable Objects',
        'Listen über Einladungslinks teilen oder per QR-Code beitreten',
        'CI/CD-Pipelines mit GitHub Actions',
      ],
      tech: [
        'Gleam',
        'Lustre',
        'Cloudflare Workers',
        'Durable Objects',
        'WebSockets',
        'GitHub Actions',
      ],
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
        'Automatisierte Tests und CI/CD mit GitHub Actions',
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
      shortDesc:
        'Webchat für Sprachmodelle auf einem selbst verwalteten Server.',
      fullDesc:
        'Die Gespräche laufen über die verfügbare Instanz des Nutzers statt über einen cloudbasierten KI-Anbieter.',
      highlights: [
        'Serveradresse konfigurieren und verfügbare Modelle neu laden',
        'Server und ausgewähltes Modell im Browserspeicher merken',
        'Lokaler Entwicklungsserver für sichere Verbindungen zu entfernten Instanzen',
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Python 3', 'Ollama API', 'HTTPS'],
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
        'Ausführbare Dateien für Linux und Windows',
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
        'Eine mobile App zur Unterstützung einer guten Zahnhygiene-Routine.',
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
