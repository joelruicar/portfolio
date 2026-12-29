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
          'Diseñé esquemas relacionales en MySQL y desarrollé servicios backend en Django para una plataforma de supervisión de exámenes utilizada por más de 50 docentes, automatizando la gestión académica y el seguimiento de evaluaciones.',
          'Desarrollé un portal web institucional utilizando JavaScript, CSS, HTML y WordPress conforme a las especificaciones de los departamentos.',
        ],
        tech: [
          'Django',
          'MySQL',
          'JavaScript',
          'CSS',
          'WordPress',
          'REST APIs',
        ],
      },
      {
        company: 'Cliente particular',
        period: 'Marzo 2026 – Abril 2026',
        role: 'Desarrollador web freelance',
        location: 'Remoto',
        bullets: [
          'Migré y modernicé una aplicación web heredada utilizando Astro y Netlify.',
          'Optimicé el SEO mediante mejoras en carga y recursos, alcanzando puntuaciones de 100/100 en Google Lighthouse.',
        ],
        tech: ['Astro', 'Netlify', 'CSS', 'HTML'],
      },
      {
        company: 'MaibornWolff GmbH',
        period: 'Febrero 2022 – Mayo 2022',
        role: 'Desarrollador de software junior',
        location: 'Valencia, España',
        bullets: [
          'Prototipé y desarrollé un portal de identidad corporativa con JavaScript y WordPress, siguiendo una metodología de desarrollo ágil.',
        ],
        tech: ['WordPress', 'JavaScript'],
      },
    ],
    education: [
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduado en 2026',
        degree: 'Máster en Computación en la Nube y de Alto Rendimiento',
        location: 'Valencia, España',
        thesis:
          'Llevé a cabo una migración frontend de una plataforma de monitoreo académico desde una arquitectura heredada hacia Vue 3 con Vite, Pinia y TypeScript. Adapté el entorno serverless en AWS (Lambda, API Gateway, Cognito y Amplify). La solución se utiliza en 11 asignaturas universitarias.',
      },
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduado en 2023',
        degree: 'Grado en Ingeniería Informática · Rama de Software',
        location: 'Valencia, España',
        thesis:
          'Diseñé e implementé una red social con React, Django y SQLite.',
      },
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Valenciano', level: 'Nativo' },
      { name: 'Inglés', level: 'C1' },
      { name: 'Alemán', level: 'B1' },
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
          'Designed relational schemas in MySQL and developed backend services in Django for an exam supervision platform used by more than 50 faculty members, automating academic management and assessment tracking.',
          'Developed an institutional web portal using JavaScript, CSS, HTML, and WordPress in line with department specifications.',
        ],
        tech: [
          'Django',
          'MySQL',
          'JavaScript',
          'CSS',
          'WordPress',
          'REST APIs',
        ],
      },
      {
        company: 'Private Client',
        period: 'March 2026 – April 2026',
        role: 'Freelance Web Developer',
        location: 'Remote',
        bullets: [
          'Migrated and modernized a legacy web application using Astro and Netlify.',
          'Improved SEO through loading and resource optimizations, achieving 100/100 scores on Google Lighthouse.',
        ],
        tech: ['Astro', 'Netlify', 'CSS', 'HTML'],
      },
      {
        company: 'MaibornWolff GmbH',
        period: 'February 2022 – May 2022',
        role: 'Junior Software Developer',
        location: 'Valencia, Spain',
        bullets: [
          'Prototyped and developed a corporate identity portal with JavaScript and WordPress, following an agile development process.',
        ],
        tech: ['WordPress', 'JavaScript'],
      },
    ],
    education: [
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduated in 2026',
        degree: 'Master’s Degree in Cloud and High-Performance Computing',
        location: 'Valencia, Spain',
        thesis:
          'Migrated the frontend of an academic monitoring platform from a legacy architecture to Vue 3 with Vite, Pinia, and TypeScript. Adapted the AWS serverless environment (Lambda, API Gateway, Cognito, and Amplify). The solution is used in 11 university courses.',
      },
      {
        institution: 'Universitat Politècnica de València',
        period: 'Graduated in 2023',
        degree: 'Computer Engineering Degree, Software Major',
        location: 'Valencia, Spain',
        thesis:
          'Designed and implemented a social network with React, Django, and SQLite.',
      },
    ],
    languages: [
      { name: 'Spanish', level: 'Native' },
      { name: 'Valencian', level: 'Native' },
      { name: 'English', level: 'C1' },
      { name: 'German', level: 'B1' },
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
          'Entwarf relationale MySQL-Schemas und entwickelte Backend-Dienste mit Django für eine Prüfungsaufsichtsplattform, die von mehr als 50 Lehrkräften genutzt wird und akademische Verwaltung sowie Bewertungsverfolgung automatisiert.',
          'Entwickelte gemäß den Anforderungen der Fachbereiche ein institutionelles Webportal mit JavaScript, CSS, HTML und WordPress.',
        ],
        tech: [
          'Django',
          'MySQL',
          'JavaScript',
          'CSS',
          'WordPress',
          'REST APIs',
        ],
      },
      {
        company: 'Privatkunde',
        period: 'März 2026 – April 2026',
        role: 'Freiberuflicher Webentwickler',
        location: 'Remote',
        bullets: [
          'Migrierte und modernisierte eine ältere Webanwendung mit Astro und Netlify.',
          'Verbesserte die SEO durch Optimierungen der Ladezeit und Ressourcen und erreichte 100/100 Punkte bei Google Lighthouse.',
        ],
        tech: ['Astro', 'Netlify', 'CSS', 'HTML'],
      },
      {
        company: 'MaibornWolff GmbH',
        period: 'Februar 2022 – Mai 2022',
        role: 'Junior-Softwareentwickler',
        location: 'Valencia, Spanien',
        bullets: [
          'Prototypisierte und entwickelte ein Corporate-Identity-Portal mit JavaScript und WordPress nach agiler Entwicklungsmethodik.',
        ],
        tech: ['WordPress', 'JavaScript'],
      },
    ],
    education: [
      {
        institution: 'Universitat Politècnica de València',
        period: 'Abschluss 2026',
        degree: 'Master in Cloud und High-Performance Computing',
        location: 'Valencia, Spanien',
        thesis:
          'Migrierte das Frontend einer akademischen Prüfungsplattform von einer Legacy-Architektur zu Vue 3 mit Vite, Pinia und TypeScript. Passte die AWS-Serverless-Umgebung (Lambda, API Gateway, Cognito und Amplify) an. Die Lösung wird in 11 Universitätsfächern eingesetzt.',
      },
      {
        institution: 'Universitat Politècnica de València',
        period: 'Abschluss 2023',
        degree: 'Bachelor in Informatik · Schwerpunkt Software Engineering',
        location: 'Valencia, Spanien',
        thesis:
          'Entwarf und implementierte ein soziales Netzwerk mit React, Django und SQLite.',
      },
    ],
    languages: [
      { name: 'Spanisch', level: 'Muttersprache' },
      { name: 'Valencianisch', level: 'Muttersprache' },
      { name: 'Englisch', level: 'C1' },
      { name: 'Deutsch', level: 'B1' },
      { name: 'Japanisch', level: 'A1' },
    ],
  },
}
