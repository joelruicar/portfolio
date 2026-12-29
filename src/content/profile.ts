import type { Locale } from '../i18n/types'

export type CvExperience = {
  company: string
  period: string
  role: string
  location: string
  bullets: string[]
  tech: string[]
}

export type CvEducation = {
  institution: string
  period: string
  degree: string
  location: string
  thesis: string
}

export type CvLanguage = {
  name: string
  level: string
}

export type ProfileContent = {
  experience: CvExperience[]
  education: CvEducation[]
  languages: CvLanguage[]
}

export const profileContent: Record<Locale, ProfileContent> = {
  es: {
    experience: [
      {
        company: 'Universitat Politècnica de València',
        period: 'Junio 2026 – Julio 2026',
        role: 'Becario ingeniero de software',
        location: 'Valencia, España',
        bullets: [
          'Diseño de esquemas MySQL y servicios Django para una plataforma de supervisión académica.',
          'Desarrollo de portales institucionales con JavaScript, CSS y WordPress.',
        ],
        tech: ['Django', 'MySQL', 'JavaScript', 'CSS', 'WordPress', 'REST APIs'],
      },
      {
        company: 'Cliente particular',
        period: 'Marzo 2026 – Abril 2026',
        role: 'Desarrollador web freelance',
        location: 'Remoto',
        bullets: [
          'Diseño, desarrollo y despliegue de una aplicación web con Astro y Netlify.',
          'Optimización de carga, SEO y recursos web.',
        ],
        tech: ['Astro', 'Netlify', 'Web Performance'],
      },
      {
        company: 'MaibornWolff GmbH',
        period: 'Febrero 2022 – Mayo 2022',
        role: 'Desarrollador de software junior',
        location: 'Valencia, España – Múnich, Alemania',
        bullets: [
          'Desarrollo de un portal de identidad corporativa con JavaScript y WordPress.',
          'Documentación técnica y optimizaciones de código JavaScript.',
        ],
        tech: ['WordPress', 'JavaScript', 'UI/UX', 'Technical Docs'],
      },
    ],
    education: [
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduado en 2026',
        degree: 'Máster en Computación en la Nube y de Alto Rendimiento',
        location: 'Valencia, España',
        thesis: 'Migración frontend de una plataforma académica hacia Vue 3 y adaptación de su entorno serverless en AWS.',
      },
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduado en 2023',
        degree: 'Grado en Ingeniería Informática · Rama de Software',
        location: 'Valencia, España',
        thesis: 'Diseño e implementación de una red social fullstack con React y Django REST Framework.',
      },
    ],
    languages: [
      { name: 'Español & Valenciano', level: 'Nativo' },
      { name: 'Inglés', level: 'C1' },
      { name: 'Alemán', level: 'B1.1' },
      { name: 'Japonés', level: 'A1' },
    ],
  },
  en: {
    experience: [
      {
        company: 'Universitat Politècnica de València',
        period: 'June 2026 – July 2026',
        role: 'Software Engineer Intern',
        location: 'Valencia, Spain',
        bullets: [
          'Designed MySQL schemas and Django services for an academic monitoring platform.',
          'Developed institutional portals with JavaScript, CSS, and WordPress.',
        ],
        tech: ['Django', 'MySQL', 'JavaScript', 'CSS', 'WordPress', 'REST APIs'],
      },
      {
        company: 'Private Client',
        period: 'March 2026 – April 2026',
        role: 'Freelance Web Developer',
        location: 'Remote',
        bullets: [
          'Designed, developed, and deployed a web application with Astro and Netlify.',
          'Optimized loading, SEO, and web resources.',
        ],
        tech: ['Astro', 'Netlify', 'Web Performance'],
      },
      {
        company: 'MaibornWolff GmbH',
        period: 'February 2022 – May 2022',
        role: 'Junior Software Developer',
        location: 'Valencia, Spain · Munich, Germany',
        bullets: [
          'Built a corporate identity portal with JavaScript and WordPress.',
          'Created technical documentation and JavaScript code optimizations.',
        ],
        tech: ['WordPress', 'JavaScript', 'UI/UX', 'Technical Docs'],
      },
    ],
    education: [
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduated in 2026',
        degree: "Master’s Degree in Cloud and High-Performance Computing",
        location: 'Valencia, Spain',
        thesis: 'Migrated an academic platform frontend to Vue 3 and adapted its AWS serverless environment.',
      },
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduated in 2023',
        degree: 'Computer Engineering Degree, Software Major',
        location: 'Valencia, Spain',
        thesis: 'Designed a full-stack social network with React and Django REST Framework.',
      },
    ],
    languages: [
      { name: 'Spanish & Valencian', level: 'Native' },
      { name: 'English', level: 'C1' },
      { name: 'German', level: 'B1.1' },
      { name: 'Japanese', level: 'A1' },
    ],
  },
  de: {
    experience: [
      {
        company: 'Universitat Politècnica de València',
        period: 'Juni 2026 – Juli 2026',
        role: 'Softwareentwickler-Praktikant',
        location: 'Valencia, Spanien',
        bullets: [
          'Entwurf von MySQL-Schemas und Django-Diensten für eine akademische Überwachungsplattform.',
          'Entwicklung institutioneller Portale mit JavaScript, CSS und WordPress.',
        ],
        tech: ['Django', 'MySQL', 'JavaScript', 'CSS', 'WordPress', 'REST APIs'],
      },
      {
        company: 'Privatkunde',
        period: 'März 2026 – April 2026',
        role: 'Freiberuflicher Webentwickler',
        location: 'Remote',
        bullets: [
          'Entwurf, Entwicklung und Bereitstellung einer Webanwendung mit Astro und Netlify.',
          'Optimierung von Ladezeit, SEO und Web-Ressourcen.',
        ],
        tech: ['Astro', 'Netlify', 'Web-Performance'],
      },
      {
        company: 'MaibornWolff GmbH',
        period: 'Februar 2022 – Mai 2022',
        role: 'Junior-Softwareentwickler',
        location: 'Valencia, Spanien · München, Deutschland',
        bullets: [
          'Entwicklung eines Corporate-Identity-Portals mit JavaScript und WordPress.',
          'Technische Dokumentation und JavaScript-Codeoptimierungen.',
        ],
        tech: ['WordPress', 'JavaScript', 'UI/UX', 'Technische Doku'],
      },
    ],
    education: [
      {
        institution: 'Universitat Politècnica de València',
        period: 'Abschluss 2026',
        degree: 'Master in Cloud und High-Performance Computing',
        location: 'Valencia, Spanien',
        thesis: 'Migration einer akademischen Plattform zu Vue 3 und Anpassung der AWS-Serverless-Umgebung.',
      },
      {
        institution: 'Universitat Politècnica de València',
        period: 'Abschluss 2023',
        degree: 'Bachelor in Informatik · Schwerpunkt Software Engineering',
        location: 'Valencia, Spanien',
        thesis: 'Entwicklung eines Full-Stack-sozialen Netzwerks mit React und Django REST Framework.',
      },
    ],
    languages: [
      { name: 'Spanisch & Valencianisch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'C1' },
      { name: 'Deutsch', level: 'B1.1' },
      { name: 'Japanisch', level: 'A1' },
    ],
  },
}
