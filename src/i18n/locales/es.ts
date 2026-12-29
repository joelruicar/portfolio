import type { Translation } from '../types'

const es: Translation = {
    about: 'Sobre mí',
    contact: 'Experiencia',
    projects: 'Proyectos',
    skills: 'Habilidades',
    minesweeper: 'Buscaminas',
    run: 'CMD',
    language: 'Idioma',
    languageNames: { es: 'ES', en: 'EN', de: 'DE' },
    startMenu: {
      mines: 'Buscaminas',
      run: 'CMD',
      linked: 'LinkedIn',
      git: 'Github',
    },
    file: 'Fichero',
    edit: 'Editar',
    view: 'Ver',
    content: {
      about: 'Aquí puedes contar quién eres y cuál es tu experiencia.',
      contact:
        'Aquí puedes consultar mi trayectoria laboral y experiencia como desarrollador.',
      projects: 'Aquí puedes mostrar tus proyectos y trabajos destacados.',
      skills: 'Aquí puedes listar tus tecnologías, lenguajes y herramientas.',
    },
    socials: 'Redes sociales',
    start: 'Inicio',
    paint: {
      menu: {
        file: 'Archivo',
        edit: 'Edición',
        view: 'Ver',
        image: 'Imagen',
        colors: 'Colores',
        help: 'Ayuda',
        new: 'Nuevo',
        restore: 'Restaurar habilidades',
        save: 'Guardar como imagen...',
        exit: 'Salir',
        undo: 'Deshacer',
        redo: 'Rehacer',
        clearImage: 'Borrar imagen',
        invertColors: 'Invertir colores',
        normalSize: 'Tamaño normal (100%)',
        largeSize: 'Tamaño grande (200%)',
        extraLarge: 'Tamaño muy grande (400%)',
        resetPalette: 'Restablecer paleta',
        aboutPaint: 'Acerca de Paint & Habilidades',
      },
      canvas: {
        title: '★ MIS HABILIDADES & TECNOLOGÍAS ★',

      },
      statusHelp: 'Para obtener ayuda, haga clic en Ayuda en el menú.',
      tools: {
        star_select: {
          name: 'Selección libre',
          desc: 'Selecciona un área de forma libre para mover o editar.',
        },
        rect_select: {
          name: 'Selección rectangular',
          desc: 'Selecciona una zona rectangular del dibujo.',
        },
        eraser: {
          name: 'Borrador',
          desc: 'Borra áreas del dibujo usando el color secundario.',
        },
        bucket: {
          name: 'Relleno con color',
          desc: 'Rellena un área cerrada con el color seleccionado.',
        },
        picker: {
          name: 'Selector de color',
          desc: 'Toma una muestra de color directamente del lienzo.',
        },
        magnifier: {
          name: 'Lupa',
          desc: 'Amplía o reduce el tamaño de visualización del lienzo.',
        },
        pencil: {
          name: 'Lápiz',
          desc: 'Dibuja líneas a mano alzada de 1 píxel de grosor.',
        },
        brush: {
          name: 'Pincel',
          desc: 'Pinta trazos a mano alzada con diferentes formas y grosores.',
        },
        airbrush: {
          name: 'Aerógrafo',
          desc: 'Pinta con efecto de pulverización / aerosol.',
        },
        text: {
          name: 'Texto',
          desc: 'Inserta texto en el dibujo con la fuente seleccionada.',
        },
        line: { name: 'Línea recta', desc: 'Dibuja una línea recta.' },
        curve: { name: 'Curva', desc: 'Dibuja una línea curva.' },
        rect: { name: 'Rectángulo', desc: 'Dibuja rectángulos o cuadrados.' },
        polygon: {
          name: 'Polígono',
          desc: 'Dibuja formas poligonales con múltiples vértices.',
        },
        ellipse: { name: 'Elipse', desc: 'Dibuja elipses o círculos.' },
        round_rect: {
          name: 'Rectángulo redondeado',
          desc: 'Dibuja rectángulos con esquinas redondeadas.',
        },
      },
      aboutDialog: {
        title: 'Acerca de Paint & Habilidades',
        heading: 'Portfolio MS Paint Edition',
        subheading: 'Desarrollado con Vue 3 + TypeScript',
        specialty: 'Especialidad: Desarrollo Frontend & Full-Stack',
        skillsTitle:
          'Tecnologías principales: Vue 3, Pinia, TypeScript, Vite, Canvas 2D, CSS3 Pixel Art, Git.',
        ok: 'Aceptar',
      },
    },
    notepad: {
      menu: {
        file: 'Archivo',
        edit: 'Edición',
        search: 'Buscar',
        help: 'Ayuda',
        new: 'Nuevo',
        restoreBio: 'Restaurar biografía original',
        open: 'Abrir...',
        save: 'Guardar',
        saveAs: 'Guardar como...',
        print: 'Imprimir...',
        exit: 'Salir',
        undo: 'Deshacer',
        cut: 'Cortar',
        copy: 'Copiar',
        paste: 'Pegar',
        delete: 'Eliminar',
        selectAll: 'Seleccionar todo',
        timeDate: 'Hora y fecha',
        wordWrap: 'Ajuste de línea',
        font: 'Fuente...',
        find: 'Buscar...',
        findNext: 'Buscar siguiente',
        helpTopics: 'Temas de ayuda',
        aboutNotepad: 'Acerca del Bloc de notas',
      },
      dialogs: {
        findTitle: 'Buscar',
        findWhat: 'Buscar:',
        matchCase: 'Coincidir mayúsculas y minúsculas',
        direction: 'Dirección',
        up: 'Hacia arriba',
        down: 'Hacia abajo',
        findNextBtn: 'Buscar siguiente',
        cancelBtn: 'Cancelar',
        notFound: 'No se encontró la cadena de texto especificada.',
        aboutTitle: 'Acerca del Bloc de notas',
        aboutHeading: 'Microsoft® Windows® 95',
        aboutSubheading: 'Bloc de notas - Edición Portfolio',
        aboutDev: 'Desarrollador: Joel Ruiz (@joelruicar)',
        aboutSpecialty: 'Frontend & Full-Stack Developer',
        aboutMemory: 'Memoria física disponible para Windows: 65.536 KB',
        aboutResources: 'Recursos del sistema: 98% libres',
        aboutOk: 'Aceptar',
        fontTitle: 'Fuente',
        fontFamily: 'Tipografía:',
        fontSize: 'Tamaño:',
        sampleText: 'AaBbYyZz 12345',
        okBtn: 'Aceptar',
      },
      defaultBio: `======================================================================
  ACERCA DE MÍ - JOEL RUIZ
  Desarrollador Frontend & Full-Stack
======================================================================

¡Hola y bienvenido a mi portfolio retro!

[PERFIL]
Soy Joel, un desarrollador de software apasionado por la arquitectura web limpia, las interfaces interactivas y creativas, y la experiencia de usuario cuidada al detalle.

Me especializo en el desarrollo frontend y full-stack, con foco en crear aplicaciones de alto rendimiento, código mantenible y soluciones centradas en el usuario.

[EDUCACIÓN]
• Máster en Computación en la Nube y de Alto Rendimiento: UPV (graduado en 2026)
  - TFM: Migración frontend de una plataforma académica desde una arquitectura
    heredada hacia Vue 3 (Vite, Pinia, TypeScript) y adaptación del entorno
    serverless en AWS (Lambda, API Gateway, Cognito, Amplify), usada en 11
    asignaturas universitarias.

• Grado en Ingeniería Informática · Rama de Software: UPV (graduado en 2023)
  - TFG: Diseño e implementación de una red social fullstack con React y Django
    REST Framework, incluyendo autenticación de usuarios, gestión de contenido
    multimedia y arquitectura desacoplada.

[IDIOMAS]
• Español & Valenciano: Nativo
• Inglés:               C1
• Alemán:               B1.1
• Japonés:              A1

[INTERESES]
• Arte digital & modelado 3D
• Idiomas y lingüística extranjera
• Colectivo LGBT & DEI

[CONTACTO]
• Correo:    joel.ruiz2180@gmail.com
• Ubicación: Valencia, España (Abierto a relocalización)

======================================================================`,
    },
    cv: {
      headerTitle: 'EXPERIENCIA LABORAL',
      headerSubtitle: 'Joel Ruiz • Ingeniero de Software & Desarrollador Web',
      downloadPdfBtn: 'Descargar CV (PDF)',
      downloadPdfNote:
        'Currículum Vitae oficial en formato PDF descargable directamente.',
      openPdfBtn: 'Abrir PDF ↗',



      thesisLabel: 'Trabajo Final:',
      interestsLabel: 'Intereses:',
      interestsText:
        'Arte digital, Modelado 3D, Lenguas extranjeras, LGBT & DEI.',
      licenseLabel: 'Permiso de conducir:',
      licenseText: 'Clase B',
    },
    projectsApp: {
      headerPath: 'C:\\Joel\\Proyectos',
      menu: {
        file: 'Archivo',
        edit: 'Edición',
        view: 'Ver',
        help: 'Ayuda',
        open: 'Abrir proyecto',
        properties: 'Propiedades',
        exit: 'Cerrar',
        largeIcons: 'Iconos grandes',
        details: 'Detalles',
        refresh: 'Actualizar',
        aboutExplorer: 'Acerca del Explorador de Proyectos',
      },
      toolbar: {
        back: 'Atrás',
        forward: 'Adelante',
        viewIcons: 'Iconos',
        viewDetails: 'Detalles',
        properties: 'Propiedades',
      },
      columns: {
        name: 'Nombre',
        type: 'Tipo',
        size: 'Tamaño',
        modified: 'Fecha',
      },
      status: {
        itemsCount: '5 objeto(s)',
        selectedCount: '1 objeto seleccionado',
        fileSystem: 'Sistema FAT32',
      },
      actions: {
        liveDemo: 'Demo en vivo ↗',
        githubRepo: 'Código en GitHub ↗',
        properties: 'Propiedades',
        localNotice: 'Proyecto ejecutado en entorno local / servidor Ollama',
        localBadge: 'Local / Ollama API',
        openApp: 'Abrir enlace',
      },
      propertiesDialog: {
        title: 'Propiedades de {name}',
        tabGeneral: 'General',
        tabTech: 'Tecnologías',
        tabHighlights: 'Puntos clave',
        typeLabel: 'Tipo de archivo:',
        locationLabel: 'Ubicación:',
        sizeLabel: 'Tamaño en disco:',
        createdLabel: 'Año de desarrollo:',
        repoLabel: 'Repositorio:',
        liveLabel: 'Despliegue:',
        statusLabel: 'Estado:',
        okBtn: 'Aceptar',
      },
      aboutDialog: {
        title: 'Acerca del Explorador de Proyectos',
        heading: 'Microsoft® Windows® 95 Explorer',
        subheading: 'Explorador de Proyectos - Portfolio Edition',
        dev: 'Desarrollador: Joel Ruiz (@joelruicar)',
        version: 'Versión 4.0.950 (Proyectos destacados: 5)',
        okBtn: 'Aceptar',
      },

    },
  }

export default es
