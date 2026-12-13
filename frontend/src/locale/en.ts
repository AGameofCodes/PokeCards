export const messagesEn = {
  auth: {
    login: 'Login',
    loginInProgress: 'Logging in ...',
    register: 'Register',
    logout: 'Log out',
    password: 'Password',
    username: 'Username',
  },
  card: {
    model: {
      id: 'Id',
      name: 'Name',
      number: 'Number',
      language: 'Language',
      rarity: 'Rarity',
      set: 'Set',
      variant: 'Variant',
      variants: {
        holo: 'Holo',
        normal: 'Normal',
        reverse: 'Reverse Holo',
      },
      variantsDetailed: {
        foil: 'Foil',
        sizes: {
          standard: 'Standard',
          jumbo: 'Jumbo',
        },
        stamp: 'Stamp',
        types: {
          holo: 'Holo',
          lenticular: 'Lenticular',
          normal: 'Normal',
          reverse: 'Reverse Holo',
        },
      },
    },
    search: {
      noCardsFound: 'No card found',
    },
  },
  dashboard: {
    stats: 'Stats',
    totalCards: 'Cards',
    totalSets: 'Sets',
  },
  design: 'Design',
  error: {
    badRequest: 'Bad request',
    conflict: 'Conflict',
    error: 'Error',
    failedToLoad: 'Failed to load',
    failedToSave: 'Failed to save',
    internalServerError: 'Internal server error',
    notFound: 'Not found',
    unauthorized: 'Unauthorized',
    unknownReason: 'Unknown reason',
  },
  general: {
    actions: 'Actions',
    cancel: 'Cancel',
    confirm: 'Confirm',
    confirmation: 'Confirmation',
    copyToClipboard: {
      copyToClipboard: 'Copy to clipboard',
      fail: 'Copying to clipboard failed',
      success: 'Copied to clipboard',
    },
    count: 'Count',
    delete: 'Delete',
    deleted: 'Deleted',
    deleting: 'Deleting ...',
    name: 'Name',
    reload: 'Reload',
    save: 'Save',
    saved: 'Saved',
    saving: 'Saving ...',
    search: 'Search',
    undo: 'undo',
  },
  label: {
    create: {
      button: 'Create',
      modalTitle: 'Create label',
    },
    edit: {
      button: 'Save',
      modalTitle: 'Edit label',
    },
    delete: {
      reallyDelete: 'Really delete this label?',
    },
    list: {
      actions: 'Actions',
    },
    model: {
      color: 'Color',
      enumValues: 'Values',
      name: 'Name',
      type: 'Type',
      typeOptions: {
        enum: 'Enum',
        boolean: 'Boolean',
      },
    },
  },
  locale: 'Language',
  locales: {
    'de': 'Deutsch',
    'en': 'English',
  },
  menu: {
    about: 'About',
    labels: 'Labels',
    main: 'Dashboard',
    massRecord: 'Mass record',
    profile: 'Profile',
    reports: 'Reports',
    settings: 'Settings',
    search: 'Search',
    userCards: 'My cards',
  },
  price: {
    price: 'Price',
    priceNotCountedInTotal: 'Price not counted in total',
  },
  settings: {
    settings: 'Settings',
    currentlyNoSettings: 'Currently there are no settings.',
  },
  userCard: {
    edit: {
      modal: {
        title: {
          add: 'Add card',
          update: 'Edit card',
        },
        save: {
          add: 'Add',
          update: 'Save',
        },
      },
    },
    model: {
      labels: 'Labels',
      updatedAt: 'Updated at',
    },
    sort: {
      asc: 'ascending',
      desc: 'descending',
      createdAt: 'Created',
      default: 'Default',
      price: 'Price',
    },
  },
  userinfo: {
    model: {
      displayName: 'Display name',
      email: 'Email',
      name: 'Name',
    },
    password: 'Password',
    passwordRepeat: 'Password (repeat)',
    passwordsDoNotMatch: 'Passwords do not match',
  },
  validation: {
    patternMismatch: 'Input does not match pattern! "{pattern}".',
    rangeOverflow: 'Input is too large! Maximum value {max}.',
    rangeUnderflow: 'Input is too small! Minimum value {min}.',
    tooLong: 'Input is too long! Maximum length {maxLength}.',
    tooShort: 'Input is too short! Minimum length {minLength}.',
    typeMismatch: {
      email: 'Please enter a valid email address!',
      unknown: 'Invalid input for type {type}!',
    },
    unknown: 'Unknown validation error!',
    valueMissing: 'This field is required!',
  },
};

export const datetimeFormatsEn = {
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