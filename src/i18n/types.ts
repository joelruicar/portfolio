export type Locale = (typeof locales)[number]

export type PaintToolKey =
  | 'star_select'
  | 'rect_select'
  | 'eraser'
  | 'bucket'
  | 'picker'
  | 'magnifier'
  | 'pencil'
  | 'brush'
  | 'airbrush'
  | 'text'
  | 'line'
  | 'curve'
  | 'rect'
  | 'polygon'
  | 'ellipse'
  | 'round_rect'

export type PaintTranslation = {
  menu: {
    file: string
    edit: string
    view: string
    image: string
    colors: string
    help: string
    new: string
    restore: string
    save: string
    exit: string
    undo: string
    redo: string
    clearImage: string
    invertColors: string
    normalSize: string
    largeSize: string
    extraLarge: string
    resetPalette: string
    aboutPaint: string
  }
  canvas: {
    title: string
  }
  tools: Record<PaintToolKey, { name: string; desc: string }>
  statusHelp: string
  aboutDialog: {
    title: string
    heading: string
    subheading: string
    specialty: string
    skillsTitle: string
    ok: string
  }
}

export type NotepadTranslation = {
  menu: {
    file: string
    edit: string
    search: string
    help: string
    new: string
    restoreBio: string
    open: string
    save: string
    saveAs: string
    print: string
    exit: string
    undo: string
    cut: string
    copy: string
    paste: string
    delete: string
    selectAll: string
    timeDate: string
    wordWrap: string
    font: string
    find: string
    findNext: string
    helpTopics: string
    aboutNotepad: string
  }
  dialogs: {
    findTitle: string
    findWhat: string
    matchCase: string
    direction: string
    up: string
    down: string
    findNextBtn: string
    cancelBtn: string
    notFound: string
    aboutTitle: string
    aboutHeading: string
    aboutSubheading: string
    aboutDev: string
    aboutSpecialty: string
    aboutMemory: string
    aboutResources: string
    aboutOk: string
    fontTitle: string
    fontFamily: string
    fontSize: string
    sampleText: string
    okBtn: string
  }
  defaultBio: string
}

export type CvTranslation = {
  headerTitle: string
  headerSubtitle: string
  downloadPdfBtn: string
  downloadPdfNote: string
  openPdfBtn: string
  thesisLabel: string
  interestsLabel: string
  interestsText: string
  licenseLabel: string
  licenseText: string
}

export type ProjectsTranslation = {
  headerPath: string
  menu: {
    file: string
    edit: string
    view: string
    help: string
    open: string
    properties: string
    exit: string
    largeIcons: string
    details: string
    refresh: string
    aboutExplorer: string
  }
  toolbar: {
    back: string
    forward: string
    viewIcons: string
    viewDetails: string
    properties: string
  }
  columns: {
    name: string
    type: string
    size: string
    modified: string
  }
  status: {
    itemsCount: string
    selectedCount: string
    fileSystem: string
  }
  inspector: {
    highlights: string
    techStack: string
  }
  actions: {
    liveDemo: string
    githubRepo: string
    properties: string
    localNotice: string
    localBadge: string
    openApp: string
  }
  propertiesDialog: {
    title: string
    tabGeneral: string
    tabTech: string
    tabHighlights: string
    typeLabel: string
    locationLabel: string
    sizeLabel: string
    createdLabel: string
    repoLabel: string
    liveLabel: string
    statusLabel: string
    okBtn: string
  }
  aboutDialog: {
    title: string
    heading: string
    subheading: string
    dev: string
    version: string
    okBtn: string
  }
}

export type Translation = {
  about: string
  contact: string
  projects: string
  skills: string
  minesweeper: string
  language: string
  languageNames: Record<Locale, string>
  run: string
  startMenu: {
    mines: string
    run: string
    linked: string
    git: string
  }
  content: {
    about: string
    contact: string
    projects: string
    skills: string
  }
  file: string
  edit: string
  view: string
  socials: string
  start: string
  paint: PaintTranslation
  notepad: NotepadTranslation
  cv: CvTranslation
  projectsApp: ProjectsTranslation
}

export const locales = ['es', 'en', 'de'] as const
