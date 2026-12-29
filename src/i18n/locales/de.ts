import type { Translation } from '../types'

const de: Translation = {
    about: 'Über mich',
    contact: 'Erfahrung',
    projects: 'Projekte',
    run: 'CMD',
    skills: 'Fähigkeiten',
    minesweeper: 'Minesweeper',
    language: 'Sprache',
    languageNames: { es: 'ES', en: 'EN', de: 'DE' },
    startMenu: {
      mines: 'Minesweeper',
      run: 'CMD',
      linked: 'LinkedInd',
      git: 'Github',
    },
    file: 'Datei',
    edit: 'Bearbeiten',
    view: 'Sehen',
    content: {
      about:
        'Hier kannst du erzählen, wer du bist und welche Erfahrungen du hast.',
      contact:
        'Hier können Sie meinen beruflichen Werdegang und meine Arbeitserfahrung einsehen.',
      projects:
        'Hier kannst du deine Projekte und herausragenden Arbeiten zeigen.',
      skills:
        'Hier kannst du deine Technologien, Sprachen und Werkzeuge auflisten.',
    },
    socials: 'Social Media',
    start: 'Start',
    paint: {
      menu: {
        file: 'Datei',
        edit: 'Bearbeiten',
        view: 'Ansicht',
        image: 'Bild',
        colors: 'Farben',
        help: 'Hilfe',
        new: 'Neu',
        restore: 'Fähigkeiten wiederherstellen',
        save: 'Als Bild speichern...',
        exit: 'Beenden',
        undo: 'Rückgängig',
        redo: 'Wiederholen',
        clearImage: 'Bild löschen',
        invertColors: 'Farben umkehren',
        normalSize: 'Normalgröße (100%)',
        largeSize: 'Große Größe (200%)',
        extraLarge: 'Sehr große Größe (400%)',
        resetPalette: 'Standardpalette',
        aboutPaint: 'Über Paint & Fähigkeiten',
      },
      canvas: {
        title: '★ MEINE FÄHIGKEITEN & TECHNOLOGIEN ★',

      },
      statusHelp: 'Für Hilfe klicken Sie im Menü auf Hilfe.',
      tools: {
        star_select: {
          name: 'Freiform-Auswahl',
          desc: 'Wählt einen Freiformbereich zum Verschieben oder Bearbeiten aus.',
        },
        rect_select: {
          name: 'Auswahl',
          desc: 'Wählt einen rechteckigen Bereich der Zeichnung aus.',
        },
        eraser: {
          name: 'Radierer',
          desc: 'Löscht Bereiche der Zeichnung mit der Hintergrundfarbe.',
        },
        bucket: {
          name: 'Mit Farbe füllen',
          desc: 'Füllt einen geschlossenen Bereich mit der gewählten Farbe.',
        },
        picker: {
          name: 'Farbauswahl',
          desc: 'Nimmt eine Farbprobe direkt von der Leinwand.',
        },
        magnifier: {
          name: 'Lupe',
          desc: 'Vergrößert oder verkleinert die Leinwandansicht.',
        },
        pencil: { name: 'Bleistift', desc: 'Zeichnet 1-Pixel-Freihandlinien.' },
        brush: {
          name: 'Pinsel',
          desc: 'Malt Freihandstriche mit verschiedenen Formen und Breiten.',
        },
        airbrush: { name: 'Sprühdose', desc: 'Malt mit einem Sprüheffekt.' },
        text: { name: 'Text', desc: 'Fügt Text in die Zeichnung ein.' },
        line: { name: 'Linie', desc: 'Zeichnet eine gerade Linie.' },
        curve: { name: 'Kurve', desc: 'Zeichnet eine gekrümmte Linie.' },
        rect: { name: 'Rechteck', desc: 'Zeichnet Rechtecke oder Quadrate.' },
        polygon: {
          name: 'Polygon',
          desc: 'Zeichnet Polygonformen mit mehreren Ecken.',
        },
        ellipse: { name: 'Ellipse', desc: 'Zeichnet Ellipsen oder Kreise.' },
        round_rect: {
          name: 'Abgerundetes Rechteck',
          desc: 'Zeichnet Rechtecke mit abgerundeten Ecken.',
        },
      },
      aboutDialog: {
        title: 'Über Paint & Fähigkeiten',
        heading: 'Portfolio MS Paint Edition',
        subheading: 'Erstellt mit Vue 3 + TypeScript',
        specialty: 'Spezialgebiet: Frontend- & Full-Stack-Entwicklung',
        skillsTitle:
          'Kerntechnologien: Vue 3, Pinia, TypeScript, Vite, Canvas 2D, CSS3 Pixel Art, Git.',
        ok: 'OK',
      },
    },
    notepad: {
      menu: {
        file: 'Datei',
        edit: 'Bearbeiten',
        search: 'Suchen',
        help: 'Hilfe',
        new: 'Neu',
        restoreBio: 'Original-Biografie wiederherstellen',
        open: 'Öffnen...',
        save: 'Speichern',
        saveAs: 'Speichern unter...',
        print: 'Drucken...',
        exit: 'Beenden',
        undo: 'Rückgängig',
        cut: 'Ausschneiden',
        copy: 'Kopieren',
        paste: 'Einfügen',
        delete: 'Löschen',
        selectAll: 'Alles auswählen',
        timeDate: 'Uhrzeit/Datum',
        wordWrap: 'Zeilenumbruch',
        font: 'Schriftart...',
        find: 'Suchen...',
        findNext: 'Weitersuchen',
        helpTopics: 'Hilfethemen',
        aboutNotepad: 'Über Editor (Notepad)',
      },
      dialogs: {
        findTitle: 'Suchen',
        findWhat: 'Suchen nach:',
        matchCase: 'Groß-/Kleinschreibung',
        direction: 'Suchrichtung',
        up: 'Nach oben',
        down: 'Nach unten',
        findNextBtn: 'Weitersuchen',
        cancelBtn: 'Abbrechen',
        notFound: 'Die angegebene Zeichenfolge wurde nicht gefunden.',
        aboutTitle: 'Über Editor (Notepad)',
        aboutHeading: 'Microsoft® Windows® 95',
        aboutSubheading: 'Editor (Notepad) - Portfolio Edition',
        aboutDev: 'Entwickler: Joel Ruiz (@joelruicar)',
        aboutSpecialty: 'Frontend- & Full-Stack-Entwicklung',
        aboutMemory: 'Für Windows verfügbarer physischer Speicher: 65.536 KB',
        aboutResources: 'Systemressourcen: 98% frei',
        aboutOk: 'OK',
        fontTitle: 'Schriftart',
        fontFamily: 'Schriftart:',
        fontSize: 'Schriftgrad:',
        sampleText: 'AaBbYyZz 12345',
        okBtn: 'OK',
      },
      defaultBio: `======================================================================
  ÜBER MICH - JOEL RUIZ
  Frontend- & Full-Stack-Entwickler
======================================================================

Hallo und willkommen zu meinem Retro-Portfolio!

[PROFIL]
Ich bin Joel, ein Softwareentwickler mit Leidenschaft für saubere Webarchitektur, interaktive und kreative Oberflächen und sorgfältig gestaltete Benutzererlebnisse.

Mein Fokus liegt auf der Frontend- und Full-Stack-Entwicklung, wobei Codequalität, Performance und benutzerzentrierte Lösungen im Mittelpunkt stehen.

[AUSBILDUNG]
• Master in Cloud- und Hochleistungs-Computing: UPV (Abschluss 2026)
  - Masterarbeit: Frontend-Migration einer akademischen Plattform von einer
    Legacy-Architektur zu Vue 3 (Vite, Pinia, TypeScript) und Anpassung der
    serverlosen AWS-Umgebung (Lambda, API Gateway, Cognito, Amplify), eingesetzt
    in 11 Universitätsfächern.

• Bachelor in Informatik · Schwerpunkt Software: UPV (Abschluss 2023)
  - Bachelorarbeit: Entwurf und Implementierung eines Full-Stack-sozialen
    Netzwerks mit React und Django REST Framework einschließlich
    Benutzerauthentifizierung, Verwaltung multimedialer Inhalte und entkoppelter
    Architektur.

[SPRACHEN]
• Spanisch & Valencianisch: Muttersprache
• Englisch:                 C1
• Deutsch:                  B1.1
• Japanisch:                A1

[INTERESSEN]
• Digitale Kunst & 3D-Modellierung
• Fremdsprachen & Kulturen
• LGBT-Community & Ehrenamt (DEI)

[KONTAKT]
• E-Mail:    joel.ruiz2180@gmail.com
• Standort:  Valencia, Spanien (Bereit für einen Ortswechsel)

======================================================================`,
    },
    cv: {
      headerTitle: 'BERUFSERFAHRUNG',
      headerSubtitle: 'Joel Ruiz • Software-Ingenieur & Webentwickler',
      downloadPdfBtn: 'Lebenslauf herunterladen (PDF)',
      downloadPdfNote:
        'Offizieller Lebenslauf im PDF-Format, direkt herunterladbar.',
      openPdfBtn: 'PDF öffnen ↗',



      thesisLabel: 'Abschlussarbeit:',
      interestsLabel: 'Interessen:',
      interestsText:
        'Digitale Kunst, Fremdsprachen, japanische Kultur, Ehrenamt in lokaler LGBT-Gruppe (DEI).',
      licenseLabel: 'Führerschein:',
      licenseText: 'Klasse B',
    },
    projectsApp: {
      headerPath: 'C:\\Joel\\Projekte',
      menu: {
        file: 'Datei',
        edit: 'Bearbeiten',
        view: 'Ansicht',
        help: 'Hilfe',
        open: 'Projekt öffnen',
        properties: 'Eigenschaften',
        exit: 'Schließen',
        largeIcons: 'Große Symbole',
        details: 'Details',
        refresh: 'Aktualisieren',
        aboutExplorer: 'Über den Projekt-Explorer',
      },
      toolbar: {
        back: 'Zurück',
        forward: 'Vorwärts',
        viewIcons: 'Symbole',
        viewDetails: 'Details',
        properties: 'Eigenschaften',
      },
      columns: {
        name: 'Name',
        type: 'Typ',
        size: 'Größe',
        modified: 'Änderungsdatum',
      },
      status: {
        itemsCount: '5 Objekt(e)',
        selectedCount: '1 Objekt ausgewählt',
        fileSystem: 'FAT32-Dateisystem',
      },
      actions: {
        liveDemo: 'Live-Demo ↗',
        githubRepo: 'GitHub-Repo ↗',
        properties: 'Eigenschaften',
        localNotice: 'Lokales / selbst gehostetes Projekt auf Ollama-Server',
        localBadge: 'Lokal / Ollama API',
        openApp: 'Link öffnen',
      },
      propertiesDialog: {
        title: 'Eigenschaften von {name}',
        tabGeneral: 'Allgemein',
        tabTech: 'Technologien',
        tabHighlights: 'Highlights',
        typeLabel: 'Dateityp:',
        locationLabel: 'Speicherort:',
        sizeLabel: 'Größe auf Datenträger:',
        createdLabel: 'Entwicklungsjahr:',
        repoLabel: 'Repository:',
        liveLabel: 'Bereitstellung:',
        statusLabel: 'Status:',
        okBtn: 'OK',
      },
      aboutDialog: {
        title: 'Über den Projekt-Explorer',
        heading: 'Microsoft® Windows® 95 Explorer',
        subheading: 'Projekt-Explorer - Portfolio Edition',
        dev: 'Entwickler: Joel Ruiz (@joelruicar)',
        version: 'Version 4.0.950 (Vorgestellte Projekte: 5)',
        okBtn: 'OK',
      },

    },
  }

export default de
