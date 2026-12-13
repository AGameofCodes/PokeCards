import {messagesEn} from '@/locale/en';

export const messagesDe = {
  auth: {
    login: 'Einloggen',
    loginInProgress: 'Logge ein ...',
    register: 'Registrieren',
    logout: 'Ausloggen',
    password: 'Passwort',
    username: 'Username',
  },
  card: {
    model: {
      id: 'Id',
      name: 'Name',
      number: 'Nummer',
      language: 'Sprache',
      rarity: 'Seltenheit',
      set: 'Set',
      variant: 'Variante',
      variants: {
        holo: 'Holo',
        normal: 'Normal',
        reverse: 'Reverse Holo',
      },
      variantsDetailed: {
        foil: 'Folie',
        sizes: {
          standard: 'Standard',
          jumbo: 'Jumbo',
        },
        stamp: 'Stempel',
        types: {
          holo: 'Holo',
          lenticular: 'Lentikulär',
          normal: 'Normal',
          reverse: 'Reverse Holo',
        },
      },
    },
    search: {
      noCardsFound: 'Keine Karten gefunden',
    },
  },
  dashboard: {
    stats: 'Stats',
    totalCards: 'Karten',
    totalSets: 'Sets',
  },
  design: 'Design',
  error: {
    badRequest: 'Ungültige Anforderung',
    conflict: 'Konflikt',
    error: 'Fehler',
    failedToLoad: 'Fehler beim Laden',
    failedToSave: 'Fehler beim Speichern',
    internalServerError: 'Interner Serverfehler',
    notFound: 'Nicht gefunden',
    unauthorized: 'Nicht autorisiert',
    unknownReason: 'Unbekannter Grund',
  },
  general: {
    actions: 'Aktionen',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    confirmation: 'Bestätigung',
    copyToClipboard: {
      copyToClipboard: 'In die Zwischenablage kopieren',
      fail: 'In die Zwischenablage kopieren fehlgeschlagen',
      success: 'In die Zwischenablage kopiert',
    },
    count: 'Anzahl',
    delete: 'Löschen',
    deleted: 'Gelöscht',
    deleting: 'Lösche ...',
    name: 'Name',
    reload: 'Neu laden',
    save: 'Speichern',
    saved: 'Gespeichert',
    saving: 'Wird gespeichert ...',
    search: 'Suche',
    undo: 'Rückgängig',
  },
  label: {
    create: {
      button: 'Erstellen',
      modalTitle: 'Label erstellen',
    },
    edit: {
      button: 'Speichern',
      modalTitle: 'Label bearbeiten',
    },
    delete: {
      reallyDelete: 'Dieses Label wirklich löschen?',
    },
    list: {
      actions: 'Aktionen',
    },
    model: {
      color: 'Farbe',
      enumValues: 'Werte',
      name: 'Name',
      type: 'Typ',
      typeOptions: {
        enum: 'Aufzählung',
        boolean: 'Ja/Nein',
      },
    },
  },
  locale: 'Sprache',
  locales: messagesEn.locales,
  menu: {
    about: 'Über',
    labels: 'Labels',
    cards: 'Karten',
    main: 'Dashboard',
    massRecord: 'Massen hinzufügen',
    profile: 'Profil',
    search: 'Suche',
    settings: 'Einstellungen',
    userCards: 'Meine Karten',
  },
  price: {
    price: 'Preis',
    priceNotCountedInTotal: 'Preis nicht für Gesamtsumme gezählt',
  },
  settings: {
    settings: 'Einstellungen',
    currentlyNoSettings: 'Aktuell gibt es keine Einstellungen.',
  },
  userCard: {
    edit: {
      modal: {
        title: {
          add: 'Karte hinzufügen',
          update: 'Karte bearbeiten',
        },
        save: {
          add: 'Hinzufügen',
          update: 'Speichern',
        },
      },
    },
    model: {
      labels: 'Labels',
      updatedAt: 'Bearbeitet am',
    },
    sort: {
      asc: 'aufsteigend',
      desc: 'absteigend',
      createdAt: 'Erstellt',
      default: 'Standard',
      price: 'Preis',
    },
  },
  userinfo: {
    model: {
      displayName: 'Anzeigename',
      email: 'Email',
      name: 'Name',
    },
    password: 'Passwort',
    passwordRepeat: 'Passwort (wiederholen)',
    passwordsDoNotMatch: 'Passwörter stimmen nicht überein',
  },
  validation: {
    patternMismatch: 'Eingabe entspricht nicht dem Muster! "{pattern}".',
    rangeOverflow: 'Eingabe ist zu groß! Maximaler Wert: {max}.',
    rangeUnderflow: 'Eingabe ist zu klein! Minimaler Wert: {min}.',
    tooLong: 'Eingabe ist zu lang! Maximale Länge: {maxLength}.',
    tooShort: 'Eingabe ist zu kurz! Minimale Länge: {minLength}.',
    typeMismatch: {
      email: 'Bitte gebe eine gültige Emailadresse ein!',
      unknown: 'Ungültige Eingabe für Type {type}!',
    },
    unknown: 'Unbekannter Validierungsfehler!',
    valueMissing: 'Dieses Feld ist notwendig!',
  },
};

export const datetimeFormatsDe = {
  date: {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  },
  datetime: {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  },
  datetimeSeconds: {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    seconds: '2-digit',
  },
};