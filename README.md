# Aroua Rajine — Portfolio

A static portfolio site pulled from Notion content, built as plain HTML/CSS/JS
(no build step, no framework) so it deploys directly on GitHub Pages and is
easy to keep editing in Antigravity.

## Files

- `index.html` — all page content and structure
- `styles.css` — design tokens (colors, type) + layout
- `script.js` — mobile nav, scroll-spy, and the ambient network animation in the hero

## Deploy to GitHub Pages

1. Create a new GitHub repo (e.g. `aroua-portfolio`).
2. Push these three files (plus this README) to the repo's `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo on GitHub: **Settings → Pages → Source** → select `main` branch,
   `/ (root)` folder → Save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/`
   within a minute or two.

If you'd rather have it at `https://<your-username>.github.io` directly
(no repo name in the URL), name the repo exactly `<your-username>.github.io`.

## Editing further in Antigravity

Open this folder in Antigravity and it's ready to go — no dependencies to
install, no build/dev server required. Useful entry points:

- Copy: all real content lives in `index.html`, in plain sentences — easy to
  find and edit section by section.
- Palette/type: everything is driven by the CSS custom properties at the top
  of `styles.css` (`:root { ... }`) — change a value there and it cascades
  everywhere.
- Sections: each `<section class="section" id="...">` in `index.html` maps to
  one entry in the sidebar nav (`.rail-list` at the top of the file) — add,
  remove, or reorder both together.
- Project cards: each project is a `.pipeline-card` with three stages
  (Challenge → What I did → Outcome) — copy an existing one as a template for
  new projects.

## Notes

- No photos are wired in yet — the design is intentionally photo-free. If you
  want a headshot, add an `<img>` inside `.hero-inner` and a matching style.
- The hero's animated network respects `prefers-reduced-motion` and is skipped
  entirely for anyone with that setting on.
