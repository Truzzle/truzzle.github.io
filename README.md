# truzzle.github.io

Minimal personal site for **Truzzle** (`musician, writer, gamedev, modder.`).

## Tabs

- **music** (`#music`) — SoundCloud link and upcoming releases
- **writing** (`#writing`) — Project codenames, blog, and short stories
- **games** (`#games`) — Game projects
- **mods** (`#mods`) — Minecraft mods

## Adding Content

All content lives in [`js/data.js`](js/data.js).

- **Add a blog post:** append to `SITE.writing.blog.posts`
  ```js
  {
    title: 'Post title',
    date: '2027-01-01',
    summary: 'Optional short summary.',
    body: ['First paragraph.', 'Second paragraph.']
    // or url: 'https://...' to link externally
  }
  ```
- **Add a short story:** append to `SITE.writing.shortStories.items` using the same format.
- **Add songs, games, or mods:** append objects to `SITE.music.releases`, `SITE.games.items`, or `SITE.mods.items`.

## Local Preview

```bash
python3 -m http.server 8000
```