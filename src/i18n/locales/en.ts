import type { Translation } from '../types'

const en: Translation = {
    about: 'About me',
    contact: 'Experience',
    projects: 'Projects',
    run: 'CMD',
    skills: 'Skills',
    minesweeper: 'Minesweeper',
    language: 'Language',
    languageNames: { es: 'ES', en: 'EN', de: 'DE' },
    startMenu: {
      mines: 'Minesweeper',
      run: 'CMD',
      linked: 'LinkedIn',
      git: 'Github',
    },
    file: 'File',
    edit: 'Edit',
    view: 'View',
    content: {
      about: 'Here you can tell people who you are and share your experience.',
      contact:
        'Here you can check my career trajectory and work experience as a developer.',
      projects: 'Here you can showcase your projects and featured work.',
      skills: 'Here you can list your technologies, languages, and tools.',
    },
    socials: 'Socials',
    start: 'Start',
    paint: {
      menu: {
        file: 'File',
        edit: 'Edit',
        view: 'View',
        image: 'Image',
        colors: 'Colors',
        help: 'Help',
        new: 'New',
        restore: 'Restore Skills',
        save: 'Save as Image...',
        exit: 'Exit',
        undo: 'Undo',
        redo: 'Redo',
        clearImage: 'Clear Image',
        invertColors: 'Invert Colors',
        normalSize: 'Normal Size (100%)',
        largeSize: 'Large Size (200%)',
        extraLarge: 'Extra Large (400%)',
        resetPalette: 'Reset Default Palette',
        aboutPaint: 'About Paint & Skills',
      },
      canvas: {
        title: '★ MY SKILLS & TECHNOLOGIES ★',

      },
      statusHelp: 'For Help, click Help Topics on the Help Menu.',
      tools: {
        star_select: {
          name: 'Free-form Select',
          desc: 'Selects a free-form area to move or edit.',
        },
        rect_select: {
          name: 'Select',
          desc: 'Selects a rectangular area of the drawing.',
        },
        eraser: {
          name: 'Eraser',
          desc: 'Erases parts of the drawing using the secondary color.',
        },
        bucket: {
          name: 'Fill With Color',
          desc: 'Fills an enclosed area with the selected color.',
        },
        picker: {
          name: 'Pick Color',
          desc: 'Picks a color sample directly from the canvas.',
        },
        magnifier: {
          name: 'Magnifier',
          desc: 'Zooms the canvas view in or out.',
        },
        pencil: { name: 'Pencil', desc: 'Draws 1-pixel freehand lines.' },
        brush: {
          name: 'Brush',
          desc: 'Paints freehand strokes with selected shapes and sizes.',
        },
        airbrush: {
          name: 'Airbrush',
          desc: 'Paints with an aerosol spray effect.',
        },
        text: {
          name: 'Text',
          desc: 'Inserts text into the drawing with selected font.',
        },
        line: { name: 'Line', desc: 'Draws a straight line.' },
        curve: { name: 'Curve', desc: 'Draws a curved line.' },
        rect: { name: 'Rectangle', desc: 'Draws rectangles or squares.' },
        polygon: {
          name: 'Polygon',
          desc: 'Draws polygon shapes with multiple vertices.',
        },
        ellipse: { name: 'Ellipse', desc: 'Draws ellipses or circles.' },
        round_rect: {
          name: 'Rounded Rectangle',
          desc: 'Draws rectangles with rounded corners.',
        },
      },
      aboutDialog: {
        title: 'About Paint & Skills',
        heading: 'Portfolio MS Paint Edition',
        subheading: 'Built with Vue 3 + TypeScript',
        specialty: 'Specialty: Frontend & Full-Stack Development',
        skillsTitle:
          'Core Technologies: Vue 3, Pinia, TypeScript, Vite, Canvas 2D, CSS3 Pixel Art, Git.',
        ok: 'OK',
      },
    },
    notepad: {
      menu: {
        file: 'File',
        edit: 'Edit',
        search: 'Search',
        help: 'Help',
        new: 'New',
        restoreBio: 'Restore Original Bio',
        open: 'Open...',
        save: 'Save',
        saveAs: 'Save As...',
        print: 'Print...',
        exit: 'Exit',
        undo: 'Undo',
        cut: 'Cut',
        copy: 'Copy',
        paste: 'Paste',
        delete: 'Delete',
        selectAll: 'Select All',
        timeDate: 'Time/Date',
        wordWrap: 'Word Wrap',
        font: 'Font...',
        find: 'Find...',
        findNext: 'Find Next',
        helpTopics: 'Help Topics',
        aboutNotepad: 'About Notepad',
      },
      dialogs: {
        findTitle: 'Find',
        findWhat: 'Find what:',
        matchCase: 'Match case',
        direction: 'Direction',
        up: 'Up',
        down: 'Down',
        findNextBtn: 'Find Next',
        cancelBtn: 'Cancel',
        notFound: 'Cannot find specified search query.',
        aboutTitle: 'About Notepad',
        aboutHeading: 'Microsoft® Windows® 95',
        aboutSubheading: 'Notepad - Portfolio Edition',
        aboutDev: 'Developer: Joel Ruiz (@joelruicar)',
        aboutSpecialty: 'Frontend & Full-Stack Developer',
        aboutMemory: 'Physical memory available to Windows: 65,536 KB',
        aboutResources: 'System resources: 98% free',
        aboutOk: 'OK',
        fontTitle: 'Font',
        fontFamily: 'Font family:',
        fontSize: 'Size:',
        sampleText: 'AaBbYyZz 12345',
        okBtn: 'OK',
      },
      defaultBio: `======================================================================
  ABOUT ME - JOEL RUIZ
  Frontend & Full-Stack Developer
======================================================================

Hello and welcome to my retro portfolio!

[PROFILE]
I am Joel, a software developer dedicated to building modern, high-performance, and visually captivating web applications.
I love combining clean architectural practices with playful, memorable user interfaces.

I focus on frontend and full-stack development, prioritizing code quality, performance, and user-centered solutions.

[EDUCATION]
• Master in Cloud & High-Performance Computing: UPV (graduated in 2026)
  - Master's Thesis: Frontend migration of an academic platform from a legacy
    architecture to Vue 3 (Vite, Pinia, TypeScript) and adaptation of its AWS
    serverless environment (Lambda, API Gateway, Cognito, Amplify), used in 11
    university courses.

• Computer Engineering Degree · Software Major: UPV (graduated in 2023)
  - Bachelor's Thesis: Design and implementation of a full-stack social network
    with React and Django REST Framework, including user authentication,
    multimedia content management, and decoupled architecture.

[LANGUAGES]
• Spanish & Valencian: Native
• English:             C1
• German:              B1.1
• Japanese:            A1

[INTERESTS]
• Digital arts & 3D modeling 
• Foreign languages
• LGBT community & DEI

[CONTACT]
• Email:     joel.ruiz2180@gmail.com
• Location:  Valencia, Spain (Open to relocation)

======================================================================`,
    },
    cv: {
      headerTitle: 'WORK EXPERIENCE',
      headerSubtitle: 'Joel Ruiz • Software Engineer & Web Developer',
      downloadPdfBtn: 'Download CV (PDF)',
      downloadPdfNote:
        'Official Curriculum Vitae in PDF format, directly downloadable.',
      openPdfBtn: 'Open PDF ↗',



      thesisLabel: 'Thesis:',
      interestsLabel: 'Interests:',
      interestsText:
        'Digital arts; 3D modeling; Foreign languages; LGBT & DEI.',
      licenseLabel: "Driver's License:",
      licenseText: 'Class B',
    },
    projectsApp: {
      headerPath: 'C:\\Joel\\Projects',
      menu: {
        file: 'File',
        edit: 'Edit',
        view: 'View',
        help: 'Help',
        open: 'Open Project',
        properties: 'Properties',
        exit: 'Close',
        largeIcons: 'Large Icons',
        details: 'Details',
        refresh: 'Refresh',
        aboutExplorer: 'About Projects Explorer',
      },
      toolbar: {
        back: 'Back',
        forward: 'Forward',
        viewIcons: 'Icons',
        viewDetails: 'Details',
        properties: 'Properties',
      },
      columns: {
        name: 'Name',
        type: 'Type',
        size: 'Size',
        modified: 'Date Modified',
      },
      status: {
        itemsCount: '5 object(s)',
        selectedCount: '1 object selected',
        fileSystem: 'FAT32 File System',
      },
      actions: {
        liveDemo: 'Live Demo ↗',
        githubRepo: 'GitHub Repo ↗',
        properties: 'Properties',
        localNotice: 'Self-hosted project running in local environment',
        localBadge: 'Local / Ollama API',
        openApp: 'Open Link',
      },
      propertiesDialog: {
        title: 'Properties of {name}',
        tabGeneral: 'General',
        tabTech: 'Tech Stack',
        tabHighlights: 'Highlights',
        typeLabel: 'Type of file:',
        locationLabel: 'Location:',
        sizeLabel: 'Size on disk:',
        createdLabel: 'Development Year:',
        repoLabel: 'Repository:',
        liveLabel: 'Deployment:',
        statusLabel: 'Status:',
        okBtn: 'OK',
      },
      aboutDialog: {
        title: 'About Projects Explorer',
        heading: 'Microsoft® Windows® 95 Explorer',
        subheading: 'Projects Explorer - Portfolio Edition',
        dev: 'Developer: Joel Ruiz (@joelruicar)',
        version: 'Version 4.0.950 (Featured Projects: 5)',
        okBtn: 'OK',
      },

    },
  }

export default en
