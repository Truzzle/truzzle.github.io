/* ==========================================================================
   Truzzle — Site Data
   Edit this file to add music, writing projects, blog posts, short stories,
   games, and Minecraft mods.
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
        title: 'Unannounced Album',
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
        description: 'Dystopian sci-fi story.'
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
        links: []
      }
    ],
    footnote: 'No other games have been announced.'
  },

  mods: {
    items: [
      {
        title: "Truzzle\u2019s Armory",
        meta: 'fabric',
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
  }
};
