# rdmo — Bookmark Manager

A modern minimalist bookmark manager built with React 19.

---

## [→ View Live Site](https://rdmo-bookmark-manager.vercel.app)

---

## Features

### Bookmarks

- Browse bookmarks in a responsive card grid
- Add, edit, and delete bookmarks with a title, URL, description, and tags
- Favicon auto-fetched from Google's favicon service on save
- Pin bookmarks to always sort them to the top
- Archive bookmarks and toggle between active and archived views
- Copy URL to clipboard directly from a card
- Visit a bookmark and have the view count increment automatically

### Filtering & Sorting

- Search bookmarks by title in real time
- Filter by one or more tags from the sidebar — filters stack
- Sort by recently added, recently visited, or most visited
- Active filters shown as removable chips above the grid
- Pinned bookmarks always sort before unpinned regardless of sort order

### UI & Experience

- Light and dark mode toggle in the header
- Responsive layout — sidebar collapses to an overlay drawer on mobile
- Card entrance animations with staggered delays
- Toast notifications for add, edit, archive, copy, and pin actions
- Empty state when no bookmarks match the current filters

## Limitations

This is a **demo project** and is not intended for production use.

- No backend or persistence — all state resets on page refresh
- Bookmark data is seeded from a local `bookmarks.js` file
- No authentication or user accounts
- Tag palette is fixed to a predefined set of colors

## Architecture

**State management.** All state lives in `App.jsx` — bookmarks, search, selected tags, sort order, archive toggle, modal state, and theme. Derived values (`filtered`, `allTags`, `tagCounts`, `archivedCount`) are computed directly in the render function and auto-memoized by the React Compiler.

**React Compiler.** The project uses `babel-plugin-react-compiler` via `@vitejs/plugin-react` with `target: "19"`. The compiler automatically memoizes derived values and callbacks, eliminating the need for manual `useMemo` and `useCallback`.

**Filtering & sorting.** `filterAndSort` in `utils/index.js` handles all bookmark filtering (archived state, search query, tag selection) and sorting in a single pass. Tag counts exclude archived bookmarks.

**Theming.** Dark/light mode is applied by setting `data-theme` on `<html>` and switching CSS custom properties declared in `:root` and `[data-theme="dark"]` blocks. No runtime style injection needed.

## Design

Lively minimalism: a cool-toned neutral base (`#f4f4f8` light, `#0c0c16` dark) with an indigo accent (`#5046e5`) for interactive elements and highlights. Typography uses Outfit (geometric sans-serif) throughout. Dark mode deepens the background and shifts the accent to a softer violet (`#7c6ff8`). Tag chips use a fixed palette of semantic colors, each with a tinted background derived from the solid color at 10% opacity.

## CSS Naming Convention

All styles follow **BEM (Block Element Modifier)**:

```
block__element--modifier
```

- **Block** — standalone component (`sidebar`, `bookmark-card`, `modal`)
- **Element** — a part of the block, separated by `__` (`bookmark-card__title`, `sidebar__tag-btn`)
- **Modifier** — a variant or state, separated by `--` (`sidebar__tag-btn--selected`, `bookmark-grid--mobile`)

All styles live in a single `src/styles/global.css` file, organized by block with section headers.

## Credits

Based on the [Bookmark Manager App](https://www.frontendmentor.io/challenges/bookmark-manager-app) challenge by [Frontend Mentor](https://www.frontendmentor.io).

## Tech Stack

| Tool           | Version |
| -------------- | ------- |
| React          | 19      |
| Vite           | 8       |
| React Compiler | 1       |
