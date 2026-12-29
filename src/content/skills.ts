import type { Locale } from '../i18n/types'

export type SkillItem = {
  title: string
  desc: string
  color: string
}

export const skillsContent: Record<Locale, SkillItem[]> = {
  es: [
    {
      title: 'Vue 3 & React',
      desc: 'Pinia • Vite • Reactividad • Componentes',
      color: '#42b883',
    },
    {
      title: 'JavaScript & TypeScript',
      desc: 'Async/Await • Web APIs • Código limpio',
      color: '#f7df1e',
    },
    {
      title: 'HTML5 & CSS',
      desc: 'Responsive • Accesibilidad • Gráficos interactivos',
      color: '#e44d26',
    },
    {
      title: 'Python & Django',
      desc: 'REST APIs • ORM • Autenticación',
      color: '#2965f1',
    },
    { title: 'Cloud & DevOps', desc: 'AWS • Docker • CI/CD', color: '#bd34fe' },
    { title: 'Sistemas', desc: 'Git • Linux • Bash • n8n', color: '#f9a9fb' },
    {
      title: 'Bases de datos',
      desc: 'MySQL • SQLite • Diseño de esquemas relacionales',
      color: '#00758f',
    },
    { title: 'CMS', desc: 'WordPress • Drupal', color: '#ff9800' },
  ],
  en: [
    {
      title: 'Vue 3 & React',
      desc: 'Pinia • Vite • Reactivity • Components',
      color: '#42b883',
    },
    {
      title: 'JavaScript & TypeScript',
      desc: 'Async/Await • Web APIs • Clean Code',
      color: '#f7df1e',
    },
    {
      title: 'HTML5 & CSS',
      desc: 'Responsive • Accessibility • Interactive Graphics',
      color: '#e44d26',
    },
    {
      title: 'Python & Django',
      desc: 'REST APIs • ORM • Authentication',
      color: '#2965f1',
    },
    { title: 'Cloud & DevOps', desc: 'AWS • Docker • CI/CD', color: '#bd34fe' },
    { title: 'Systems', desc: 'Git • Linux • Bash • n8n', color: '#f9a9fb' },
    {
      title: 'Databases',
      desc: 'MySQL • SQLite • Relational Schema Designs',
      color: '#00758f',
    },
    { title: 'CMS', desc: 'WordPress • Drupal', color: '#ff9800' },
  ],
  de: [
    {
      title: 'Vue 3 & React',
      desc: 'Pinia • Vite • Reaktivität • Komponenten',
      color: '#42b883',
    },
    {
      title: 'JavaScript & TypeScript',
      desc: 'Async/Await • Web APIs • Sauberer Code',
      color: '#f7df1e',
    },
    {
      title: 'HTML5 & CSS',
      desc: 'Responsive • Barrierefreiheit • Interaktive Grafiken',
      color: '#e44d26',
    },
    {
      title: 'Python & Django',
      desc: 'REST APIs • ORM • Authentifizierung',
      color: '#2965f1',
    },
    { title: 'Cloud & DevOps', desc: 'AWS • Docker • CI/CD', color: '#bd34fe' },
    { title: 'Systeme', desc: 'Git • Linux • Bash • n8n', color: '#f9a9fb' },
    {
      title: 'Datenbanken',
      desc: 'MySQL • SQLite • Relationale Schemadesigns',
      color: '#00758f',
    },
    { title: 'CMS', desc: 'WordPress • Drupal', color: '#ff9800' },
  ],
}
