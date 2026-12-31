# truzzle.github.io

Minimal personal site.

## Pages & Tabs

- **music** (`#music`) — SoundCloud link and upcoming releases
- **writing** (`#writing`) — Project codenames (linking to `project-moments.html`), blog, and short stories
- **games** (`#games`) — Game projects (linking to `project-moments.html#game`)
- **mods** (`#mods`) — Minecraft mods
- **about me** (`#about`) — Bio, optional details, and links
- **[`project-moments.html`](project-moments.html)** — Dedicated page for Project Moments (overview, book, game adaptation, updates)

## Adding Content

All content lives in [`js/data.js`](js/data.js).

- **Images:** drop files into `assets/` and set `src` / `alt` in `SITE.banner` (main site) or `SITE.projectMoments.image` (Project Moments page).
- **About Me:** fill in `SITE.about.paragraphs`, optional `SITE.about.facts`, and optional `SITE.about.links`.
- **Project Moments page:** edit `SITE.projectMoments` (`overview`, `book`, `game`, and `updates`).
- **Blog posts:** append to `SITE.writing.blog.posts` (use `body: ['...']` for inline reading or `url: 'https://...'`).
- **Short stories:** append to `SITE.writing.shortStories.items` using the same format.
- **Music, games, or mods:** edit `SITE.music.releases`, `SITE.games.items`, or `SITE.mods.items`.

## Local Preview

```bash
python3 -m http.server 8000
```
