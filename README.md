# Portfolio — File Explorer

**Live:** https://tm828.github.io/portfolio/

A personal portfolio that behaves like a desktop file explorer: folder tree, breadcrumbs, icon and details views, search, right-click menu and preview windows.

Built with plain HTML, CSS and JavaScript — no build step, no dependencies. Fonts are self-hosted, so it works offline.

## Live apps

| App | What it is | URL |
| --- | --- | --- |
| GRIDLOCK | Daily maze challenge — three checkpoints, one exit | https://tm828.github.io/gridlock/#/ |
| Gambit | Private peer-to-peer chess, or play the built-in engine | https://gam-bit.pages.dev/ |
| ATLAS | Daily geography rarity game | https://atlas-4p6.pages.dev/ |
| WORLD DOMINION | Browser-based grand strategy country simulator | https://worlddominion-game.pages.dev/ |

## Run locally

Open `index.html` in a browser. That's it.

## Editing

Everything lives in `app.js`:

- `APPS` — project previews: title, tagline, description, tags, URL, size, colours and pixel icon.
- `FS` — the file tree: the Projects folder and its apps.

Colours, type and spacing are CSS variables at the top of `styles.css`.

## Structure

```
index.html          window chrome, toolbar, sidebar, modal shell
styles.css          theme, layout, responsive rules, motion
app.js              data + explorer logic (navigation, search, sorting, modals)
assets/fonts/       Fraunces + IBM Plex Mono (latin subsets)
```

## Deploying

It is a static site, so any static host works. It is published with GitHub Pages from the `main` branch (root folder) at https://tm828.github.io/portfolio/.
