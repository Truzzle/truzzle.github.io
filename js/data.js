/* ==========================================================================
   Truzzle — Site Data
   Edit this file to update text, images, music, writing, games, and mods.
   ========================================================================== */

window.SITE = {
  name: 'truzzle',
  bio: 'musician, writer, gamedev, modder.',
  copyright: '\u00A9 2026 truzzle',

  // Optional banner image for the main site (drop a file into assets/ and set src)
  banner: {
    src: '',      // e.g. 'assets/site-banner.png'
    alt: '',      // e.g. 'Truzzle banner artwork'
    caption: ''   // optional short caption below the image
  },

  links: [
    { label: 'github', url: 'https://github.com/Truzzle' },
    { label: 'soundcloud', url: 'https://soundcloud.com/truzzle' }
  ],

  music: {
    soundcloudUrl: 'https://soundcloud.com/truzzle',
    soundcloudLabel: 'soundcloud.com/truzzle',
    // Paste a SoundCloud player embed URL here to show an embedded player
    soundcloudEmbedUrl: '',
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
        description: 'Dystopian sci-fi novel.',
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
    // Drop a .md file into content/blog/ and add:
    //   { title: 'Post title', date: '2027-01-01', summary: '...', file: 'content/blog/my-post.md' }
    // Also supports inline body: ['Paragraph 1', 'Paragraph 2'] or external url: 'https://...'
    blog: {
      url: '', // optional external blog URL
      posts: []
    },

    // Short Stories section under Writing
    // Drop a .md file into content/stories/ and add:
    //   { title: 'Story title', date: '2027-01-01', meta: 'short story', summary: '...', file: 'content/stories/my-story.md' }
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
        meta: 'fabric \u00B7 coming soon \u00B7 2027',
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
     ABOUT ME TAB
     ------------------------------------------------------------------------ */
  about: {
    paragraphs: [
      "I'm Truzzle, a college-student and creative person focused in writing, music, and game development when I have the time. I've spent a few years learning audio mixing and production, and have done some beginner architecture work. This is where you can find updates on my projects."
    ],
    facts: [],
    links: []
  },

  /* ------------------------------------------------------------------------
     PROJECT MOMENTS DEDICATED PAGE (project-moments.html)
     ------------------------------------------------------------------------ */
  projectMoments: {
    title: 'project moments',
    tagline: 'A dystopian sci-fi novel \u2014 and its game adaptation.',
    // Optional cover / banner image for Project Moments (drop into assets/ and set src)
    image: {
      src: '',      // e.g. 'assets/project-moments.png'
      alt: '',      // e.g. 'Project Moments cover artwork'
      caption: ''   // optional short caption below the image
    },
    overview: [
      'Project Moments is currently the writing project furthest along in development.',
      'More lore, world notes, and progress updates will live here.'
    ],
    book: {
      genre: 'dystopian sci-fi',
      status: 'in progress & working towards first draft completion',
      description:
        'Project Moments is a dystopian sci-fi series, with the first book being the origin story of the MC "V" and her descent into the issues in her city',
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
