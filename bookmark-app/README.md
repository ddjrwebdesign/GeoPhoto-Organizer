# Bookmark Organizer

A local-first web app for saving, categorizing, and correlating bookmarked
links. All data lives in your browser (`localStorage`) — no account, no
server, no tracking.

## Features

- **Add/edit/delete bookmarks** with a title, description, category, tags,
  and free-form notes.
- **Categories & tags** for organizing bookmarks, with a sidebar to filter
  by either (or both at once).
- **Full-text search** across title, URL, description, tags, and notes.
- **Correlation engine** — opening a bookmark shows automatically suggested
  related bookmarks, scored by shared tags, shared category, and matching
  domain, plus reasons for each suggestion (e.g. "Shares tags: react,
  docs · Same category: Development").
- **Manual linking** — explicitly connect any two bookmarks together
  (e.g. a tutorial and the tool it teaches), shown alongside auto-suggested
  relations.
- **Graph view** — a force-directed visualization of all bookmarks, colored
  by category, with edges for both manual links and strong auto-correlations.
- **Grid / list / graph views**, sortable by newest, oldest, title, or most
  connected.
- **Favorites**, dark mode, and JSON import/export for backup or migrating
  between browsers.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build      # production build to dist/
npm run preview    # preview the production build
```

## Data model

Bookmarks are stored as a single JSON array in `localStorage` under
`bookmark-app:bookmarks:v1`. Use **Import / Export** in the toolbar to back
up or restore that data as a `.json` file.

## Ideas for future functionality

Roughly in order of effort:

- **Browser extension** — a one-click "save this page" button that
  auto-fills the title/URL (and description via meta tags) instead of
  typing them in by hand.
- **Bulk actions** — multi-select bookmarks to tag, re-categorize, or
  delete in one action.
- **Duplicate detection** — flag when the same URL (or a very similar one)
  is bookmarked twice.
- **Dead-link checking** — periodically ping saved URLs and flag ones that
  404 or time out.
- **Read/unread status & reading queue** — mark bookmarks as "to read" vs
  "read", with a dedicated queue view (good for the classic "read it
  later" use case).
- **Archive/snapshot** — store a text or screenshot snapshot of the page at
  save time, so the content survives even if the original link dies.
- **Nested/hierarchical categories** — folders within folders, not just a
  flat category list.
- **Smart/saved searches** — save a filter combination (tags + category +
  query) as a named view, e.g. "Unread React articles."
- **Better auto-correlation** — pull keywords from the page's title/meta
  description (or full text) and use that for similarity instead of just
  tags/category/domain; cluster bookmarks automatically instead of only
  pairwise suggestions.
- **Cross-device sync** — add an optional backend (e.g. a small API +
  SQLite/Postgres, or a sync-friendly store like Supabase) so bookmarks
  follow you between browsers/devices, with the current localStorage mode
  remaining as an offline-first fallback.
- **Sharing/collections** — publish a curated subset of bookmarks (e.g. a
  category) as a public read-only page or shareable link.
- **Keyboard shortcuts & command palette** — `Cmd+K` to search/jump,
  `n` to add a new bookmark, etc.
- **Browser history import** — one-time import from your browser's native
  bookmarks/history export to seed the collection.
