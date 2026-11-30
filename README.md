# Strive EU impact page: what changed during the grant

An interactive section for the Mastercard Strive EU impact page on caribou.global. It sits between the Insights and Recommendations modules. It is built for the site's Sage 10 theme: Blade, Tailwind CSS 3.4 with the theme's own configuration, and Alpine.js 3.13. Internal draft.

## What is in this folder

| Path | What it is |
|---|---|
| `index.html` | The section on its own. Loads Tailwind and Alpine from CDNs. Works on GitHub Pages. |
| `standalone.html` | The same page with styling and Alpine built in. Works offline. |
| `components/strive-adaptations/` | The Blade markup, the Alpine module and a `preview.html`. |
| `strive-adaptations-preview.html` | A copy of the component preview at the site root, for sharing. |

## How it works

- Four expandable sections, one per type of change: framing, scope, product identity and distribution. Each title shows a short description and the number of innovators.
- Inside each, the innovators that made that change, each with a one-line before and after. An innovator that made two types of change appears under both, marked "Also scope" or similar.
- Selecting an innovator opens three stages: what they set out to do, what changed, and where they ended up.
- The section carries no headline or intro. Those sit in a text module above it, so the comms team can edit them in WordPress.

## Developer notes

- Put the Blade file in the theme's views and the JS file in `resources/scripts/blocks/`.
- Register the module: `Alpine.data('striveAdaptations', striveAdaptations);`
- Uses the `collapse` plugin. No GSAP, no other libraries, no custom CSS.
- Data-viz colors are set as arbitrary values: tangerine `#FF5533`, clover `#287F66`, naranja `#FFA31D`, lavender `#9278DD`.
- All text sits in the data arrays at the top of the JS file, ready to move to ACF fields if needed.
- The section renders from data, so it needs Alpine, which the theme loads on every page.

## Replace list

This public copy shows descriptors ("A. Cybersecurity startup, Netherlands") in place of innovator names, and leaves out product and partner names that would identify an innovator. The named version, for the website build, is held by the Caribou team. It is the same file with `ADAPT_SHOW_NAMES = true` and the names filled in. No images or external links.

## Checks run

Against the caribou-website-addon checklist on 30 November 2026: theme palette and typography only, no `h1`, square edges, content from data arrays, one Alpine module with no globals, keyboard focus and ARIA states on every control, no horizontal scroll at 375px or 1440px, no console errors.

## Sharing with GitHub Pages

The repository serves `index.html` at its GitHub Pages address. Pages is set to deploy from the main branch, root folder.
