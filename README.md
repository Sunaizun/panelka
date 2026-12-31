# Panelka

A reading site for comics, manga, manhwa and manhua. Plain HTML, CSS and JavaScript with no build step.

- Lit-window home page with a mood picker, shelves and collections
- Catalog with search, and genres you can include or exclude
- Reader with scroll, page and panel-by-panel modes, right-to-left support, bookmarks and auto-play
- Opens local CBZ, ZIP and image files without uploading them

## Run it

Open `index.html`, or serve the folder with `python -m http.server`.

## Add a title

1. Copy a file in `stories/` and change its details. Use `pages: ["pages/my-title/1/01.jpg"]` for real page images.
2. Add its script tag to `index.html` beside the others.
3. Run `node scripts/check-stories.js`.

Only add work you made or have permission to publish.

## Layout

| Folder | Holds |
| --- | --- |
| `css/` | One stylesheet per part of the site |
| `js/` | State, drawing, views and reader. Scripts share one scope, so their order in `index.html` matters |
| `stories/` | The catalog, one file per title, plus collections |
| `scripts/`, `tests/` | Catalog check and browser smoke test |

Progress, ratings and bookmarks are kept in the visitor's own browser.
