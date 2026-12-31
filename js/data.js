/* ==========================================================================
   Truzzle — Site Data
   Edit this file to add music, writing projects, blog posts, short stories,
   games, Minecraft mods, your About Me section, and Project Moments info.
   ========================================================================== */

window.SITE = {
  name: 'truzzle',
  bio: 'musician, writer, gamedev, modder.',
  copyright: '\u00A9 2026 truzzle',

  links: [
    { label: 'github', url: 'https://github.com/Truzzle' },
    { label: 'soundcloud', url: 'https://soundcloud.com/truzzle' }
  ],

  music: {
    soundcloudUrl: 'https://soundcloud.com/truzzle',
    soundcloudLabel: 'soundcloud.com/truzzle',
    releases: [
      {
        title: 'Upcoming Album',
        meta: '2027',
        note: '',
        url: ''
      }
    ]
  },

  writing: {
    // Ongoing project codenames (ordered roughly by progress)
    projects: [
      {
        codename: 'Project Moments',
        meta: 'most progress',
        description: 'Dystopian sci-fi story.',
        pageUrl: 'project-moments.html'
      },
      {
        codename: 'Project Sin',
        meta: 'behind Moments',
        description: 'Medieval tragedy.'
      },
      {
        codename: 'Project Eclipse',
        meta: 'newest / least progress',
        description: 'New sci-fi project.'
      }
    ],

    // Blog section under Writing
    // Add entries as: { title: 'Post title', date: '2027-01-01', summary: '...', url: 'https://...' }
    // Or omit url and pass body: ['Paragraph 1', 'Paragraph 2'] to make it readable inline.
    blog: {
      url: '', // optional external blog URL
      posts: []
    },

    // Short Stories section under Writing
    // Add entries as: { title: 'Story title', date: '2027-01-01', meta: 'short story', summary: '...', body: ['...'] }
    shortStories: {
      items: []
    }
  },

  games: {
    items: [
      {
        title: 'Project Moments \u2014 Part 1',
        meta: 'announced',
        description: 'Game adaptation of the first Project Moments book.',
        pageUrl: 'project-moments.html#game',
        links: []
      }
    ],
    footnote: 'No other games have been announced.'
  },

  mods: {
    items: [
      {
        title: "Truzzle\u2019s Armory",
        meta: 'fabric \u00B7 coming soon - 2027',
        description: '',
        links: []
      },
      {
        title: 'BiomeBridge',
        meta: 'fabric \u00B7 26.4 \u00B7 coming soon',
        description: '',
        links: []
      }
    ]
  },

  /* ------------------------------------------------------------------------
     ABOUT ME TAB — fill this in whenever you want
     ------------------------------------------------------------------------ */
  about: {
    // Add paragraphs as strings: ['First paragraph.', 'Second paragraph.']
    paragraphs: [],

    // Optional key/value details:
    // facts: [
    //   { label: 'pronouns', value: '...' },
    //   { label: 'tools', value: '...' },
    //   { label: 'into', value: '...' }
    // ]
    facts: [],

    // Optional extra links shown only on the about tab
    links: []
  },

  /* ------------------------------------------------------------------------
     PROJECT MOMENTS DEDICATED PAGE (project-moments.html)
     ------------------------------------------------------------------------ */
  projectMoments: {
    title: 'project moments',
    tagline: 'A dystopian sci-fi story — and its game adaptation.',
    overview: [
      'Project Moments is currently the writing project furthest along in development.',
      'More lore, world notes, and progress updates will live here.'
    ],
    book: {
      status: 'most progress',
      genre: 'dystopian sci-fi',
      description: 'First entry in the Project Moments story.',
      // Add chapters, excerpts, or dev notes here later:
      notes: []
    },
    game: {
      title: 'Project Moments \u2014 Part 1',
      status: 'announced',
      description: 'The game adaptation of the first Project Moments book.',
      notes: [],
      links: []
    },
    updates: []
  }
};
