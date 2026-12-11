---
version: 0.1
title: dbj-lightbox
---

# dbj-lightbox

Tap or click an image in the page body, it opens large over the page. No
dependencies, no build step, about 90 lines of plain JavaScript.

## Files

| File | Role |
|---|---|
| `assets/js/dbj-lightbox.js` | The script. |
| `assets/css/extended/dbj-lightbox.css` | Overlay styling. PaperMod loads everything under `assets/css/extended/`. |
| `layouts/_partials/extend_head.html` | Emits the `<script>` tag, but only when the lightbox is switched on. Lives in `extend_head.html`, not `extend_footer.html`: PaperMod's `baseof.html` wraps `footer.html` in `partialCached`, keyed on values that don't vary with this page's `lightbox` param, so a conditional there gets decided once and wrongly reused across pages. `head.html` carries no such cache. |

## Switching it on

Off by default. Three levels, narrowest wins:

1. **Site-wide** — in `hugo.toml`:

   ```toml
   [params]
     lightbox = true
   ```

2. **One page** — in its front matter. This beats the site setting, both ways:

   ```yaml
   lightbox: true
   ```

3. **One image** — never opens, whatever the page says:

   ```html
   <img src="/visuals/general/example.png" class="no-lightbox" />
   ```

Changing `hugo.toml` needs the dev server restarted; front matter does not.

## What it does to which image

- **A plain image** opens in the lightbox.
- **An image wrapped in a link to an image file** (`.png`, `.jpg`, `.jpeg`,
  `.gif`, `.webp`, `.avif`, `.svg`) opens in the lightbox as well, showing the
  file the link points at, which is normally the full-size one. The link stays
  in the HTML, so with JavaScript off it still opens the image. That is the
  intended way to write "tap to enlarge" markup.
- **An image wrapped in a link to anything else** is left alone. On
  `content/_index.md` the bridge image links to the table of contents and keeps
  doing that.
- **Ctrl, Cmd, Shift, Alt or middle click** on a linked image is left to the
  browser, so "open in new tab" and "save as" work as people expect.

## Closing it

Click or tap anywhere, including on the image, or press Escape.

There is no × button, and the browser's back button does not close the overlay.
Both are deliberate omissions for now; see *Known gaps*.

## How it works

On page load the script walks `.post-content img, .md-content img` — the body
of the page, so the header, footer and navigation are untouched. Each image it
takes over gets the class `dbj-zoomable`, which is only a `cursor: zoom-in`
hint.

A click builds one `div.dbj-lightbox` with a single `<img>` inside, appends it
to `<body>`, and removes it again on close. Nothing persists, no state is
stored, and the page underneath is not modified.

## Known issues

- No × button on the UI. On a phone nothing shows that tapping closes it.
- No history entry, so the Android back button leaves the page instead of
  closing the overlay.
- No pinch-zoom inside the overlay, no swiping between images, no captions. For
  those, a library like PhotoSwipe is the honest answer; but that is the dependency.

## Ownership

(c) 2026 by Dusan B. Jovanovic (dbj@dbj.org) | MIT License

Same licence as the rest of this repository; see `LICENSE`.
