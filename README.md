# truzzle.github.io

Minimal personal site.

## Pages & Tabs

- **music** (`#music`) — SoundCloud link, optional embedded player, and upcoming releases
- **writing** (`#writing`) — Project codenames (linking to `project-moments.html`), blog, and short stories
- **games** (`#games`) — Game projects (linking to `project-moments.html#game`)
- **mods** (`#mods`) — Minecraft mods
- **about me** (`#about`) — Bio, optional details, and links
- **[`project-moments.html`](project-moments.html)** — Dedicated page for Project Moments (overview, book, game adaptation, updates)
- **[`404.html`](404.html)** — Custom dark/neon-purple 404 page

## Adding Content

- **Images:** drop files into `assets/` and set `src` / `alt` in `SITE.banner` (main site) or `SITE.projectMoments.image` (Project Moments page). Minimal social preview images live at `assets/og-default.png` and `assets/og-project-moments.png`.
- **SoundCloud player:** change or clear `SITE.music.soundcloudEmbedUrl` in [`js/data.js`](js/data.js).
- **Markdown blog posts:** drop a `.md` file into `content/blog/` and add an entry to `SITE.writing.blog.posts`:
  ```js
  { title: 'Post title', date: '2027-01-01', summary: 'Optional short blurb.', file: 'content/blog/my-post.md' }
  ```
- **Markdown short stories:** drop a `.md` file into `content/stories/` and add an entry to `SITE.writing.shortStories.items` the same way.
- **About Me, Project Moments, games, or mods:** edit [`js/data.js`](js/data.js).

## Local Preview

```bash
python3 -m http.server 8000
```
